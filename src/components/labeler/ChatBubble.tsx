import { useState } from "react";
import { Copy, Check, FileSearch, User, ShieldCheck, Paperclip } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { ChatMessage } from "@/lib/mock-analysis";
import { TrustReportPanel } from "./TrustReportPanel";

export function ChatBubble({ message }: { message: ChatMessage }) {
  const [copied, setCopied] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);

  if (message.role === "user") {
    return (
      <div className="animate-rise flex justify-end gap-3">
        <div className="max-w-[min(42rem,85%)] rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-primary-foreground shadow-soft">
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          {message.attachments?.length ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {message.attachments.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-1 rounded-md bg-primary-foreground/15 px-2 py-0.5 text-xs"
                >
                  <Paperclip className="size-3" />
                  {a}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface">
          <User className="size-4 text-muted-foreground" />
        </span>
      </div>
    );
  }

  const copy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    toast.success("Response copied to clipboard");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="animate-rise flex gap-3">
      <span className="gradient-brand mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
        <ShieldCheck className="size-4 text-primary-foreground" />
      </span>
      <div className="min-w-0 flex-1 space-y-4">
        <div className="space-y-3">
          <p className="whitespace-pre-wrap text-[0.95rem] leading-7 text-foreground">
            {message.content}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" size="sm" className="gap-1.5" onClick={copy}>
              {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
              Copy response
            </Button>
            {message.report && (
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5"
                onClick={() => setShowEvidence((v) => !v)}
              >
                <FileSearch className="size-3.5" />
                {showEvidence ? "Hide evidence" : "View evidence"}
              </Button>
            )}
          </div>
        </div>

        {message.report && (
          <TrustReportPanel
            report={message.report}
            showEvidence={showEvidence}
            onToggleEvidence={() => setShowEvidence((v) => !v)}
          />
        )}
      </div>
    </div>
  );
}

export function ThinkingBubble() {
  return (
    <div className="animate-rise flex gap-3">
      <span className="gradient-brand mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full">
        <ShieldCheck className="size-4 animate-pulse text-primary-foreground" />
      </span>
      <div className="min-w-0 flex-1 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-5">
            <Skeleton className="size-[120px] rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-6 w-40 rounded-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-16 rounded-xl" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Decomposing claims and matching evidence…</p>
      </div>
    </div>
  );
}
