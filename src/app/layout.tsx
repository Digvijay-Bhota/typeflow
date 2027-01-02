import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

// Exposed as --font-inter / --font-jetbrains-mono; globals.css builds the
// Tailwind --font-sans / --font-mono stacks from them.
const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
// Only fetched by the browser where Devanagari text appears.
const fontDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
  preload: false,
});

import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Practice smarter. Type faster. Prove your skills.",
  description:
    "TypeFlow is the ultimate typing performance platform. Practice typing, improve your WPM, and earn certificates.",
  path: "/",
});

metadata.icons = { icon: "/favicon.ico" };

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

import { PALETTE_SCRIPT } from "@/features/appearance/lib/palettes";
import { SiteAnalytics } from "@/components/providers/SiteAnalytics";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ExperienceProvider } from "@/components/providers/ExperienceProvider";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SkipLink } from "@/components/shell/SkipLink";
import { DemoBanner } from "@/components/shell/DemoBanner";
import { isDemoMode } from "@/lib/demo";
import { getAuthenticatedUser } from "@/server/services/auth.service";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();
  // The theme script runs inline, so it needs this request's CSP nonce.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} ${fontDevanagari.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground selection:bg-accent/30 selection:text-accent-foreground min-h-screen antialiased">
        {/* First in the body: sets the chosen colour theme before paint. */}
        <script
          {...(nonce ? { nonce } : {})}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: PALETTE_SCRIPT }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          {...(nonce ? { nonce } : {})}
        >
          <ExperienceProvider>
            <SkipLink />
            {isDemoMode() && <DemoBanner />}
            <SiteHeader signedIn={Boolean(user)} />
            {/* The skip link's target. tabIndex -1 lets it take focus; a
                non-interactive landmark, so it draws no focus ring. */}
            <main
              id="main-content"
              tabIndex={-1}
              className="flex flex-1 flex-col outline-none"
            >
              {children}
            </main>
            <SiteFooter />
          </ExperienceProvider>
        </ThemeProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
