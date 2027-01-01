import { db } from "@/server/db";
import { Language, PassageMode } from "@prisma/client";
import { createHash } from "crypto";
import { composeText } from "@/features/typing/lib/prompt";
import { countWords, limitToWords } from "@/features/typing/lib/wordLimit";

function generateDeterministicUuid(input: string): string {
  const hash = createHash("md5").update(input).digest("hex");
  return [
    hash.substring(0, 8),
    hash.substring(8, 12),
    "3" + hash.substring(13, 16),
    "8" + hash.substring(17, 20),
    hash.substring(20, 32),
  ].join("-");
}

/**
 * Fresh practice text: words containing the weak keys, or, with no weak keys
 * yet, ordinary sentences. Null when there is nothing to build it from.
 */
export async function generatePracticeText(
  language: Language,
  weakKeys: string[],
  wordCount: number = 30
): Promise<string | null> {
  const keys = weakKeys.slice(0, 5).map((k) => k.toLowerCase());
  const sourcePassages = await db.passage.findMany({
    where: { language, mode: "NORMAL", isActive: true },
    take: 50,
  });
  if (!sourcePassages || sourcePassages.length === 0) return null;

  if (keys.length === 0) {
    const composed = composeText(
      sourcePassages.map((p) => p.content),
      { separator: " ", minWords: wordCount }
    );
    return composed ? limitToWords(composed.text, wordCount) : null;
  }

  // Build a pool of plain lowercase words, then keep those with a weak key.
  // Devanagari vowel signs are marks (\p{M}), so they are kept with letters.
  const allWords = new Set<string>();
  sourcePassages.forEach((p) => {
    p.content.split(/\s+/).forEach((w) => {
      const cleanWord = w.replace(/[^\p{L}\p{M}-]/gu, "").toLowerCase();
      if (cleanWord.length > 0) allWords.add(cleanWord);
    });
  });

  const wordPool = Array.from(allWords);
  let targetedWords = wordPool.filter((w) => keys.some((key) => w.includes(key)));
  // Too few targeted words would repeat constantly: use the whole pool.
  if (targetedWords.length < 10) targetedWords = wordPool;

  return Array.from(
    { length: wordCount },
    () => targetedWords[Math.floor(Math.random() * targetedWords.length)] || "practice"
  ).join(" ");
}

export async function generateTargetedPassage(
  language: Language,
  weakKeys: string[],
  wordCount: number = 30
) {
  // Enforce maximum of 5 targeted keys
  const limitedKeys = weakKeys.slice(0, 5);
  // Sort weak keys to ensure deterministic attribution matching and bounds limit
  const sortedKeys = [...limitedKeys].map((k) => k.toLowerCase()).sort();
  const attribution = `Generated for weak keys: ${sortedKeys.join(",")}`;

  // Deterministic ID allows safe concurrent requests via DB unique constraint
  const passageId = generateDeterministicUuid(attribution + language);

  // Check if we already have a practice passage for these exact keys
  const existing = await db.passage.findUnique({
    where: { id: passageId },
  });

  if (existing) {
    return existing;
  }

  const content = await generatePracticeText(language, sortedKeys, wordCount);
  if (!content) {
    throw new Error("No source passages available to generate practice.");
  }

  // Save the generated passage (handles concurrent creation safely)
  try {
    const passage = await db.passage.create({
      data: {
        id: passageId,
        content,
        language,
        category: "targeted_practice",
        difficulty: "INTERMEDIATE",
        mode: "PRACTICE" as PassageMode,
        wordCount: countWords(content),
        charCount: content.length,
        isActive: true,
        sourceAttribution: attribution,
      },
    });
    return passage;
  } catch (e: any) {
    if (e.code === "P2002") {
      // Unique constraint failed, meaning another concurrent request created it
      return await db.passage.findUniqueOrThrow({ where: { id: passageId } });
    }
    throw e;
  }
}

/**
 * Accumulate user key stats from a validated event trace.
 * - events are expected to be an already validated event trace.
 * - the caller must validate the trace with reconstructFinalBuffer().
 * - maxIndex is therefore safe to use for encountered passage positions.
 */
