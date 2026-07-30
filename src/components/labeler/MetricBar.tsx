import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function MetricBar({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "high" | "mid" | "low";
}) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = window.setTimeout(() => setWidth(value), 120);
    return () => window.clearTimeout(t);
  }, [value]);

  return (
    <div className="rounded-xl border border-border bg-surface p-3.5">
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold tabular-nums">{value}%</span>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full rounded-full",
            tone === "high" && "bg-trust-high",
            tone === "mid" && "bg-trust-mid",
            tone === "low" && "bg-trust-low",
          )}
          style={{ width: `${width}%`, transition: "width 1s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </div>
    </div>
  );
}
