import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PanelLeft, ShieldCheck, Sparkle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { AppSidebar } from "@/components/labeler/AppSidebar";
import { ChatBubble, ThinkingBubble } from "@/components/labeler/ChatBubble";
import { PromptComposer } from "@/components/labeler/PromptComposer";
import {
  mockAnalyze,
  seedConversations,
  type ChatMessage,
  type Conversation,
} from "@/lib/mock-analysis";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Veridict — AI Hallucination Confidence Labeler" },
      {
        name: "description",
        content:
          "Score every AI answer for evidence-backed confidence: claim analysis, hallucination risk, and source completeness in one trust report.",
      },
      { property: "og:title", content: "Veridict — AI Hallucination Confidence Labeler" },
      {
        property: "og:description",
        content:
          "Evidence-grounded AI assistant with confidence scoring, claim-level verification, and hallucination risk reporting.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const suggestions = [
  "Summarize our Q3 security posture from the attached audit",
  "Does this vendor claim hold up against the evidence?",
  "Extract and verify the statistics in this report",
];

function Index() {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [activeId, setActiveId] = useState(seedConversations[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = (text: string, attachments: string[]) => {
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      attachments,
    };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    // Swap this timeout for a POST to /analyze later.
    window.setTimeout(() => {
      const { answer, report } = mockAnalyze(text, attachments.length > 0);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: answer, report },
      ]);
      setLoading(false);
    }, 1500);

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId && messages.length === 0
          ? { ...c, title: text.slice(0, 42), updatedAt: "Just now" }
          : c,
      ),
    );
  };

  const newChat = () => {
    const conv: Conversation = {
      id: `conv-${Date.now()}`,
      title: "New analysis",
      updatedAt: "Just now",
      messages: [],
    };
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    setMessages([]);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          setMessages([]);
          setSidebarOpen(false);
        }}
        onNew={newChat}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass-panel sticky top-0 z-20 flex items-center gap-3 px-4 py-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <PanelLeft className="size-4" />
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold">
              AI Hallucination Confidence Labeler
            </h1>
            <p className="text-xs text-muted-foreground">
              Every answer scored, every claim traced to evidence
            </p>
          </div>
          <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground sm:inline-flex">
            <span className="size-1.5 rounded-full bg-trust-high" />
            Analyzer online
          </span>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-4 py-8">
            {messages.length === 0 && !loading ? (
              <div className="animate-rise flex flex-col items-center pt-10 text-center">
                <span className="gradient-brand mb-5 flex size-14 items-center justify-center rounded-2xl shadow-lift">
                  <ShieldCheck className="size-7 text-primary-foreground" />
                </span>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Trustworthy answers, labeled.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  Ask a question or attach source documents. Every response arrives with a
                  confidence score, claim-by-claim verification, and an explicit hallucination
                  risk rating.
                </p>
                <div className="mt-8 grid w-full gap-2.5 sm:grid-cols-3">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s, [])}
                      className="rounded-xl border border-border bg-card p-3.5 text-left text-sm leading-snug shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      <Sparkle className="mb-2 size-4 text-primary" />
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {messages.map((m) => (
                  <ChatBubble key={m.id} message={m} />
                ))}
                {loading && <ThinkingBubble />}
              </div>
            )}
            <div ref={endRef} />
          </div>
        </main>

        <div className="border-t border-border bg-background/80 px-4 py-4 backdrop-blur">
          <PromptComposer onSend={send} disabled={loading} />
        </div>
      </div>

      <Toaster />
    </div>
  );
}
