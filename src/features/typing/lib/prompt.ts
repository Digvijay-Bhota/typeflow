/**
 * Builds the text a session is typed against (stored as TestSession.promptText).
 *
 * A stored passage is a sentence group or a short code snippet, far less than a
 * long timed test needs, so the text is joined from several of them. Pure: the
 * caller passes the random source.
 */
import { countWords } from "./wordLimit";

/**
 * Characters a timed test is given per second of its duration (144 WPM), so the
 * clock, not the end of the text, ends the test for all but the fastest typists.
 */
export const TIMED_CHARS_PER_SECOND = 12;

function shuffled<T>(items: readonly T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

/**
 * Joins pieces of `pool`, in random order, until the text reaches both targets.
 * Every piece is used once before any is used again.
 *
 * @param pool Passage texts; empty strings are ignored
 * @param options.separator Put between pieces (" " for prose, "\n\n" for code)
 * @param options.minChars Minimum length of the result
 * @param options.minWords Minimum space-separated words (see countWords)
 * @returns The joined text and the index in `pool` of its first piece, or null
 * when the pool has no text
 */
export function composeText(
  pool: readonly string[],
  options: {
    separator: string;
    minChars?: number;
    minWords?: number;
    random?: () => number;
  }
): { text: string; firstIndex: number } | null {
  const { separator, minChars = 0, minWords = 0, random = Math.random } = options;
  const indexes = pool.map((_, i) => i).filter((i) => (pool[i] ?? "").length > 0);
  if (indexes.length === 0) return null;

  let queue = shuffled(indexes, random);
  const firstIndex = queue.shift() as number;
  let text = pool[firstIndex] as string;

  while (text.length < minChars || countWords(text) < minWords) {
    if (queue.length === 0) queue = shuffled(indexes, random);
    text += separator + (pool[queue.shift() as number] as string);
  }

  return { text, firstIndex };
}

/**
 * Splits code into what is typed and the leading whitespace of each line, which
 * is shown but skipped, as an editor with auto-indent would fill it in.
 */
export function splitIndentation(code: string): { target: string; indents: string[] } {
  const lines = code.split("\n");
  const indents = lines.map((line) => /^[ \t]*/.exec(line)?.[0] ?? "");
  const target = lines
    .map((line, i) => line.slice((indents[i] as string).length))
    .join("\n");
  return { target, indents };
}
