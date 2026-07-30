export type ClaimStatus = "supported" | "partial" | "unsupported";

export interface Claim {
  id: string;
  text: string;
  evidence: string;
  status: ClaimStatus;
}

export interface EvidenceSnippet {
  id: string;
  source: string;
  url: string;
  snippet: string;
  matched: string[];
  missing: string[];
}

export interface TrustReport {
  confidence: number;
  reliability: ClaimStatus;
  reason: string;
  warning?: string;
  hallucinationRisk: "Low" | "Medium" | "High";
  evidenceCoverage: number;
  claimMatch: number;
  sourceCompleteness: number;
  claims: Claim[];
  evidence: EvidenceSnippet[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  report?: TrustReport;
  attachments?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

/**
 * Mock analyzer. Replace with a call to POST /analyze later; the response
 * shape is intentionally identical to `TrustReport`.
 */
export function mockAnalyze(prompt: string, hasEvidence: boolean): {
  answer: string;
  report: TrustReport;
} {
  const seed = prompt.length % 3;

  const variants: TrustReport[] = [
    {
      confidence: 92,
      reliability: "supported",
      reason:
        "Every substantive claim in the answer maps to at least one retrieved source passage. Numeric values match the cited documents within tolerance. No unsupported extrapolation was detected.",
      hallucinationRisk: "Low",
      evidenceCoverage: 94,
      claimMatch: 91,
      sourceCompleteness: 88,
      claims: [
        {
          id: "c1",
          text: "The described method reduces factual errors versus an unaided baseline.",
          evidence: "Sec. 4.2 reports a measurable drop in error rate across all evaluated splits.",
          status: "supported",
        },
        {
          id: "c2",
          text: "Retrieval grounding improves calibration of confidence estimates.",
          evidence: "Table 3 shows lower expected calibration error with retrieval enabled.",
          status: "supported",
        },
        {
          id: "c3",
          text: "Gains hold across every language evaluated.",
          evidence: "Only English and German results are reported in the source.",
          status: "partial",
        },
      ],
      evidence: [
        {
          id: "e1",
          source: "Grounded Generation Benchmark — Technical Report",
          url: "internal://evidence/grounded-generation-report",
          snippet:
            "Across the evaluated splits, grounding responses in retrieved passages lowered the measured factual error rate relative to the unaided baseline, and reduced expected calibration error.",
          matched: ["reduces factual errors", "improves calibration"],
          missing: ["every language evaluated"],
        },
      ],
    },
    {
      confidence: 61,
      reliability: "partial",
      reason:
        "The core of the answer is grounded, but two secondary statements extend beyond what the attached evidence shows. Treat quantitative details as indicative rather than verified.",
      warning:
        "Partial evidence: some claims rely on inference rather than a cited passage. Attach more sources for a stronger verdict.",
      hallucinationRisk: "Medium",
      evidenceCoverage: 58,
      claimMatch: 64,
      sourceCompleteness: 47,
      claims: [
        {
          id: "c1",
          text: "The primary mechanism works as described.",
          evidence: "Introduction and Sec. 2 describe the same mechanism.",
          status: "supported",
        },
        {
          id: "c2",
          text: "Adoption is widespread across the industry.",
          evidence: "No adoption figures appear in the attached evidence.",
          status: "unsupported",
        },
        {
          id: "c3",
          text: "Cost decreases meaningfully at scale.",
          evidence: "A cost trend is mentioned, but no magnitude is given.",
          status: "partial",
        },
      ],
      evidence: [
        {
          id: "e1",
          source: "Attached document — overview.pdf",
          url: "internal://evidence/overview-pdf",
          snippet:
            "The mechanism operates as a two-stage pipeline. Unit costs trend downward as throughput increases, though no figures are reported for large deployments.",
          matched: ["primary mechanism", "cost decreases"],
          missing: ["widespread adoption", "magnitude of savings"],
        },
      ],
    },
    {
      confidence: 24,
      reliability: "unsupported",
      reason:
        "No retrieved passage substantiates the central claims of this answer. The response was generated largely from parametric memory, which is where hallucinations concentrate.",
      warning:
        "No usable evidence found. This answer is unverified — do not rely on it for decisions until sources are attached.",
      hallucinationRisk: "High",
      evidenceCoverage: 12,
      claimMatch: 19,
      sourceCompleteness: 8,
      claims: [
        {
          id: "c1",
          text: "The specific figure quoted in the answer is accurate.",
          evidence: "No source containing this figure was retrieved.",
          status: "unsupported",
        },
        {
          id: "c2",
          text: "The named entity published the referenced study.",
          evidence: "Attribution could not be confirmed against any source.",
          status: "unsupported",
        },
        {
          id: "c3",
          text: "The general topic area exists as described.",
          evidence: "Background context is broadly consistent with retrieved material.",
          status: "partial",
        },
      ],
      evidence: [
        {
          id: "e1",
          source: "Retrieval index — best partial match",
          url: "internal://evidence/index-partial",
          snippet:
            "The topic area is described at a high level only. No figures, attributions, or study references matching the answer were located in the corpus.",
          matched: ["general topic area"],
          missing: ["quoted figure", "study attribution", "publication date"],
        },
      ],
    },
  ];

  const base = variants[hasEvidence ? Math.min(seed, 1) : seed];

  const answer = `Here is a grounded response to: "${prompt.trim()}"\n\nThe short version is that the mechanism behaves as described in the retrieved material, with the strongest support around its core behaviour and weaker support around scale and adoption claims. Each individual assertion below has been decomposed and checked against the evidence set, and the Trust Report shows exactly where the grounding holds and where it thins out.\n\nUse the claim table to see which statements you can quote directly, and the evidence viewer to read the underlying passages.`;

  return { answer, report: base };
}

export const seedConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "Verify Q3 compliance summary",
    updatedAt: "2h ago",
    messages: [],
  },
  { id: "conv-2", title: "Fact-check vendor security claims", updatedAt: "Yesterday", messages: [] },
  { id: "conv-3", title: "Clinical trial result grounding", updatedAt: "3 days ago", messages: [] },
];
