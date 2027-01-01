import React from "react";
import { notFound } from "next/navigation";
import { db as prisma } from "@/server/db";
import { ResultClient } from "@/features/analytics/components/ResultClient";

import { getPublicResult } from "@/features/analytics/lib/publicResult";
import { getAuthenticatedUser } from "@/server/services/auth.service";
import { getOwnerCertificate } from "@/server/services/certificate.service";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ shareId: string }>;
}) {
  const { shareId } = await params;
  const result = await prisma.testResult.findUnique({
    where: { shareId },
    include: {
      session: {
        select: {
          mode: true,
          language: true,
          codeLanguage: true,
          trustTier: true,
          duration: true,
          // Server-only, like the passage content below.
          promptText: true,
          passage: {
            select: {
              sourceAttribution: true,
              // Server-only: needed to derive interval WPM from the trace.
              // getPublicResult never passes it to the client.
              content: true,
            },
          },
        },
      },
    },
  });

  if (!result) {
    notFound();
  }

  const viewer = await getAuthenticatedUser().catch(() => null);
  const isOwner = !!viewer && result.userId === viewer.id;

  let comparison: any = null;

  if (isOwner) {
    const recent = await prisma.testResult.findMany({
      where: {
        userId: result.userId,
        createdAt: { lt: result.createdAt },
        session: {
          mode:
            result.session.mode === "PRACTICE"
              ? { not: "PRACTICE" }
              : result.session.mode,
          language: result.session.language,
          ...(result.session.mode !== "PRACTICE" && result.session.duration
            ? { duration: result.session.duration }
            : {}),
        },
      },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    if (recent.length > 0) {
      const avgWpm = recent.reduce((sum, r) => sum + r.wpm, 0) / recent.length;
      const avgAcc = recent.reduce((sum, r) => sum + r.accuracy, 0) / recent.length;

      comparison = {
        beforeWpm: Math.round(avgWpm),
        beforeAccuracy: Math.round(avgAcc * 100),
        type: result.session.mode === "PRACTICE" ? "PRACTICE" : "TREND",
        count: recent.length,
      };
    }
  }

  const publicResult = getPublicResult(result, {
    includeId: isOwner,
    includeDetailedAnalytics: isOwner,
  });
  // Authoritative purchase/certificate state, for the owner only.
  const certificate =
    isOwner && result.session.trustTier === "CERTIFICATE"
      ? await getOwnerCertificate(viewer.id, result.id)
      : null;

  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <ResultClient
          result={publicResult}
          comparison={comparison}
          certificate={certificate}
        />
      </div>
    </div>
  );
}
