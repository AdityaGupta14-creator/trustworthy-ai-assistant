import { cn } from "@/lib/utils";
import type { ClaimStatus } from "@/lib/mock-analysis";

const map: Record<ClaimStatus, { label: string; dot: string; className: string }> = {
  supported: {
    label: "Supported",
    dot: "🟢",
    className: "bg-trust-high/12 text-trust-high border-trust-high/30",
  },
  partial: {
    label: "Partially Supported",
    dot: "🟡",
    className: "bg-trust-mid/15 text-trust-mid border-trust-mid/35",
  },
  unsupported: {
    label: "Unsupported",
    dot: "🔴",
    className: "bg-trust-low/12 text-trust-low border-trust-low/30",
  },
};

export function ReliabilityTag({
  status,
  compact = false,
  className,
}: {
  status: ClaimStatus;
  compact?: boolean;
  className?: string;
}) {
  const cfg = map[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        cfg.className,
        className,
      )}
    >
      <span aria-hidden>{cfg.dot}</span>
      {compact ? cfg.label.split(" ")[0] : cfg.label}
    </span>
  );
}
