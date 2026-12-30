export interface VibePromptItem {
  id: string;
  tier: 'TIER 1 // MVP 1' | 'TIER 2 // MVP 2' | 'TIER 3 // ENTERPRISE';
  title: string;
  checkpoint: string;
  prompt: string;
}

export const VIBE_CODING_PROMPTS: VibePromptItem[] = [
  {
    id: '1.1',
    tier: 'TIER 1 // MVP 1',
    title: 'Project Scaffold, Synthetic Dataset & Deterministic Risk Engine',
    checkpoint:
      'Confirm the app compiles with zero TypeScript errors and that evaluateDealRisk is cleanly separated from UI components.',
    prompt: `Create a clean React + TypeScript + Tailwind CSS web application (using Lucide React icons) called "Deal-Risk & Multi-Threading Inspection Console".

First, create a local data and logic layer in \`/src/data/mockPipeline.ts\` and \`/src/utils/riskEngine.ts\`:

1. Define TypeScript interfaces for:
   - \`Opportunity\`: \`opportunity_id\`, \`sales_agent\`, \`account\`, \`sector\`, \`product\`, \`deal_stage\` ("Discovery" | "Proposal" | "Negotiation" | "Commit"), \`engage_date\`, \`close_date\`, \`close_value\` (number).
   - \`EngagementLog\`: \`id\`, \`opportunity_id\`, \`timestamp\`, \`channel\` ("email" | "meeting"), \`direction\` ("inbound" | "outbound"), \`contact_name\`, \`contact_title\`, \`persona_role\` ("Champion" | "Economic Buyer" | "Technical Evaluator" | "Legal/InfoSec" | "Procurement"), \`snippet\`.

2. Populate \`mockPipeline.ts\` with 12 realistic enterprise B2B opportunities ($45K to $320K) and 60+ engagement logs modeled after the Kaggle CRM Sales Opportunities dataset. Intentionally include:
   - 3 healthy multi-threaded deals (Champion + Economic Buyer + Legal engaged).
   - 4 "Watermelon Deals" in Negotiation/Commit that are single-threaded (only 1 Champion, missing Economic Buyer and Legal).
   - 3 ghosted deals (3+ consecutive outbound emails with 0 inbound replies in the last 14 days).
   - 2 early-stage Discovery deals.

3. In \`riskEngine.ts\`, write a pure deterministic function \`evaluateDealRisk(opportunity, logs)\` that calculates a \`riskScore\` (0–100) and returns an array of triggered \`riskFlags\`:
   - \`SINGLE_THREADED_CRITICAL\` (+35 pts): Stage is Proposal/Negotiation/Commit AND distinct personas with inbound activity <= 1.
   - \`NO_ECONOMIC_BUYER\` (+25 pts): \`close_value > 50000\` AND Economic Buyer has 0 inbound engagements.
   - \`PAPER_PROCESS_BLINDSPOT\` (+20 pts): Stage is Negotiation/Commit AND Legal/InfoSec + Procurement have 0 engagements.
   - \`GHOSTING_DETECTED\` (+20 pts): Most recent 3 touchpoints are outbound OR > 12 days since last inbound reply.
   Cap the score at 100 and classify severity as "Critical" (>=70), "At Risk" (40–69), or "Healthy" (<40).`,
  },
  {
    id: '1.2',
    tier: 'TIER 1 // MVP 1',
    title: 'Executive KPI Strip & Pipeline Inspection Table',
    checkpoint:
      'Test all filters, search, and sorting. Verify that "Watermelon Deals" immediately surface at the top when sorted by Risk Score.',
    prompt: `Now build the main Pipeline Inspection Dashboard in \`/src/App.tsx\` using a crisp, high-density enterprise aesthetic (similar to Linear or Clari):

1. Top Navigation Bar: Product title, a subtitle ("Enterprise RevOps Multi-Threading Audit"), and a quick "Reset Filters" button.
2. Top KPI Strip (4 summary cards computed dynamically from the mock data + risk engine):
   - Total Open Pipeline ($)
   - Pipeline at Risk ($ where riskScore >= 40, highlighted in amber/red)
   - Single-Threaded Deals (count)
   - Ghosted Deals (count)
3. Filter Bar:
   - Search input (by Account or Sales Agent)
   - Dropdown filters for \`Deal Stage\`, \`Sales Agent\`, and \`Risk Severity\` (All / Critical / At Risk / Healthy)
   - Sort toggle by \`Risk Score (High to Low)\` or \`Deal Value (High to Low)\`.
4. Pipeline Risk Table with columns:
   - Account & Product
   - Sales Agent
   - Stage & Close Date
   - Value ($)
   - Buying Committee Coverage: Render 4 compact persona pills (\`CH\` Champion, \`EB\` Economic Buyer, \`TE\` Tech, \`LP\` Legal/Proc). Engaged personas should be solid green/blue; missing personas should be dashed grey.
   - Risk Score Badge (color-coded pill + count of triggered flags).
   - Action button: "Inspect".`,
  },
  {
    id: '1.3',
    tier: 'TIER 1 // MVP 1',
    title: 'Deal Inspection Slide-Over Drawer & Interactive Stakeholder Timeline',
    checkpoint:
      'Open a Critical single-threaded deal, log a mock Inbound touchpoint from an Economic Buyer and Legal, and watch the Risk Score drop and the KPI strip update live.',
    prompt: `When a user clicks any row or the "Inspect" button in the Pipeline Risk Table, open a smooth right-hand Slide-Over Drawer (\`DealDrawer.tsx\`) with three sections:

1. Deal Header & Risk Breakdown:
   - Account name, deal value, stage, close date, and Risk Score meter.
   - List every triggered deterministic risk flag with a plain-English explanation of why it fired.
2. Stakeholder Engagement Timeline:
   - Chronological feed of all \`EngagementLog\` entries for this deal, clearly distinguishing \`Inbound\` (green badge, left-aligned or highlighted) vs. \`Outbound\` (slate badge) and showing the contact's name, title, persona pill, channel icon, and message snippet.
3. Local Interactive Simulator (MVP 1 State Test):
   - Add a quick "+ Log Test Touchpoint" inline form inside the drawer (select Persona Role, Direction, Channel, and enter a short snippet).
   - Submitting it should immediately append to local React state, re-run \`evaluateDealRisk\`, and live-update the Risk Score, Persona Pills, and Top KPI Strip without a page reload.`,
  },
  {
    id: '2.1',
    tier: 'TIER 2 // MVP 2',
    title: 'Server-Side API Routes, Async Data Fetching & Loading Skeletons',
    checkpoint:
      'Reload the page to confirm loading skeletons render smoothly before data hydrates. Test uploading a sample CSV and verify the table updates from the server response.',
    prompt: `Upgrade the application to a full-stack architecture with server-side API routes (Next.js App Router \`/app/api/...\` or Express backend):

1. Create \`GET /api/pipeline\` that serves the opportunities, engagement logs, and server-computed risk evaluations. Add a simulated 400ms network delay option so we can verify async states.
2. Create \`POST /api/pipeline/upload\` that accepts a CSV upload (formatted like Kaggle's \`sales_pipeline.csv\`) or a JSON engagement log file, parses it on the server, merges it into the active dataset, and returns the recalculated pipeline.
3. On the frontend:
   - Replace direct mock imports with asynchronous fetching (\`fetch\` or React Query).
   - Add clean animated Tailwind **Loading Skeletons** for the 4 KPI cards and the Pipeline Table rows while data is loading.
   - Add an "Import Pipeline CSV" modal in the top navigation bar with drag-and-drop file upload, validation feedback, and a downloadable sample CSV template.`,
  },
  {
    id: '2.2',
    tier: 'TIER 2 // MVP 2',
    title: 'Deep LLM Integration for MAP Recovery & Multi-Threading Outreach',
    checkpoint:
      'Trigger the endpoint via the UI or curl with a valid API key in .env.local and verify it returns strictly formatted JSON tailored to the specific deal contacts.',
    prompt: `Integrate a live LLM backend (supporting either Google Gemini \`@google/genai\` or OpenAI \`openai\` SDK) using secure server-side environment variables in \`.env.local\` (\`GEMINI_API_KEY\` or \`OPENAI_API_KEY\`—never expose keys to the client).

1. Create a server-side endpoint \`POST /api/deals/[id]/recovery-plan\` that receives the deal's metadata, its deterministic risk flags, and its last 10 engagement logs.
2. Prompt the LLM with a strict JSON schema (Structured Outputs) acting as an Enterprise MEDDPICC Sales Coach. It must return:
   - \`executive_diagnosis\`: A blunt 2-sentence summary referencing actual contact names and dates.
   - \`mutual_action_plan\`: An array of 4–5 reverse-engineered milestones leading up to \`close_date\`, each with \`id\`, \`milestone\`, \`target_date\`, \`owner\` ("AE" | "Champion" | "Economic Buyer" | "Legal/Procurement"), and \`status\` ("pending").
   - \`outreach_draft\`: An object with \`recipient_persona\`, \`subject\`, and \`body\`—a tactful email empowering the Champion to loop in the missing Economic Buyer or Legal team without going behind their back.
3. Include robust server-side error handling (missing API key fallback, rate-limit handling, and JSON parsing validation).`,
  },
  {
    id: '2.3',
    tier: 'TIER 2 // MVP 2',
    title: 'Interactive MAP Copilot UI inside the Deal Drawer',
    checkpoint:
      'Generate a recovery plan for a Watermelon Deal, check off 2 milestones, copy the email draft, and verify clean error banners appear if the API key is intentionally removed.',
    prompt: `Wire the \`POST /api/deals/[id]/recovery-plan\` endpoint into the \`DealDrawer\` component:

1. Add a prominent "Generate AI MAP Recovery Plan" button inside the Deal Drawer.
2. While generating, display a multi-step loading skeleton ("Analyzing buying committee gaps...", "Drafting Mutual Action Plan...").
3. Once returned, render:
   - **Executive Diagnosis Callout Box** (highlighted in indigo/amber).
   - **Interactive Mutual Action Plan (MAP) Checklist**: Users can check off milestones as completed, edit target dates inline, and see a live MAP completion progress bar.
   - **Multi-Threading Outreach Card**: Displays the AI-generated email subject and body with a one-click "Copy to Clipboard" button (with toast confirmation) and a "Regenerate" button.`,
  },
  {
    id: '3.1',
    tier: 'TIER 3 // ENTERPRISE',
    title: 'Supabase / PostgreSQL Persistence Layer',
    checkpoint:
      'Log a new touchpoint, generate a MAP, check off a milestone, refresh the browser completely, and verify all changes persist from Postgres.',
    prompt: `Replace all in-memory storage with a persistent PostgreSQL database using Supabase (or Prisma + Postgres) configured via \`.env.local\` (\`NEXT_PUBLIC_SUPABASE_URL\`, \`SUPABASE_SERVICE_ROLE_KEY\`).

1. Generate a SQL migration file \`/supabase/migrations/001_init.sql\` with 4 normalized tables and foreign key constraints:
   - \`opportunities\` (id, org_id, sales_agent, account, sector, product, deal_stage, engage_date, close_date, close_value, created_at)
   - \`engagement_logs\` (id, opportunity_id, timestamp, channel, direction, contact_name, contact_title, persona_role, snippet)
   - \`recovery_plans\` (id, opportunity_id, executive_diagnosis, outreach_draft_json, created_at)
   - \`map_milestones\` (id, recovery_plan_id, milestone, target_date, owner, is_completed)
2. Write a seed script \`/scripts/seed.ts\` that populates the database with our initial Kaggle-style opportunities and synthetic engagement logs.
3. Refactor \`/api/pipeline\`, \`/api/deals/[id]/recovery-plan\`, and the "+ Log Test Touchpoint" & MAP checkbox handlers to read and write directly to Postgres so all state persists across refreshes.`,
  },
  {
    id: '3.2',
    tier: 'TIER 3 // ENTERPRISE',
    title: 'Authentication, RBAC & Secure Middleware Route Guards',
    checkpoint:
      'Test signing in as a sales_rep (only sees own deals) vs. vp_sales (full pipeline visibility), and verify unauthenticated requests to /api/pipeline return 401.',
    prompt: `Implement enterprise-grade authentication and Role-Based Access Control (RBAC) using Supabase Auth (or NextAuth):

1. Create a clean \`/login\` page supporting Email/Password and Magic Link sign-in, plus a \`profiles\` table storing each user's \`role\` ("vp_sales" | "sales_rep") and \`sales_agent_name\`.
2. Add Next.js \`middleware.ts\` route guards:
   - Unauthenticated users attempting to access \`/\`, \`/analytics\`, or \`/api/*\` are redirected to \`/login\` (or receive \`401 Unauthorized\` on API routes).
3. Enforce role-based data scoping on the server:
   - \`vp_sales\` can inspect all opportunities across the entire team and filter by any rep.
   - \`sales_rep\` only sees opportunities assigned to their own \`sales_agent_name\`.
4. Add a User Profile dropdown in the top nav showing the signed-in user's name, role badge, and a "Sign Out" button.`,
  },
  {
    id: '3.3',
    tier: 'TIER 3 // ENTERPRISE',
    title: 'Executive Analytics Dashboard (Recharts) & Unified Dark Mode',
    checkpoint:
      'Toggle between Light and Dark Mode across both the Pipeline Console and Executive Analytics views; verify all Recharts tooltips, axes, and badges remain legible.',
    prompt: `Add a dedicated Executive Analytics view (\`/analytics\` or a top-level tab toggle between "Pipeline Console" and "Executive Analytics") powered by **Recharts**, plus enterprise UX polish:

1. Build 3 responsive Recharts visualizations:
   - **Pipeline Value by Risk Severity (Stacked Bar Chart):** X-axis = Deal Stage (\`Discovery\`, \`Proposal\`, \`Negotiation\`, \`Commit\`); Y-axis = Total Deal Value ($); stacked bars for \`Healthy\`, \`At Risk\`, and \`Critical\`.
   - **Multi-Threading vs. Deal Size (Scatter Plot):** X-axis = Active Personas Count (0–5); Y-axis = Deal Value ($); color-coded by Risk Severity, with custom hover tooltips showing Account Name and Sales Agent.
   - **Risk Flag Distribution (Horizontal Bar Chart):** Counts of \`SINGLE_THREADED_CRITICAL\`, \`NO_ECONOMIC_BUYER\`, \`PAPER_PROCESS_BLINDSPOT\`, and \`GHOSTING_DETECTED\` across the org.
2. Implement a **Unified Dark Mode Toggle** (Light / Dark / System) persisted in \`localStorage\`, ensuring all Tailwind surfaces, tables, slide-over drawers, and Recharts axes/tooltips adapt cleanly with high contrast.
3. Add a "Export Risk Audit (CSV)" button on the dashboard that downloads the currently filtered pipeline with its computed Risk Scores and Flags.`,
  },
];

