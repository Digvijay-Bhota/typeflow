"use client";

import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui";

/** "Save as PDF" goes through the browser's print dialog, so every script prints. */
export function ReportActions({ csv, fileName }: { csv: string; fileName: string }) {
  const downloadCsv = () => {
    // The byte-order mark makes Excel read Hindi as UTF-8.
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileName}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-wrap gap-3 print:hidden">
      <Button type="button" onClick={() => window.print()}>
        <Printer aria-hidden="true" className="size-4" /> Save as PDF
      </Button>
      <Button type="button" variant="secondary" onClick={downloadCsv}>
        <Download aria-hidden="true" className="size-4" /> Download CSV
      </Button>
    </div>
  );
}
