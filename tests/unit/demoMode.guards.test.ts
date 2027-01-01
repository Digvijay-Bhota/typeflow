import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

/**
 * In demo mode, checkout and accounts are refused on the server, before any
 * rate limiter, Supabase, database or Razorpay call. Hiding buttons is not
 * enough: a direct request must fail too.
 */
const m = vi.hoisted(() => ({
  rateLimit: vi.fn(),
  getAuthenticatedUser: vi.fn(),
  requireAuthenticatedUser: vi.fn(),
  createCertificateOrder: vi.fn(),
  createProSubscription: vi.fn(),
  createClient: vi.fn(),
  redirect: vi.fn((url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
}));

vi.mock("@/lib/demo", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/demo")>();
  return { ...actual, isDemoMode: vi.fn(() => true) };
});
vi.mock("@/server/middleware/rateLimit", () => ({ rateLimit: m.rateLimit }));
vi.mock("@/server/services/auth.service", () => ({
  getAuthenticatedUser: m.getAuthenticatedUser,
  requireAuthenticatedUser: m.requireAuthenticatedUser,
}));
vi.mock("@/server/services/payment.service", () => ({
  createCertificateOrder: m.createCertificateOrder,
}));
vi.mock("@/server/services/subscription.service", () => ({
  createProSubscription: m.createProSubscription,
}));
vi.mock("@/lib/supabase/server", () => ({ createClient: m.createClient }));
vi.mock("next/navigation", () => ({ redirect: m.redirect }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({ headers: vi.fn().mockResolvedValue(new Headers()) }));

import { isDemoMode } from "@/lib/demo";
import { POST as createOrder } from "@/app/api/payment/create-order/route";
import { POST as createSubscription } from "@/app/api/subscription/create/route";
import { login, signup } from "@/app/(auth)/actions";

function post(path: string, body: unknown): NextRequest {
  return new NextRequest(`http://localhost${path}`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  });
}

function credentials(): FormData {
  const form = new FormData();
  form.set("email", "visitor@example.com");
  form.set("password", "correct horse battery staple");
  form.set("displayName", "Visitor");
  return form;
}

function expectNothingCalled() {
  for (const fn of [
    m.rateLimit,
    m.getAuthenticatedUser,
    m.requireAuthenticatedUser,
    m.createCertificateOrder,
    m.createProSubscription,
    m.createClient,
  ]) {
    expect(fn).not.toHaveBeenCalled();
  }
}

describe("demo mode guards", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(isDemoMode).mockReturnValue(true);
  });

  it("refuses to create a certificate order", async () => {
    const res = await createOrder(
      post("/api/payment/create-order", { certificateId: "c1" })
    );
    expect(res.status).toBe(403);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe(
      "DEMO_MODE"
    );
    expectNothingCalled();
  });

  it("refuses to create a Pro subscription", async () => {
    const res = await createSubscription(
      post("/api/subscription/create", { interval: "monthly" })
    );
    expect(res.status).toBe(403);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe(
      "DEMO_MODE"
    );
    expectNothingCalled();
  });

  it("refuses log in and sign up before Supabase is touched", async () => {
    await expect(login(credentials())).rejects.toThrow("NEXT_REDIRECT:/login?error=");
    await expect(signup(credentials())).rejects.toThrow("NEXT_REDIRECT:/signup?error=");
    expectNothingCalled();
  });

  it("does not block anything when demo mode is off", async () => {
    vi.mocked(isDemoMode).mockReturnValue(false);
    m.rateLimit.mockResolvedValue({ success: false });
    const order = await createOrder(
      post("/api/payment/create-order", { certificateId: "c1" })
    );
    const sub = await createSubscription(
      post("/api/subscription/create", { interval: "monthly" })
    );
    expect(order.status).toBe(429);
    expect(sub.status).toBe(429);
    expect(m.rateLimit).toHaveBeenCalledTimes(2);
  });
});
