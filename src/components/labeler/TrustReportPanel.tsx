import { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  Download,
  ShieldCheck,
  Activity,
  BookOpenCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TrustReport } from "@/lib/mock-analysis";
import { ConfidenceRing } from "./ConfidenceRing";
import { ReliabilityTag } from "./ReliabilityTag";
import { MetricBar } from "./MetricBar";
import { ClaimTable } from "./ClaimTable";
import { EvidenceViewer } from "./EvidenceViewer";

function toneFor(value: number) {
  if (value >= 75) return "high" as const;
  if (value >= 45) return "mid" as const;
  return "low" as const;
}

const riskTone = {
  Low: "bg-trust-high/12 text-trust-high border-trust-high/30",
  Medium: "bg-trust-mid/15 text-trust-mid border-trust-mid/35",
  High: "bg-trust-low/12 text-trust-low border-trust-low/30",
};

export function TrustReportPanel({
  report,
  showEvidence,
  onToggleEvidence,
}: {
  report: TrustReport;
  showEvidence: boolean;
  onToggleEvidence: () => void;
}) {
  const [expanded, setExpanded] = useState(true);
  const tone = toneFor(report.confidence);

  return (
    <div className="animate-rise overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="gradient-surface flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="gradient-brand flex size-7 items-center justify-center rounded-lg">
            <ShieldCheck className="size-4 text-primary-foreground" />
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">AI Trust Report</p>
            <p className="text-xs text-muted-foreground">Grounding &amp; hallucination analysis</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setExpanded((v) => !v)} className="gap-1.5">
          {expanded ? "Collapse analysis" : "Expand analysis"}
          <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
        </Button>
      </div>

      <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center">
        <ConfidenceRing value={report.confidence} tone={tone} />
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <ReliabilityTag status={report.reliability} />
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
                riskTone[report.hallucinationRisk],
              )}
            >
              <Activity className="size-3.5" />
              {report.hallucinationRisk} hallucination risk
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{report.reason}</p>
        </div>
      </div>

      {report.warning && (
        <div className="mx-5 mb-5 flex items-start gap-2.5 rounded-xl border border-trust-mid/40 bg-trust-mid/10 px-4 py-3">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-trust-mid" />
          <p className="text-sm leading-relaxed text-trust-mid">{report.warning}</p>
        </div>
      )}

      {expanded && (
        <div className="space-y-6 border-t border-border p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricBar
              label="Evidence coverage"
              value={report.evidenceCoverage}
              tone={toneFor(report.evidenceCoverage)}
            />
            <MetricBar
              label="Claim match score"
              value={report.claimMatch}
              tone={toneFor(report.claimMatch)}
            />
            <MetricBar
              label="Source completeness"
              value={report.sourceCompleteness}
              tone={toneFor(report.sourceCompleteness)}
            />
          </div>

          <div>
            <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold">
              <BookOpenCheck className="size-4 text-primary" />
              Claim analysis
            </h4>
            <ClaimTable claims={report.claims} />
          </div>

          {showEvidence && (
            <div className="animate-rise">
              <h4 className="mb-2.5 text-sm font-semibold">Evidence viewer</h4>
              <EvidenceViewer evidence={report.evidence} />
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={onToggleEvidence}>
              {showEvidence ? "Hide evidence" : "View evidence"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => toast.success("Report queued", { description: "PDF export is UI-only in this prototype." })}
            >
              <Download className="size-3.5" />
              Download report
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
