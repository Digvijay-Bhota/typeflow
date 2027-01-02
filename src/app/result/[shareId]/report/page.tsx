import { notFound } from "next/navigation";
import { ButtonLink, Container } from "@/components/ui";
import { constructMetadata } from "@/lib/seo";
import { LocalDateTime } from "@/features/dashboard/components/LocalDateTime";
import { ReportActions } from "@/features/report/components/ReportActions";
import { ReportLocked } from "@/features/report/components/ReportLocked";
import { ReportSheet } from "@/features/report/components/ReportSheet";
import { toCsv } from "@/features/report/lib/report";
import { getResultReport } from "@/server/services/report.service";

export const metadata = constructMetadata({
  title: "Performance report",
  description: "A printable report of one typing test",
  path: "/result",
  noindex: true,
});

export default async function ResultReportPage({
  params,
}: {
  params: Promise<{ shareId: string }>;
}) {
  const { shareId } = await params;
  const report = await getResultReport(shareId);
  if (report.status === "not_found") notFound();

  if (report.status !== "ok") {
    return (
      <Container className="py-12">
        <ReportLocked ownerOnly={report.status === "not_owner"} />
      </Container>
    );
  }

  const { row } = report;
  return (
    <Container className="flex flex-col gap-6 py-8 print:p-0">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 print:hidden">
        <ButtonLink href={`/result/${shareId}`} variant="ghost" size="sm">
          ← Back to result
        </ButtonLink>
        <ReportActions csv={toCsv([row])} fileName={`typeflow-result-${shareId}`} />
      </div>
      <ReportSheet
        title="Performance report"
        subtitle={
          <>
            <p>
              {row.mode} · {row.language}
              {row.status === "REVIEW" && " · Under review"}
            </p>
            <p>
              <LocalDateTime value={row.date} />
            </p>
          </>
        }
        stats={[
          { label: "Net WPM", value: row.netWpm.toFixed(1) },
          { label: "Raw WPM", value: String(Math.round(row.rawWpm)) },
          { label: "Accuracy", value: `${Math.round(row.accuracy * 100)}%` },
          {
            label: "Consistency",
            value:
              row.consistency === null ? "—" : `${Math.round(row.consistency * 100)}%`,
          },
        ]}
        chart={{
          title: "Speed over time",
          caption: "Words per minute in each five seconds.",
          values: report.intervalWpms,
        }}
        weakKeys={report.weakKeys}
      />
    </Container>
  );
}
