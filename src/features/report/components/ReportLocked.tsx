import { Lock } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";

export function ReportLocked({ ownerOnly }: { ownerOnly?: boolean }) {
  return (
    <EmptyState
      title={ownerOnly ? "This report is private" : "Reports are a Pro feature"}
      description={
        ownerOnly
          ? "A test's report can only be downloaded by the account that took it."
          : "Pro lets you save your performance as a PDF or a spreadsheet."
      }
      actionText={ownerOnly ? "Take a typing test" : "See Pro"}
      actionHref={ownerOnly ? "/typing-test" : "/pricing"}
      icon={<Lock />}
    />
  );
}
