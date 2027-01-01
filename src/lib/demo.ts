/**
 * Public demo mode.
 *
 * When `NEXT_PUBLIC_DEMO_MODE=true`, the site is a guest-only demo: the typing
 * test, practice and leaderboard work without an account, but accounts and
 * checkout are switched off. Payments are blocked on the server (API routes),
 * not only hidden in the UI, so a direct request cannot reach Razorpay.
 *
 * `NEXT_PUBLIC_*` values are inlined at build time, so changing the variable
 * needs a new deployment. Anything other than the exact string "true" is off.
 */
export function isDemoMode(): boolean {
  // Read directly, not through getClientEnv(): that validates every client
  // variable and throws if one is missing, which would take down every page
  // (the root layout calls this) in an environment that only lacks a key the
  // page never uses, such as the CI build. Literal access lets Next inline it.
  return process.env["NEXT_PUBLIC_DEMO_MODE"] === "true";
}

export const DEMO_BANNER_TEXT =
  "Demo: accounts and payments are switched off. The typing test, practice and leaderboard work without signing in.";

export const DEMO_CLOSED_MESSAGE = "Accounts and payments are switched off in this demo.";

/** JSON body for API routes that refuse to run in demo mode (send with status 403). */
export const DEMO_DISABLED_ERROR = {
  error: { code: "DEMO_MODE", message: DEMO_CLOSED_MESSAGE },
} as const;
