import { useRef, useState, type FormEvent } from "react";
import { Paperclip, ArrowUp, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function PromptComposer({
  onSend,
  disabled,
}: {
  onSend: (text: string, attachments: string[]) => void;
  disabled?: boolean;
}) {
  const [value, setValue] = useState("");
  const [attachments, setAttachments] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value.trim(), attachments);
    setValue("");
    setAttachments([]);
  };

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-3xl">
      {attachments.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {attachments.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs"
            >
              <Paperclip className="size-3 text-primary" />
              {a}
              <button
                type="button"
                onClick={() => setAttachments((p) => p.filter((x) => x !== a))}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-2 shadow-lift transition-shadow focus-within:ring-2 focus-within:ring-ring/40">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) submit(e);
          }}
          rows={2}
          placeholder="Ask anything — every answer is scored for evidence-backed confidence…"
          className="max-h-40 w-full resize-none bg-transparent px-3 py-2.5 text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
        />
        <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={() => fileRef.current?.click()}
          >
            <Paperclip className="size-4" />
            Attach evidence
          </Button>
          <input
            ref={fileRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const names = Array.from(e.target.files ?? []).map((f) => f.name);
              if (names.length) {
                setAttachments((p) => [...new Set([...p, ...names])]);
                toast.success(`${names.length} evidence file(s) attached`);
              }
              e.target.value = "";
            }}
          />
          <Button type="submit" size="icon" disabled={disabled || !value.trim()} className="rounded-xl">
            <ArrowUp className="size-4" />
          </Button>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Confidence scores are generated from a mock analyzer. Always verify critical claims.
      </p>
    </form>
  );
}
