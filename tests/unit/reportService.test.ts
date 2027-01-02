import { beforeEach, describe, expect, it, vi } from "vitest";

const findUnique = vi.fn();
const findMany = vi.fn();
const viewer = vi.fn();
const entitlement = vi.fn();

vi.mock("@/server/db", () => ({ db: { testResult: { findUnique, findMany } } }));
vi.mock("@/server/services/auth.service", () => ({
  getAuthenticatedUser: viewer,
  requireAuthenticatedUser: viewer,
}));
vi.mock("@/server/services/subscription.service", () => ({
  getSubscriptionEntitlement: entitlement,
}));

const { getHistoryReport, getResultReport } = await import(
  "@/server/services/report.service"
);

const stored = {
  userId: "owner",
  shareId: "s1",
  createdAt: new Date("2027-01-02T07:00:00Z"),
  netWpm: 40,
  rawWpm: 44,
  accuracy: 0.9,
  consistency: null,
  integrityStatus: "VERIFIED",
  errorMap: { a: { count: 2 } },
  session: { mode: "TIMED", language: "ENGLISH", codeLanguage: null, duration: 30 },
};

beforeEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
  findUnique.mockResolvedValue(stored);
  findMany.mockResolvedValue([stored]);
  viewer.mockResolvedValue({ id: "owner", email: "a@b.c", displayName: "" });
  entitlement.mockResolvedValue({ isPro: true });
});

describe("one test's report", () => {
  it("goes to its Pro owner", async () => {
    expect((await getResultReport("s1")).status).toBe("ok");
  });

  it("is refused to anyone else", async () => {
    viewer.mockResolvedValue({ id: "someone-else" });
    expect((await getResultReport("s1")).status).toBe("not_owner");
    viewer.mockResolvedValue(null);
    expect((await getResultReport("s1")).status).toBe("not_owner");
  });

  it("needs Pro", async () => {
    entitlement.mockResolvedValue({ isPro: false });
    expect((await getResultReport("s1")).status).toBe("pro_required");
  });

  it("is open by share link in the public demo", async () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");
    viewer.mockResolvedValue(null);
    const report = await getResultReport("s1");
    expect(report.status).toBe("ok");
    expect(report.status === "ok" && report.row.language).toBe("English");
  });

  it("says when there is no such result", async () => {
    findUnique.mockResolvedValue(null);
    expect((await getResultReport("nope")).status).toBe("not_found");
  });
});

describe("the history report", () => {
  it("reads only the viewer's own accepted tests", async () => {
    const report = await getHistoryReport(30);
    const where = findMany.mock.calls[0]![0].where;
    expect(where.userId).toBe("owner");
    expect(where.integrityStatus).toEqual({ not: "INVALID" });
    expect(report.status === "ok" && report.weakKeys).toEqual([{ key: "a", count: 2 }]);
  });

  it("reads nothing without Pro, even in the demo", async () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");
    entitlement.mockResolvedValue({ isPro: false });
    expect((await getHistoryReport(null)).status).toBe("pro_required");
    expect(findMany).not.toHaveBeenCalled();
  });
});
