/**
 * The Hindi passages and code snippets, the text a session is built from them,
 * and the migration that puts them in existing databases.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { addedCode, addedEnglish, addedHindi } from "@/features/typing/lib/addedPassages";
import { codeSnippets } from "@/features/typing/lib/codePassages";
import { hindiPassages } from "@/features/typing/lib/hindiPassages";
import { englishPassages } from "@/features/typing/lib/passages";
import {
  composeText,
  splitIndentation,
  TIMED_CHARS_PER_SECOND,
} from "@/features/typing/lib/prompt";
import { countWords } from "@/features/typing/lib/wordLimit";
import { CODE_LANGUAGES, TEST_DURATIONS } from "@/lib/constants";

const snippets = Object.values(codeSnippets).flat();

describe("Hindi passages", () => {
  it.each(hindiPassages.map((p) => [p.id, p.content] as const))(
    "%s can be typed one code point at a time",
    (_id, content) => {
      expect(content).toBe(content.normalize("NFC"));
      // Devanagari and basic punctuation only: no zero-width joiners, no
      // typographic quotes, no line breaks, single spaces.
      expect(content).toMatch(/^[\u0900-\u097F,.?!-]+( [\u0900-\u097F,.?!-]+)*$/);
    }
  );

  it("has enough variety for a test not to repeat itself quickly", () => {
    expect(hindiPassages.length).toBeGreaterThanOrEqual(10);
    expect(new Set(hindiPassages.map((p) => p.content)).size).toBe(hindiPassages.length);
  });
});

describe("code snippets", () => {
  it("offers at least five for every code language", () => {
    for (const name of CODE_LANGUAGES) {
      expect(codeSnippets[name].length, name).toBeGreaterThanOrEqual(5);
    }
    expect(new Set(snippets).size).toBe(snippets.length);
  });

  it("is printable ASCII indented with spaces, without long lines", () => {
    for (const code of snippets) {
      expect(code).toMatch(/^[\x20-\x7e\n]+$/);
      for (const line of code.split("\n")) {
        expect(line.length, line).toBeLessThanOrEqual(70);
      }
    }
  });
});

describe("composeText", () => {
  const pool = ["one two", "three four", "five six"];

  it("reaches both targets using every piece before repeating one", () => {
    const composed = composeText(pool, { separator: " ", minWords: 6 });
    expect(composed).not.toBeNull();
    for (const piece of pool) expect(composed!.text).toContain(piece);
    expect(countWords(composed!.text)).toBe(6);
    expect(pool[composed!.firstIndex]).toBe(composed!.text.split(" ", 2).join(" "));
  });

  it("repeats the pool when one pass is not enough", () => {
    const composed = composeText(["ab"], { separator: "\n\n", minChars: 9 });
    expect(composed!.text).toBe("ab\n\nab\n\nab");
  });

  it("returns null with nothing to build from", () => {
    expect(composeText([], { separator: " ", minChars: 10 })).toBeNull();
    expect(composeText([""], { separator: " ", minChars: 10 })).toBeNull();
  });

  it("fills the longest timed test in Hindi and in every code language", () => {
    const minChars = Math.max(...TEST_DURATIONS) * TIMED_CHARS_PER_SECOND;
    const hindi = composeText(
      hindiPassages.map((p) => p.content),
      { separator: " ", minChars }
    );
    expect(hindi!.text.length).toBeGreaterThanOrEqual(minChars);
    for (const name of CODE_LANGUAGES) {
      const code = composeText(codeSnippets[name], { separator: "\n\n", minChars });
      expect(code!.text.length).toBeGreaterThanOrEqual(minChars);
    }
  });
});

describe("splitIndentation", () => {
  it("leaves each line's leading whitespace out of what is typed", () => {
    expect(splitIndentation("if (a) {\n  b();\n\t  \n}")).toEqual({
      target: "if (a) {\nb();\n\n}",
      indents: ["", "  ", "\t  ", ""],
    });
  });

  it("gives back the original when the two are put together", () => {
    for (const code of snippets) {
      const { target, indents } = splitIndentation(code);
      const rebuilt = target
        .split("\n")
        .map((line, i) => `${indents[i]}${line}`)
        .join("\n");
      expect(rebuilt).toBe(code);
    }
  });
});

describe("migration 20270101000100_hindi_and_code_passages", () => {
  const sql = readFileSync(
    resolve(
      __dirname,
      "../../prisma/migrations/20270101000100_hindi_and_code_passages/migration.sql"
    ),
    "utf8"
  );
  const quote = (text: string) => `'${text.replace(/'/g, "''")}'`;

  it("inserts exactly the Hindi passages and code snippets", () => {
    // The first 12 passages and 5 snippets per language; later ones are below.
    const hindiRows = hindiPassages
      .slice(0, 12)
      .map(
        (p) =>
          `    (${quote(p.content)}, ${p.content.split(" ").length}, ${p.content.length})`
      );
    const codeRows = CODE_LANGUAGES.flatMap((name) =>
      codeSnippets[name]
        .slice(0, 5)
        .map(
          (code) =>
            `    (${quote(code)}, '${name.toUpperCase()}', ${code.split(/\s+/).length}, ${code.length})`
        )
    );
    expect(sql).toContain(`FROM (VALUES\n${hindiRows.join(",\n")}\n) AS v(`);
    expect(sql).toContain(`FROM (VALUES\n${codeRows.join(",\n")}\n) AS v(`);
  });

  it("only adds rows that are missing", () => {
    const statements = sql.replace(/^ {4}\(.*$/gm, "");
    expect(statements).not.toMatch(/\b(DELETE|UPDATE|DROP|TRUNCATE)\b/);
    expect(sql.match(/WHERE NOT EXISTS/g)).toHaveLength(2);
  });
});

describe("migration 20270102000000_more_passages", () => {
  const sql = readFileSync(
    resolve(
      __dirname,
      "../../prisma/migrations/20270102000000_more_passages/migration.sql"
    ),
    "utf8"
  );
  const quote = (text: string) => `'${text.replace(/'/g, "''")}'`;

  it("inserts exactly the added text", () => {
    const english = addedEnglish.map(
      (p) =>
        `    (${quote(p.content)}, ${quote(p.category)}, '${p.difficulty.toUpperCase()}', ${countWords(p.content)}, ${p.content.length})`
    );
    const hindi = addedHindi.map(
      (text) => `    (${quote(text)}, ${text.split(" ").length}, ${text.length})`
    );
    const code = CODE_LANGUAGES.flatMap((name) =>
      addedCode[name].map(
        (text) =>
          `    (${quote(text)}, '${name.toUpperCase()}', ${text.split(/\s+/).length}, ${text.length})`
      )
    );
    for (const rows of [english, hindi, code]) {
      expect(sql).toContain(`FROM (VALUES\n${rows.join(",\n")}\n) AS v(`);
    }
  });

  it("only adds rows that are missing", () => {
    expect(sql).not.toMatch(/^(DELETE|UPDATE|DROP|TRUNCATE)\b/m);
    expect(sql.match(/WHERE NOT EXISTS/g)).toHaveLength(3);
  });

  it("repeats nothing", () => {
    for (const list of [
      englishPassages.map((p) => p.content),
      hindiPassages.map((p) => p.content),
      Object.values(codeSnippets).flat(),
    ]) {
      expect(new Set(list).size).toBe(list.length);
    }
  });
});
