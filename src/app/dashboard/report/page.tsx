import { FileText } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { ButtonLink, PageHeader } from "@/components/ui";
import { formatAccuracy, formatWpm } from "@/features/analytics/lib/formatMetrics";
import {
  DATE_RANGES,
  DATE_RANGE_LABELS,
  describeRange,
} from "@/features/dashboard/lib/searchParams";
import { ReportActions } from "@/features/report/components/ReportActions";
import { ReportLocked } from "@/features/report/components/ReportLocked";
import { ReportSheet } from "@/features/report/components/ReportSheet";
import { summarize, toCsv } from "@/features/report/lib/report";
import { getHistoryReport } from "@/server/services/report.service";

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = (await searchParams)["range"];
  const range = DATE_RANGES.find((option) => option === raw) ?? "30";
  const report = await getHistoryReport(range === "all" ? null : Number(range));

  if (report.status !== "ok") return <ReportLocked />;

  const summary = summarize(report.rows);
  return (
    <div className="flex flex-col gap-6 pb-12 print:p-0">
      <div className="flex flex-col gap-6 print:hidden">
        <PageHeader
          title="Performance report"
          description="Save your progress as a PDF, or take every test into a spreadsheet."
          actions={
            report.rows.length > 0 && (
              <ReportActions csv={toCsv(report.rows)} fileName="typeflow-report" />
            )
          }
        />
        <nav aria-label="Report period" className="flex flex-wrap gap-2">
          {DATE_RANGES.map((option) => (
            <ButtonLink
              key={option}
              href={`/dashboard/report?range=${option}`}
              size="sm"
              variant={option === range ? "primary" : "secondary"}
              aria-current={option === range ? "page" : undefined}
            >
              {DATE_RANGE_LABELS[option]}
            </ButtonLink>
          ))}
        </nav>
      </div>

      {report.rows.length === 0 ? (
        <EmptyState
          title="No tests in this period"
          description="Choose a longer period, or take a test and come back."
          actionText="Take a typing test"
          actionHref="/typing-test"
          icon={<FileText />}
        />
      ) : (
        <ReportSheet
          title="Performance report"
          subtitle={
            <>
              <p>{report.name}</p>
              <p>{describeRange(range)}</p>
            </>
          }
          stats={[
            { label: "Tests", value: String(summary.tests) },
            { label: "Average WPM", value: formatWpm(summary.averageWpm) },
            { label: "Best WPM", value: formatWpm(summary.bestWpm) },
            { label: "Accuracy", value: formatAccuracy(summary.averageAccuracy) },
          ]}
          chart={{
            title: "Speed, test by test",
            caption: "Net words per minute, oldest on the left.",
            values: report.rows.map((row) => row.netWpm).reverse(),
          }}
          weakKeys={report.weakKeys}
          rows={report.rows}
        />
      )}
    </div>
  );
}