export async function accumulateUserKeyStats(
  userId: string,
  passageContent: string,
  errorMap: Record<string, { count: number; corrected: number; uncorrected: number }>,
  events: any[] | null,
  txClient: any = db
) {
  // If no trace is available, we cannot safely and authoritatively account for key occurrences.
  // We explicitly fallback to skipping accumulation to avoid persisting misleading data.
  if (!events || events.length === 0) {
    return;
  }

  let maxIndex = -1;
  for (const event of events) {
    const type = event[1];
    const index = event[2];
    if (type === 0 && index > maxIndex) {
      maxIndex = index;
    }
  }

  if (maxIndex < 0 || maxIndex >= passageContent.length) {
    maxIndex = Math.min(maxIndex, passageContent.length - 1);
  }

  const typedPassage = passageContent.slice(0, maxIndex + 1);

  const stats = new Map<string, { total: number; errors: number; corrected: number }>();

  for (const char of typedPassage) {
    if (!stats.has(char)) {
      stats.set(char, { total: 0, errors: 0, corrected: 0 });
    }
    stats.get(char)!.total += 1;
  }

  for (const [char, err] of Object.entries(errorMap)) {
    if (!stats.has(char)) {
      stats.set(char, { total: 0, errors: 0, corrected: 0 });
    }
    const stat = stats.get(char)!;
    stat.errors += err.count || 0;
    stat.corrected += err.corrected || 0;
  }

  // Rows are written in sorted key order, so concurrent submissions for the
  // same user lock their rows in the same order and cannot deadlock.
  const keys = Array.from(stats.keys())
    .filter((k) => k.length <= 10)
    .sort()
    .filter((k) => {
      const stat = stats.get(k)!;
      return !(stat.total === 0 && stat.errors === 0);
    });

  if (keys.length === 0) return;

  const errors = keys.map((k) => stats.get(k)!.errors);
  const corrected = keys.map((k) => stats.get(k)!.corrected);
  const totals = keys.map((k) => stats.get(k)!.total);

  // One statement for every key, not one round trip per key: it runs inside the
  // result transaction, which it would otherwise hold open for ~30-45 extra
  // round trips. WITH ORDINALITY + ORDER BY keeps the sorted order above.
  await txClient.$executeRaw`
    INSERT INTO "user_key_stats" (id, "userId", "key", "errorCount", "correctedCount", "totalOccurrences", "accuracyRate", "updatedAt")
    SELECT gen_random_uuid(), ${userId}::uuid, v."key", v."errors", v."corrected", v."total",
           LEAST(1.0, GREATEST(0.0, (v."total" - v."errors" + v."corrected")::float / GREATEST(1, v."total" + v."corrected"))), now()
    FROM unnest(${keys}::text[], ${errors}::int[], ${corrected}::int[], ${totals}::int[])
         WITH ORDINALITY AS v("key", "errors", "corrected", "total", "ord")
    ORDER BY v."ord"
    ON CONFLICT ("userId", "key") DO UPDATE
    SET "errorCount" = "user_key_stats"."errorCount" + EXCLUDED."errorCount",
        "correctedCount" = "user_key_stats"."correctedCount" + EXCLUDED."correctedCount",
        "totalOccurrences" = "user_key_stats"."totalOccurrences" + EXCLUDED."totalOccurrences",
        "accuracyRate" = LEAST(1.0, GREATEST(0.0,
          (("user_key_stats"."totalOccurrences" + EXCLUDED."totalOccurrences") - ("user_key_stats"."errorCount" + EXCLUDED."errorCount") + ("user_key_stats"."correctedCount" + EXCLUDED."correctedCount"))::float
          / GREATEST(1, ("user_key_stats"."totalOccurrences" + EXCLUDED."totalOccurrences") + ("user_key_stats"."correctedCount" + EXCLUDED."correctedCount"))
        )),
        "updatedAt" = now();
  `;
}

export async function getPersistentWeakKeys(
  userId: string,
  limit: number = 5
): Promise<string[]> {
  const stats = await db.userKeyStat.findMany({
    where: { userId, totalOccurrences: { gte: 10 } },
    orderBy: [{ accuracyRate: "asc" }, { errorCount: "desc" }, { key: "asc" }],
    take: limit,
  });

  return stats.map((s) => s.key);
}
