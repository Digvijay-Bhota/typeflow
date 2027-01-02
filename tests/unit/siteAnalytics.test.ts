import { describe, expect, it } from "vitest";
import { pathOnly } from "@/components/providers/SiteAnalytics";

describe("pathOnly", () => {
  it("drops query strings and fragments, which can hold codes and tokens", () => {
    expect(pathOnly("https://x.test/auth/callback?code=secret")).toBe(
      "https://x.test/auth/callback"
    );
    expect(pathOnly("https://x.test/a#access_token=secret")).toBe("https://x.test/a");
    expect(pathOnly("https://x.test/result/abc")).toBe("https://x.test/result/abc");
  });
});
