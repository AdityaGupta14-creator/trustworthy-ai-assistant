import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ConfidenceRingProps {
  value: number;
  tone: "high" | "mid" | "low";
  size?: number;
  label?: string;
}

const toneStroke: Record<ConfidenceRingProps["tone"], string> = {
  high: "var(--trust-high)",
  mid: "var(--trust-mid)",
  low: "var(--trust-low)",
};

export function ConfidenceRing({ value, tone, size = 132, label = "confidence" }: ConfidenceRingProps) {
  const [progress, setProgress] = useState(0);
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const t = window.setTimeout(() => setProgress(value), 80);
    return () => window.clearTimeout(t);
  }, [value]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          stroke={toneStroke[tone]}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * progress) / 100}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            "text-3xl font-semibold tabular-nums tracking-tight",
            tone === "high" && "text-trust-high",
            tone === "mid" && "text-trust-mid",
            tone === "low" && "text-trust-low",
          )}
        >
          {Math.round(progress)}%
        </span>
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}
