import { describe, it, expect, vi, afterEach } from "vitest";
import { isDemoMode } from "@/lib/demo";

/**
 * Demo mode is read from NEXT_PUBLIC_DEMO_MODE. Only the exact string "true"
 * turns it on; anything else is off, so a typo can never switch accounts and
 * payments off by accident. It must not depend on any other variable: the root
 * layout calls it, so a missing Supabase or Razorpay key would otherwise take
 * every page down.
 */
describe("isDemoMode", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("is off when the variable is not set", () => {
    delete process.env["NEXT_PUBLIC_DEMO_MODE"];
    expect(isDemoMode()).toBe(false);
  });

  it.each(["false", "TRUE", "True", "1", "yes", ""])("is off for %j", (value) => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", value);
    expect(isDemoMode()).toBe(false);
  });

  it('is on only for the exact string "true"', () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");
    expect(isDemoMode()).toBe(true);
  });

  it("does not need the other client variables", () => {
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");
    for (const name of [
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
      "NEXT_PUBLIC_RAZORPAY_KEY_ID",
    ]) {
      vi.stubEnv(name, "");
    }
    expect(() => isDemoMode()).not.toThrow();
    expect(isDemoMode()).toBe(true);
  });
});
