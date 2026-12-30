Design System Specification: Forensic Swiss Audit Grid

Product: Deal-Risk & Multi-Threading Inspection Console

Design Philosophy: Clinical, objective, Bloomberg-meets-Swiss-International-Style revenue intelligence.

1. Design Concept & Philosophy

Core Metaphor: "The Forensic Audit Ledger"

Enterprise sales pipelines fail because reps and CRMs soften reality with optimistic labels and rounded pastel charts. This interface rejects soft SaaS aesthetics in favor of an objective, gallery-grade forensic ledger inspired by Swiss International Typographic Style (Josef Müller-Brockmann), Bloomberg Terminal editorial clarity, and Teenage Engineering hardware documentation. Every pixel is engineered to expose "Watermelon Deals" (green on the outside, red on the inside) with zero visual noise.

3 Foundational UX Principles

Signal Over Decoration: Color is earned, never decorative. The interface lives in stark monochrome (#FFFFFF / #111111) so that when Swiss Signal Red (#E63946) appears on a single-threaded or ghosted deal, the eye locks onto the revenue risk in under 200 milliseconds.

Exposed Mathematical Grid: Every metric, table row, and drawer panel sits on a rigid 0px-radius grid separated by crisp 1px structural hairlines. Zero drop shadows, zero glassmorphism, zero rounded pills.

Tabular & Typographic Authority: Numbers are the primary interface. All currency values, risk scores, and timestamps use strict tabular-nums monospace or extra-bold tight-tracked display typography so VPs of Sales can scan $10M+ in pipeline without cognitive friction.

2. Color System & Semantic Tokens

Designed with strict Light Mode (Default Editorial) and Dark Mode (Tier 3 Terminal) parity.

Surface & Backgrounds

Token

Light Mode (Hex / HSL)

Dark Mode (Hex / HSL)

Usage Role

--bg-canvas

#FFFFFF (0 0% 100%)

#0A0A0B (240 5% 4%)

Primary workspace background

--bg-rail

#F5F5F5 (0 0% 96%)

#111113 (240 5% 7%)

Left navigation rail & filter strip

--bg-surface

#FFFFFF (0 0% 100%)

#161618 (240 4% 9%)

KPI blocks, table rows, slide-over drawer

--bg-hover

#EFEFEF (0 0% 94%)

#1F1F23 (240 6% 13%)

Interactive row/card hover fill

--bg-overlay

rgba(17, 17, 17, 0.72)

rgba(0, 0, 0, 0.82)

Modal & Deal Drawer backdrop

Brand Primary & Structural Borders

Token

Light Mode

Dark Mode

Usage Role

--brand-signal

#E63946 (355 78% 56%)

#FF4D5A (356 100% 65%)

Primary CTA ("Generate MAP Recovery Plan") & Critical Risk focal accent

--brand-ink

#111111 (0 0% 7%)

#F5F5F5 (0 0% 96%)

Active nav inversion, structural borders, primary buttons

--border-strong

#111111 (0 0% 7%)

#3F3F46 (240 5% 26%)

Outer card frames, KPI blocks, active inputs (1px solid)

--border-subtle

#D4D4D4 (0 0% 83%)

#27272A (240 4% 16%)

Table row dividers, timeline hairlines (1px solid)

Semantic Signals (Tailored for Deal-Risk & Threading)

Avoid generic soft-pastel alerts. Use crisp 1px borders or high-contrast ink blocks.

Signal

Light Mode Spec

Dark Mode Spec

Domain Usage

Critical Risk (>= 70)

#E63946 fill / #FFFFFF ink

#FF4D5A fill / #0A0A0B ink

Single-threaded late-stage deals, active ghosting

At Risk (40–69)

#FEF3C7 fill / #92400E ink / 1px solid #D97706

#291D0A fill / #FBBF24 ink / 1px solid #B45309

Missing Economic Buyer or Paper Process blindspot

Healthy / Engaged (< 40)

#111111 fill / #FFFFFF ink (or #15803D text rule)

#14532D fill / #86EFAC ink / 1px solid #22C55E

Multi-threaded deals, Inbound buyer replies

Blindspot / Missing

#FFFFFF fill / #737373 ink / 1px dashed #A3A3A3

#111113 fill / #71717A ink / 1px dashed #3F3F46

Unengaged Buying Committee persona (EB, LP)

Text Hierarchy

Token

Light Mode

Dark Mode

Usage

--text-primary

#111111

#F5F5F5

Headlines, Account names, KPI figures

--text-secondary

#404040

#A1A1AA

Table body, email snippets, sales agent names

--text-muted

#737373

#71717A

Monospace timestamps, column headers, metadata

--text-inverse

#FFFFFF

#0A0A0B

Text on inverted #111111 or #E63946 blocks

Contrast & Accessibility Rationale

#111111 on #FFFFFF yields an 18.8:1 contrast ratio (WCAG AAA).

#FFFFFF on #E63946 yields 4.6:1 (WCAG AA for bold UI controls and badges).

Every color-coded risk state is paired with an explicit monospace text label or numeric score (e.g., 85 / CRITICAL, EB: MISSING) to guarantee 100% accessibility for color-blind users.

3. Typography & Scale

Font Families

Primary & Display Sans: 'Inter', 'Helvetica Neue', system-ui, sans-serif (Load weights 400, 500, 700, 800).

Data, Indices & Code: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace (Load weights 400, 500, 600).

Type Scale Hierarchy

Role

Size

Weight

Tracking

Line-Height

Font & Transform

Display (KPI Figures)

40px / 2.5rem

800

-0.04em

1.0

Inter, tabular-nums

H1 (Page Title)

28px / 1.75rem

800

-0.035em

1.1

Inter

H2 (Drawer / Section)

18px / 1.125rem

700

-0.02em

1.2

Inter

H3 (Card / Table Group)

14px / 0.875rem

700

-0.01em

1.3

Inter

Body (Snippets / Copy)

13.5px / 0.84rem

400

0em

1.55

Inter

Data Cell (Currency/Date)

13px / 0.8125rem

500

-0.01em

1.4

IBM Plex Mono, tabular-nums

Caption / Index Label

11px / 0.6875rem

600

+0.08em

1.2

IBM Plex Mono, UPPERCASE

4. Spatial System & Elevation

Grid & Base Unit: Strict 8px base unit (4px micro-steps for tight badge/table alignment).

Component Spacing & Padding:

KPI Cards & Drawer Sections: 20px internal padding.

Table Cells: 12px vertical × 16px horizontal padding (high-density enterprise scanability).

Grid Gutters: 0px collapsed borders (border-collapse / shared 1px rules) for the KPI strip and table; 16px gutters for analytics charts.

Elevation & Depth:

Border Radius: Strictly 0px (rounded-none) across all buttons, cards, inputs, badges, drawers, and chart bars.

Shadows: Strictly none (shadow-none). Depth is communicated exclusively through 1px solid borders, background inversion (#111111), and backdrop overlays.

Iconography: Lucide React icons at 16px or 18px, crisp 1.5px stroke weight, monochrome ink (never multi-colored illustrations).

5. Signature UI Components (Tailored to Deal-Risk)

1. Buying Committee Coverage Matrix (PersonaStrip)

Replaces generic tag lists with an instant visual audit of multi-threading depth.

Anatomical Layout: A compact horizontal grid of 4 contiguous 0px-radius cells (28px × 24px each) with 1px borders representing CH (Champion), EB (Economic Buyer), TE (Technical Evaluator), and LP (Legal/Procurement).

State Behavior:

Engaged (Inbound): Solid #111111 fill with #FFFFFF monospace text (IBM Plex Mono, 11px, 600).

Missing / Blindspot: #FFFFFF fill with 1px dashed #A3A3A3 border and #737373 text.

Critical Gap (e.g., Missing EB in Negotiation): 1px solid #E63946 border with #E63946 text.

Hover: Sharp 0px-radius black tooltip revealing contact name, title, and days since last inbound reply.

UX Impact: Lets a VP of Sales spot a single-threaded $200K deal in a 50-row table in less than a second without clicking into the deal.

2. Ruled Risk Index Card (KpiBlock)

Anatomical Layout: Flat rectangle bounded by 1px solid #111111 (collapsed into a 4-column horizontal bar). Top row holds a 11px uppercase IBM Plex Mono index label (e.g., 02 // PIPELINE AT RISK); bottom row holds an oversized 40px 800-weight tabular-nums figure and a right-aligned delta/count tag.

State Behavior:

Default: Pure #FFFFFF fill (or #E63946 left-accent bar 4px wide for the "Pipeline at Risk" block).

Hover: #F5F5F5 fill, cursor pointer (acts as a quick-filter trigger).

Active (Filter Applied): Instant ink inversion (#111111 fill, #FFFFFF text).

UX Impact: Turns static vanity KPIs into interactive, one-click pipeline triage filters.

3. Forensic Deal Inspection Drawer (DealDrawer)

Anatomical Layout: A 580px-wide right-hand slide-over panel with a 1px solid #111111 left edge (zero shadow). Divided by 1px horizontal rules into 3 stacked zones:

Risk Score Header: Split 70/30—Account/Value on the left, oversized Risk Score (85/100) + triggered monospace Flag Badges on the right.

Bidirectional Engagement Timeline: Chronological vertical rail with 1px spine. Inbound buyer touchpoints feature a solid #111111 (or #15803D) left marker; Outbound rep follow-ups feature a hollow 1px outline marker—making consecutive unanswered rep emails ("ghosting") visually unmistakable.

MAP Recovery Copilot Block: Anchored by a full-width Signal Red Action Block (#E63946 fill, #FFFFFF bold text, hover inverts to #111111). Clicking it reveals the Executive Diagnosis callout, an interactive checkbox Mutual Action Plan table, and a monospace copyable outreach draft.

UX Impact: Collapses a 30-minute forensic 1:1 pipeline review into a single scannable drawer with an immediate recovery action.

6. Layout Architecture & Screen Flow Blueprint

Main Shell Structure

Asymmetric Swiss Grid:

Left Index Rail (220px fixed on desktop, collapsible on tablet): #F5F5F5 background separated by a 1px solid #111111 right rule. Contains the bold product wordmark (DEAL-RISK // CONSOLE), sharp inverted navigation links (01 PIPELINE AUDIT, 02 EXECUTIVE ANALYTICS, 03 IMPORT CSV), and bottom-pinned Theme Toggle (LIGHT / DARK) + User Role badge.

Primary Workspace (1fr fluid): Pure #FFFFFF canvas with 24px outer padding.

Key Screen Walkthrough (Primary Pipeline Audit View)

Header Band: Left-aligned H1 (Pipeline Multi-Threading Audit) with a 11px monospace subtitle (Q4 ENTERPRISE // DETERMINISTIC RISK ENGINE). Right-aligned utility buttons (Import CSV, Export Audit) styled as 1px solid #111111 flat buttons.

4-Column Ruled KPI Strip: Directly below the header—Total Open Pipeline, Pipeline at Risk ($), Single-Threaded Deals, and Ghosted Deals—sharing collapsed 1px solid #111111 borders.

Inline Triage Filter Bar: Sharp 0px-radius search input, stage/rep/severity dropdowns, and a Sort: Risk Score ↓ toggle sitting on a #F5F5F5 strip.

Pipeline Risk Table: Full-width flat table with 11px uppercase monospace column headers, 1px solid #D4D4D4 row dividers, PersonaStrip coverage matrices, and right-aligned INSPECT → triggers. Clicking any row opens the DealDrawer over the right edge.

7. Design Rule (CRITICAL FOR AI BUILDER)

STRICT DESIGN SYSTEM RULE: Do NOT use default Shadcn styles, generic Tailwind rounded gray cards (rounded-lg, shadow-sm, bg-gray-50), soft pastel badges, or standard browser defaults. Strictly adhere to the 0px border-radius (rounded-none), shadow-none, 1px structural hairline borders, Inter + IBM Plex Mono typography, and the exact color tokens defined in this file across every single screen, modal, drawer, and Recharts visualization.