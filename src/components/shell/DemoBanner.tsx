import { DEMO_BANNER_TEXT } from "@/lib/demo";

/** Thin notice above the header while the site runs as a public demo. */
export function DemoBanner() {
  return (
    <div
      role="status"
      className="border-border bg-accent-soft text-accent border-b px-4 py-2 text-center text-sm print:hidden"
    >
      {DEMO_BANNER_TEXT}
    </div>
  );
}
