# Project Specification: Deal-Risk & Multi-Threading Inspection Console

**Product Name:** Deal-Risk & Multi-Threading Inspection Console  
**Domain:** B2B Enterprise Sales, Marketing & Revenue Operations (RevOps)  
**Design System:** Forensic Swiss Audit Grid (`instructions/design.md`)

---

## 1. User Inputs

- **Tier 1 (MVP 1):**
  - Search query (Account, Sales Agent, Product).
  - Filter controls: `Deal Stage`, `Sales Agent`, `Risk Severity` (`All`, `Critical`, `At Risk`, `Healthy`), plus clickable KPI quick-filters (`All`, `At Risk`, `Single-Threaded`, `Ghosted`).
  - Sort controls: `Risk Score (High to Low)` and `Deal Value (High to Low)`.
  - Interactive Touchpoint Simulator (`+ Log Test Touchpoint` inside the Deal Drawer): Persona Role, Direction (`inbound` / `outbound`), Channel (`email` / `meeting`), Contact Name/Title, and snippet.
  - Theme toggle (`LIGHT` / `DARK`).
- **Tier 2 (MVP 2):**
  - CSV / JSON file uploads (Kaggle `sales_pipeline.csv` & `engagement_logs.json` format).
  - On-demand AI MAP Recovery generation trigger.
  - Interactive MAP milestone checkboxes and inline target date edits.
- **Tier 3 (Enterprise):**
  - Authentication credentials (Email/Password, Magic Link) and RBAC role scoping (`vp_sales` vs. `sales_rep`).
  - CSV Risk Audit export of filtered pipeline.

---

## 2. Core Workflows

1. **Pipeline Ingestion & Normalization:** Ingest opportunity records and relational engagement logs mapped to the 5 Buying Committee personas (`Champion`, `Economic Buyer`, `Technical Evaluator`, `Legal/InfoSec`, `Procurement`).
2. **Deterministic Risk Scoring (`/src/utils/riskEngine.ts`):** Pure, unit-testable TypeScript engine computing a `0–100` Risk Score and explainable flags:
   - `SINGLE_THREADED_CRITICAL` (+35 pts): Stage is `Proposal`, `Negotiation`, or `Commit` AND distinct personas with inbound activity <= 1.
   - `NO_ECONOMIC_BUYER` (+25 pts): `close_value > 50000` AND `Economic Buyer` has 0 inbound engagements.
   - `PAPER_PROCESS_BLINDSPOT` (+20 pts): Stage is `Negotiation` or `Commit` AND `Legal/InfoSec` + `Procurement` have 0 engagements.
   - `GHOSTING_DETECTED` (+20 pts): Most recent 3 touchpoints are outbound OR > 12 days since last inbound reply.
   - Score capped at 100. Severity: `Critical` (>= 70), `At Risk` (40–69), `Healthy` (< 40).
3. **Forensic Stakeholder Timeline Inspection:** Clicking any deal row opens a `580px` right-hand `DealDrawer` displaying the Risk Score Header, plain-English flag explanations, a bidirectional chronological engagement timeline (solid inbound vs. hollow outbound markers), and an inline touchpoint simulator.
4. **AI-Powered MAP Recovery (Tier 2+):** Server-side LLM structured JSON generation producing an `executive_diagnosis`, reverse-engineered `mutual_action_plan`, and a tactful Champion-empowering `outreach_draft`.
5. **Executive Analytics (Tier 3):** Recharts visualizations for Pipeline Value by Risk Severity, Multi-Threading vs. Deal Size, and Risk Flag Distribution.

---

## 3. Tools & Stack

- **Package Manager:** `pnpm` only.
- **Frontend:** Vite + React + TypeScript (`strict: true`, zero `any`) + Tailwind CSS + Lucide React (`16px`/`18px`, `1.5px` stroke) + Recharts (Tier 3).
- **Testing:** Vitest for deterministic risk engine unit tests.
- **AI / LLM (Tier 2+):** Google Gemini (`@google/genai`) or OpenAI via server-side API routes and `.env.local`.
- **Persistence & Auth (Tier 3):** Supabase / PostgreSQL.

---

## 4. Expected Outputs

- Explainable `0–100` Risk Scores and severity badges (`CRITICAL`, `AT RISK`, `HEALTHY`).
- Triggered deterministic Risk Flags with plain-English diagnostic reasons.
- Buying Committee `PersonaStrip` coverage matrix (`CH`, `EB`, `TE`, `LP`) with Engaged / Missing / Critical Gap states.
- Interactive Mutual Action Plans (MAPs) and copyable multi-threading outreach drafts (Tier 2+).
- Filtered CSV Risk Audit exports (Tier 3).

---

## 5. Data Storage

- **Tier 1 (MVP 1):** Local TypeScript modules (`/src/data/mockPipeline.ts`) and React state.
- **Tier 2 (MVP 2):** Server-side API routes with in-memory dataset state and `.env.local` LLM keys.
- **Tier 3 (Enterprise):** Supabase / PostgreSQL (`opportunities`, `engagement_logs`, `recovery_plans`, `map_milestones`, `profiles`).

---

## 6. Deployment Target

- **Local Testing:** `pnpm run dev` on `localhost`.
- **Static Tier 1 Hosting:** GitHub Pages (`gh-pages` branch, only after explicit user confirmation).
- **Full-Stack Tier 2/3 Hosting:** Vercel (or equivalent server-capable host) with environment secrets.

---

## 7. Definition of "Done"

### Tier 1 (MVP 1)
- [ ] `pnpm test` passes all deterministic `riskEngine.ts` unit tests.
- [ ] `pnpm run build` succeeds with zero TypeScript errors (`strict: true`, no `any`).
- [ ] Strict adherence to `instructions/design.md` (`0px` radius, `shadow-none`, `1px` structural borders, `Inter` + `IBM Plex Mono`, exact Swiss color tokens).
- [ ] Watermelon Deals surface at the top when sorted by Risk Score.
- [ ] Logging a mock Inbound Economic Buyer + Legal touchpoint inside `DealDrawer` live-updates Risk Score, `PersonaStrip`, and Top KPI Strip without page reload.

### Tier 2 (MVP 2)
- [ ] Server-side API routes with animated Swiss-grid loading skeletons and CSV/JSON upload modal.
- [ ] Live LLM MAP Recovery endpoint returning validated structured JSON with graceful error handling.

### Tier 3 (Enterprise)
- [ ] Supabase/PostgreSQL persistence across browser refreshes.
- [ ] Auth & RBAC (`vp_sales` vs. `sales_rep`) route guards.
- [ ] Executive Analytics Recharts view, unified Dark Mode, and CSV export.

