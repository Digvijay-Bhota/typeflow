import { keyLabel } from "@/features/dashboard/lib/display";
import { LocalDateTime } from "@/features/dashboard/components/LocalDateTime";
import { chartPoints, type ReportRow } from "../lib/report";

/** How many tests the printed table lists; the CSV has all of them. */
export const SHEET_TABLE_ROWS = 40;

const CHART = { width: 640, height: 160 };

const percent = (value: number) => `${Math.round(value * 100)}%`;

interface ReportSheetProps {
  title: string;
  subtitle: React.ReactNode;
  stats: { label: string; value: string }[];
  chart: { title: string; caption: string; values: number[] };
  weakKeys: { key: string; count: number }[];
  rows?: ReportRow[];
}

/**
 * The report as a sheet of white paper: what is on screen is what prints,
 * whatever theme the site is in.
 */
export function ReportSheet({
  title,
  subtitle,
  stats,
  chart,
  weakKeys,
  rows,
}: ReportSheetProps) {
  const peak = Math.round(Math.max(...chart.values, 0));
  return (
    <article className="report-paper rounded-card mx-auto w-full max-w-3xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-lg sm:p-10 print:max-w-none print:border-0 print:p-0 print:shadow-none">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-4 border-(--paper-accent) pb-4">
        <div>
          <p className="font-mono text-sm font-bold text-(--paper-accent)">TypeFlow</p>
          <h1 className="text-2xl font-black">{title}</h1>
        </div>
        <div className="text-sm text-neutral-600">{subtitle}</div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 print:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border border-neutral-200 p-3">
            <dt className="text-xs font-bold tracking-wider text-neutral-500 uppercase">
              {stat.label}
            </dt>
            <dd className="mt-1 text-2xl font-black">{stat.value}</dd>
          </div>
        ))}
      </dl>

      {chart.values.length > 0 && (
        <section className="mt-8 break-inside-avoid">
          <h2 className="text-base font-bold">{chart.title}</h2>
          <p className="text-xs text-neutral-500">
            {chart.caption} Peak {peak} WPM.
          </p>
          <svg
            viewBox={`-4 -4 ${CHART.width + 8} ${CHART.height + 8}`}
            role="img"
            aria-label={`${chart.title}, peaking at ${peak} words per minute`}
            className="mt-3 h-auto w-full"
          >
            {[0, 0.5, 1].map((level) => (
              <line
                key={level}
                x1={0}
                x2={CHART.width}
                y1={CHART.height * level}
                y2={CHART.height * level}
                stroke="#e5e5e5"
              />
            ))}
            {chart.values.length > 1 ? (
              <polyline
                points={chartPoints(chart.values, CHART.width, CHART.height)}
                fill="none"
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                className="stroke-(--paper-accent)"
              />
            ) : (
              <circle
                cx={CHART.width / 2}
                cy={0}
                r={4}
                className="fill-(--paper-accent)"
              />
            )}
          </svg>
        </section>
      )}

      <section className="mt-8 break-inside-avoid">
        <h2 className="text-base font-bold">Keys to practise</h2>
        {weakKeys.length === 0 ? (
          <p className="mt-2 text-sm text-neutral-600">No missed keys. Clean typing.</p>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {weakKeys.map(({ key, count }) => (
              <li
                key={key}
                className="flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-1.5"
              >
                <span aria-hidden="true" className="font-mono text-lg font-bold">
                  {keyLabel(key).visual}
                </span>
                <span className="sr-only">{keyLabel(key).spoken}</span>
                <span className="text-xs text-neutral-500">missed {count}×</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {rows && rows.length > 0 && (
        <section className="mt-8">
          <h2 className="text-base font-bold">Recent tests</h2>
          {rows.length > SHEET_TABLE_ROWS && (
            <p className="text-xs text-neutral-500">
              The newest {SHEET_TABLE_ROWS} of {rows.length}. The CSV has them all.
            </p>
          )}
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-300 text-xs text-neutral-500 uppercase">
                <tr>
                  {["Date", "Test", "Language", "Net WPM", "Accuracy"].map((head) => (
                    <th key={head} scope="col" className="py-2 pr-3 font-bold">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, SHEET_TABLE_ROWS).map((row) => (
                  <tr
                    key={row.date}
                    className="break-inside-avoid border-b border-neutral-100"
                  >
                    <td className="py-1.5 pr-3 whitespace-nowrap">
                      <LocalDateTime value={row.date} format="date" />
                    </td>
                    <td className="py-1.5 pr-3">{row.mode}</td>
                    <td className="py-1.5 pr-3">{row.language}</td>
                    <td className="py-1.5 pr-3 font-bold">{row.netWpm.toFixed(1)}</td>
                    <td className="py-1.5">{percent(row.accuracy)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </article>
  );
}
