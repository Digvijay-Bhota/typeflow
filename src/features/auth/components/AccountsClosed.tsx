import Link from "next/link";
import { DEMO_CLOSED_MESSAGE } from "@/lib/demo";

/** Shown on the login and sign-up pages while the site runs as a public demo. */
export function AccountsClosed() {
  return (
    <div className="animate-fade-in flex min-h-[60vh] flex-col items-center justify-center px-4">
      <div className="bg-background border-border w-full max-w-md rounded-2xl border p-8 text-center">
        <h1 className="text-foreground mb-3 text-2xl font-bold">Accounts are closed</h1>
        <p className="text-foreground mb-6 text-sm">{DEMO_CLOSED_MESSAGE}</p>
        <Link href="/" className="text-accent text-sm font-medium underline">
          Take the typing test
        </Link>
      </div>
    </div>
  );
}
