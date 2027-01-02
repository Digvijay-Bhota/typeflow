import { describe, expect, it } from "vitest";
import {
  chartPoints,
  summarize,
  toCsv,
  weakestKeys,
  type ReportRow,
} from "@/features/report/lib/report";

const row = (over: Partial<ReportRow> = {}): ReportRow => ({
  date: "2027-01-02T07:00:00.000Z",
  mode: "Timed",
  language: "English",
  lengthSeconds: 30,
  netWpm: 40,
  rawWpm: 44,
  accuracy: 0.9,
  consistency: 0.8,
  status: "VERIFIED",
  ...over,
});

describe("summarize", () => {
  it("averages speed and accuracy and keeps the best", () => {
    const summary = summarize([
      row(),
      row({ netWpm: 60, accuracy: 1, consistency: null }),
    ]);
    expect(summary).toEqual({
      tests: 2,
      averageWpm: 50,
      bestWpm: 60,
      averageAccuracy: 0.95,
      averageConsistency: 0.8,
    });
  });

  it("is all zeros with no tests", () => {
    expect(summarize([])).toEqual({
      tests: 0,
      averageWpm: 0,
      bestWpm: 0,
      averageAccuracy: 0,
      averageConsistency: null,
    });
  });
});

describe("weakestKeys", () => {
  it("adds misses across tests and ignores junk", () => {
    const maps = [{ a: { count: 2 }, क: { count: 5 } }, null, { a: { count: 4 }, z: 3 }];
    expect(weakestKeys(maps, 2)).toEqual([
      { key: "a", count: 6 },
      { key: "क", count: 5 },
    ]);
  });
});

describe("chartPoints", () => {
  it("spreads values across the width with the peak at the top", () => {
    expect(chartPoints([0, 50, 100], 100, 40)).toBe("0.0,40.0 50.0,20.0 100.0,0.0");
  });
});

describe("toCsv", () => {
  it("writes a header and one line per test", () => {
    const [header, line] = toCsv([row({ consistency: null })]).split("\r\n");
    expect(header).toContain("Net WPM");
    expect(line).toBe("2027-01-02T07:00:00.000Z,Timed,English,30,40.0,44.0,90,,VERIFIED");
  });

  it("quotes commas and defuses spreadsheet formulas", () => {
    const line = toCsv([row({ mode: '=1+1,"x"' })]).split("\r\n")[1];
    expect(line).toContain(`"'=1+1,""x"""`);
  });
});
