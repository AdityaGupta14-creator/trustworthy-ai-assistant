import { cn } from "@/lib/utils";
import type { Claim, ClaimStatus } from "@/lib/mock-analysis";
import { ReliabilityTag } from "./ReliabilityTag";

const rowTone: Record<ClaimStatus, string> = {
  supported: "border-l-trust-high bg-trust-high/[0.06]",
  partial: "border-l-trust-mid bg-trust-mid/[0.08]",
  unsupported: "border-l-trust-low bg-trust-low/[0.06]",
};

export function ClaimTable({ claims }: { claims: Claim[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="hidden grid-cols-[1.2fr_1.4fr_auto] gap-4 bg-surface-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
        <span>Claim</span>
        <span>Supporting evidence</span>
        <span>Status</span>
      </div>
      <div className="divide-y divide-border">
        {claims.map((claim) => (
          <div
            key={claim.id}
            className={cn(
              "grid grid-cols-1 gap-2 border-l-2 px-4 py-3.5 text-sm transition-colors sm:grid-cols-[1.2fr_1.4fr_auto] sm:gap-4 sm:items-start",
              rowTone[claim.status],
            )}
          >
            <p className="font-medium leading-relaxed">{claim.text}</p>
            <p className="text-muted-foreground leading-relaxed">{claim.evidence}</p>
            <div className="sm:justify-self-end">
              <ReliabilityTag status={claim.status} compact />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