export interface ConsultingLineItem {
  phase: string;
  deliverables: string;
  duration: string;
  costRange: string;
}

export const CONSULTING_VALUATION: ConsultingLineItem[] = [
  {
    phase: '01 // RevOps Discovery & Domain Modeling',
    deliverables:
      'MEDDPICC taxonomy mapping, persona classification rules, deterministic risk scoring spec, CRM schema audit',
    duration: '2 Weeks',
    costRange: '$18,000 – $28,000',
  },
  {
    phase: '02 // Enterprise UI/UX & Design System',
    deliverables:
      'Forensic Swiss Audit Grid tokens, high-density table UX, PersonaStrip & DealDrawer prototypes, WCAG AA audit',
    duration: '2–3 Weeks',
    costRange: '$20,000 – $35,000',
  },
  {
    phase: '03 // Core Full-Stack & Risk Engine',
    deliverables:
      'TypeScript deterministic scoring engine, unit test suite, API routes, CSV/CRM ingestion pipeline, Recharts analytics',
    duration: '4 Weeks',
    costRange: '$45,000 – $75,000',
  },
  {
    phase: '04 // AI MAP Recovery & Playbook RAG',
    deliverables:
      'Structured JSON LLM orchestration, guardrails against hallucinated scores, Champion-safe outreach templates',
    duration: '2 Weeks',
    costRange: '$20,000 – $35,000',
  },
  {
    phase: '05 // Security, RBAC, QA & Cloud Deploy',
    deliverables:
      'Supabase/Postgres RLS, SSO/RBAC middleware, CI/CD, penetration testing, observability & runbooks',
    duration: '2 Weeks',
    costRange: '$17,000 – $32,000',
  },
];

