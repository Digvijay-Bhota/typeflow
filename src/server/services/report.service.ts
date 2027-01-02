/**
 * Data for the downloadable performance report (a Pro feature). In the public
 * demo, where nobody can subscribe, one test's report is open to anyone who has
 * its share link: it shows only what the result page already shows.
 */
import { db } from "@/server/db";
import { isDemoMode } from "@/lib/demo";
import { getPublicResult } from "@/features/analytics/lib/publicResult";
import { languageLabel, modeLabel } from "@/features/dashboard/lib/display";
import { weakestKeys, type ReportRow } from "@/features/report/lib/report";
import { getAuthenticatedUser, requireAuthenticatedUser } from "./auth.service";
import { getSubscriptionEntitlement } from "./subscription.service";

/** The newest tests a history report covers. */
export const REPORT_MAX_TESTS = 500;

export type ResultReport =
  | { status: "not_found" | "not_owner" | "pro_required" }
  | {
      status: "ok";
      row: ReportRow;
      /** WPM in each five seconds of the test. */
      intervalWpms: number[];
      weakKeys: { key: string; count: number }[];
    };

export async function getResultReport(shareId: string): Promise<ResultReport> {
  const result = await db.testResult.findUnique({
    where: { shareId },
    include: {
      session: {
        select: {
          mode: true,
          language: true,
          codeLanguage: true,
          trustTier: true,
          duration: true,
          // Used to score the five-second intervals; never returned.
          promptText: true,
          passage: { select: { sourceAttribution: true, content: true } },
        },
      },
    },
  });
  if (!result) return { status: "not_found" };

  if (!isDemoMode()) {
    const viewer = await getAuthenticatedUser().catch(() => null);
    if (!viewer || result.userId !== viewer.id) return { status: "not_owner" };
    const { isPro } = await getSubscriptionEntitlement(viewer.id);
    if (!isPro) return { status: "pro_required" };
  }

  const view = getPublicResult(result);
  return {
    status: "ok",
    row: {
      date: result.createdAt.toISOString(),
      mode: modeLabel(result.session.mode),
      language: languageLabel(result.session.language, result.session.codeLanguage),
      lengthSeconds: result.session.duration,
      netWpm: result.netWpm,
      rawWpm: result.rawWpm,
      accuracy: result.accuracy,
      consistency: result.consistency,
      status: result.integrityStatus,
    },
    intervalWpms: view.intervalWpms,
    weakKeys: view.weakKeys,
  };
}

export type HistoryReport =
  | { status: "pro_required" }
  | {
      status: "ok";
      name: string;
      /** Newest first. */
      rows: ReportRow[];
      weakKeys: { key: string; count: number }[];
    };

/** The signed-in Pro typist's tests over the last `days` (all of them if null). */
export async function getHistoryReport(days: number | null): Promise<HistoryReport> {
  const user = await requireAuthenticatedUser();
  const { isPro } = await getSubscriptionEntitlement(user.id);
  if (!isPro) return { status: "pro_required" };

  const results = await db.testResult.findMany({
    where: {
      userId: user.id,
      // Rejected submissions are not performance.
      integrityStatus: { not: "INVALID" },
      ...(days ? { createdAt: { gte: new Date(Date.now() - days * 86_400_000) } } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: REPORT_MAX_TESTS,
    select: {
      createdAt: true,
      netWpm: true,
      rawWpm: true,
      accuracy: true,
      consistency: true,
      integrityStatus: true,
      errorMap: true,
      session: {
        select: { mode: true, language: true, codeLanguage: true, duration: true },
      },
    },
  });

  return {
    status: "ok",
    name: user.displayName || user.email,
    rows: results.map((r) => ({
      date: r.createdAt.toISOString(),
      mode: modeLabel(r.session.mode),
      language: languageLabel(r.session.language, r.session.codeLanguage),
      lengthSeconds: r.session.duration,
      netWpm: r.netWpm,
      rawWpm: r.rawWpm,
      accuracy: r.accuracy,
      consistency: r.consistency,
      status: r.integrityStatus,
    })),
    weakKeys: weakestKeys(results.map((r) => r.errorMap)),
  };
}
