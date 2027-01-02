/** Pure calculations behind the downloadable performance report. */

export interface ReportRow {
  /** ISO timestamp. */
  date: string;
  mode: string;
  language: string;
  lengthSeconds: number | null;
  netWpm: number;
  rawWpm: number;
  /** 0 to 1. */
  accuracy: number;
  /** 0 to 1, or null when a test was too short to score. */
  consistency: number | null;
  status: string;
}

export interface ReportSummary {
  tests: number;
  averageWpm: number;
  bestWpm: number;
  /** 0 to 1. */
  averageAccuracy: number;
  averageConsistency: number | null;
}

const mean = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

export function summarize(rows: readonly ReportRow[]): ReportSummary {
  const consistencies = rows.flatMap((row) =>
    row.consistency === null ? [] : [row.consistency]
  );
  return {
    tests: rows.length,
    averageWpm: mean(rows.map((row) => row.netWpm)),
    bestWpm: rows.reduce((best, row) => Math.max(best, row.netWpm), 0),
    averageAccuracy: mean(rows.map((row) => row.accuracy)),
    averageConsistency: consistencies.length ? mean(consistencies) : null,
  };
}

/** The keys missed most often across several tests' error maps. */
export function weakestKeys(
  errorMaps: readonly unknown[],
  limit = 8
): { key: string; count: number }[] {
  const totals = new Map<string, number>();
  for (const map of errorMaps) {
    if (!map || typeof map !== "object") continue;
    for (const [key, value] of Object.entries(map)) {
      const count = (value as { count?: unknown } | null)?.count;
      if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) continue;
      totals.set(key, (totals.get(key) ?? 0) + count);
    }
  }
  return [...totals]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

/** Points for an SVG polyline, scaled to the box with zero at the bottom. */
export function chartPoints(
  values: readonly number[],
  width: number,
  height: number
): string {
  const top = Math.max(...values, 1);
  const step = values.length > 1 ? width / (values.length - 1) : 0;
  return values
    .map((value, i) => {
      const x = values.length > 1 ? i * step : width / 2;
      return `${x.toFixed(1)},${(height - (value / top) * height).toFixed(1)}`;
    })
    .join(" ");
}

/** A cell that a spreadsheet will never read as a formula. */
function cell(value: string | number): string {
  let text = String(value);
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function toCsv(rows: readonly ReportRow[]): string {
  const percent = (value: number) => Math.round(value * 1000) / 10;
  const lines = [
    [
      "Date (UTC)",
      "Mode",
      "Language",
      "Length (seconds)",
      "Net WPM",
      "Raw WPM",
      "Accuracy %",
      "Consistency %",
      "Status",
    ],
    ...rows.map((row) => [
      row.date,
      row.mode,
      row.language,
      row.lengthSeconds ?? "",
      row.netWpm.toFixed(1),
      row.rawWpm.toFixed(1),
      percent(row.accuracy),
      row.consistency === null ? "" : percent(row.consistency),
      row.status,
    ]),
  ];
  return lines.map((line) => line.map(cell).join(",")).join("\r\n") + "\r\n";
}
