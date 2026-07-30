# Trustworthy AI Assistant

Lovable Prompt

Build a premium SaaS-style AI web application called AI Hallucination Confidence Labeler using React, Tailwind CSS, shadcn/ui, and Lucide icons.

IMPORTANT: Do NOT create Supabase, authentication, backend APIs, or database logic. I will connect the UI to my existing Supabase project later. Use mock JSON and React state only.

Design the application like ChatGPT + Perplexity AI + Linear with a clean, modern, responsive interface, rounded-xl cards, subtle gradients, glassmorphism navbar, smooth animations, Inter font, loading skeletons, hover effects, and dark/light mode.

Layout

 Left sidebar with Logo, New Chat button, Chat History.

 Main chat window where users interact with the AI.

 Bottom prompt input with Send button and Attach Evidence button.

 AI responses displayed as chat bubbles.

Every AI response must include a beautiful AI Trust Report panel containing:

 Confidence Score (animated circular progress)

 Reliability Tag:

 🟢 Supported

 🟡 Partially Supported

 🔴 Unsupported

 Short Reason (2–3 concise sentences)

 Warning banner if evidence is missing or insufficient

 Hallucination Risk (Low/Medium/High)

 Evidence Coverage (%)

 Claim Match Score (%)

 Source Completeness (%)

Response Features

 AI Answer

 Copy Response button

 View Evidence button

 Download Report button (UI only)

 Expand/Collapse Analysis

Claim Analysis

Create a table:

Claim | Supporting Evidence | Status

Highlight:

 Green = Supported

 Yellow = Partial

 Red = Unsupported

Evidence Viewer

Expandable panel showing evidence snippets with highlighted matching and missing claims.

UI

Include loading animations, toast notifications, responsive design, premium spacing, subtle shadows, gradients, and reusable React components. Keep all data mocked and structure components so they can easily connect to Supabase and an /analyze endpoint later.

The final UI should look like a production-ready AI assistant built for a Responsible Enterprise AI hackathon, prioritizing trust, explainability, and reliability over clutter.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4ec6de70-2882-4596-bd63-8cfe22fb62e9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
