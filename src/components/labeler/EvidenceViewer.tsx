import { FileText, Check, X, ExternalLink } from "lucide-react";
import type { EvidenceSnippet } from "@/lib/mock-analysis";

export function EvidenceViewer({ evidence }: { evidence: EvidenceSnippet[] }) {
  return (
    <div className="space-y-3">
      {evidence.map((item) => (
        <div key={item.id} className="rounded-xl border border-border bg-surface p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold leading-tight">{item.source}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.url}</p>
              </div>
            </div>
            <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
          </div>

          <p className="mt-3 rounded-lg bg-surface-2 p-3 text-sm leading-relaxed text-foreground/90">
            {item.snippet}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.matched.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1 rounded-md bg-trust-high/12 px-2 py-1 text-xs font-medium text-trust-high"
              >
                <Check className="size-3" /> {m}
              </span>
            ))}
            {item.missing.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1 rounded-md bg-trust-low/12 px-2 py-1 text-xs font-medium text-trust-low"
              >
                <X className="size-3" /> {m}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
