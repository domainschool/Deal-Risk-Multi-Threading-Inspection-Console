import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CONSULTING_VALUATION,
  VIBE_CODING_PROMPTS,
} from '../data/aboutSlidesData';

type SlideId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuation'
  | 'resume'
  | 'prompts'
  | 'enhancements';

interface SlideMeta {
  id: SlideId;
  index: string;
  title: string;
  icon: typeof Compass;
}

const SLIDES: SlideMeta[] = [
  { id: 'problem', index: '01', title: 'Problem & Core Concept', icon: Compass },
  { id: 'domain', index: '02', title: 'Required Domain Knowledge', icon: Award },
  {
    id: 'architecture',
    index: '03',
    title: 'Data Flow & Architecture',
    icon: Database,
  },
  {
    id: 'stakeholders',
    index: '04',
    title: 'Stakeholders & Users',
    icon: Users,
  },
  {
    id: 'valuation',
    index: '05',
    title: 'Commercial Valuations',
    icon: DollarSign,
  },
  {
    id: 'resume',
    index: '06',
    title: 'College & Resume Strategy',
    icon: Briefcase,
  },
  {
    id: 'prompts',
    index: '07',
    title: 'AI Vibe-Coding Prompts',
    icon: Code2,
  },
  {
    id: 'enhancements',
    index: '08',
    title: 'Further Enhancements',
    icon: Sparkles,
  },
];

export function AboutPage() {
  const [activeSlideId, setActiveSlideId] = useState<SlideId>('problem');
  const [openPromptId, setOpenPromptId] = useState<string>('1.1');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeIdx = SLIDES.findIndex((s) => s.id === activeSlideId);
  const activeSlide = SLIDES[activeIdx] ?? SLIDES[0];

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-border-strong bg-surface min-h-[680px]">
      {/* Left Slides Tab Rail */}
      <aside className="lg:col-span-3 bg-rail border-b lg:border-b-0 lg:border-r border-border-strong flex flex-col justify-between">
        <div>
          <div className="px-4 py-3 border-b border-border-strong">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              EDUCATIONAL PLAYBOOK // 08 SLIDES
            </div>
            <div className="font-mono text-[11px] font-semibold text-text-primary mt-0.5">
              SELF-CONTAINED BUILD GUIDE
            </div>
          </div>

          <nav aria-label="About Playbook Slides">
            {SLIDES.map((slide) => {
              const Icon = slide.icon;
              const isActive = slide.id === activeSlideId;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlideId(slide.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b border-border-subtle transition-colors ${
                    isActive
                      ? 'bg-ink text-text-inverse'
                      : 'bg-transparent text-text-primary hover:bg-hover'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] leading-tight">
                    {slide.index}. {slide.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-border-strong font-mono text-[10px] text-text-muted uppercase tracking-[0.06em]">
          SLIDE {activeSlide.index} OF 08 // USE TABS OR NEXT/PREV
        </div>
      </aside>

      {/* Right Slide Viewport */}
      <div className="lg:col-span-9 flex flex-col justify-between bg-surface">
        <div className="p-6 lg:p-8 space-y-6">
          {/* Slide 01: Problem & Core Concept */}
          {activeSlideId === 'problem' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 01 // BUSINESS PROBLEM &amp; CORE CONCEPT
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Exposing “Watermelon Deals” Before Week 11 of the Quarter
                </h2>
              </div>

              <p className="text-[14px] text-text-secondary leading-[1.6]">
                In B2B enterprise software sales, the most expensive failure
                mode is not losing a deal early—it is a{' '}
                <strong className="text-text-primary">
                  $250,000 “Commit” deal that silently slips out of the quarter
                </strong>{' '}
                in week 11 of a 12-week forecast. Account Executives suffer from{' '}
                <strong className="text-text-primary">“Happy Ears”</strong>:
                they build rapport with one enthusiastic mid-level manager (the{' '}
                <em>Champion</em>), mark the deal green in Salesforce, and never
                engage the CFO, Legal, or InfoSec until the final week.
              </p>

              {/* Problem Flow Diagram */}
              <div className="border border-border-strong bg-rail p-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted mb-3">
                  THE FAILURE MECHANISM // WATERMELON DEAL FLOW
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
                  <div className="border border-border-strong bg-surface p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-signal mb-1">
                      STEP 01 // SINGLE-THREADED
                    </div>
                    <div className="text-[13.5px] font-bold text-text-primary">
                      1 Mid-Level Champion Only
                    </div>
                    <p className="text-[12.5px] text-text-secondary mt-1">
                      100% of emails &amp; meetings flow through one contact.
                      Deal marked “Commit” in CRM.
                    </p>
                  </div>

                  <div className="border border-signal bg-surface p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-signal mb-1">
                      STEP 02 // INVISIBLE WALL
                    </div>
                    <div className="text-[13.5px] font-bold text-text-primary">
                      CFO, Legal &amp; InfoSec Blindsided
                    </div>
                    <p className="text-[12.5px] text-text-secondary mt-1">
                      CFO freezes unvetted spend; Legal sends 14-page MSA
                      redlines; InfoSec demands 4-week SOC 2 review.
                    </p>
                  </div>

                  <div className="border border-border-strong bg-ink text-text-inverse p-4">
                    <div className="font-mono text-[10px] font-semibold uppercase text-signal mb-1">
                      STEP 03 // FORECAST MISS
                    </div>
                    <div className="text-[13.5px] font-bold">
                      Silent Ghosting &amp; Quarter Slip
                    </div>
                    <p className="text-[12.5px] opacity-80 mt-1">
                      Champion stops replying. $250K slips out of the board
                      forecast, damaging cash flow &amp; valuation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border border-border-strong divide-y md:divide-y-0 md:divide-x divide-border-strong">
                <div className="p-4">
                  <div className="font-mono text-[24px] font-extrabold text-signal tabular-nums">
                    3x–5x
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-text-primary mt-1">
                    HIGHER SLIP RATE
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1">
                    Single-threaded enterprise deals stall 3–5x more often than
                    multi-threaded deals.
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[24px] font-extrabold text-text-primary tabular-nums">
                    4–6 HRS
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-text-primary mt-1">
                    WASTED WEEKLY PER MANAGER
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1">
                    Sales Managers grill reps manually in 1:1s because CRM
                    fields are lagging and subjective.
                  </p>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[24px] font-extrabold text-[var(--healthy-accent)] tabular-nums">
                    DAY 45
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-text-primary mt-1">
                    EARLY WARNING WINDOW
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1">
                    Every warning sign exists in inbox/calendar logs weeks
                    before quarter-end.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Slide 02: Required Domain Knowledge */}
          {activeSlideId === 'domain' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 02 // REQUIRED DOMAIN KNOWLEDGE
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Enterprise Sales Physics Every Builder Must Master
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-border-strong p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase text-signal mb-1">
                    01 // MEDDPICC QUALIFICATION
                  </div>
                  <p className="text-[13px] text-text-secondary leading-[1.55]">
                    Gold-standard enterprise methodology:{' '}
                    <strong className="text-text-primary">M</strong>etrics,{' '}
                    <strong className="text-text-primary">E</strong>conomic
                    Buyer, <strong className="text-text-primary">D</strong>
                    ecision Criteria,{' '}
                    <strong className="text-text-primary">D</strong>ecision
                    Process, <strong className="text-text-primary">P</strong>
                    aper Process,{' '}
                    <strong className="text-text-primary">I</strong>dentify
                    Pain, <strong className="text-text-primary">C</strong>
                    hampion, <strong className="text-text-primary">C</strong>
                    ompetition. This console operationalizes{' '}
                    <em>Economic Buyer</em>, <em>Paper Process</em>, and{' '}
                    <em>Champion</em> signals directly from activity logs.
                  </p>
                </div>

                <div className="border border-border-strong p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase text-signal mb-1">
                    02 // MULTI-THREADING &amp; BIDIRECTIONAL MOMENTUM
                  </div>
                  <p className="text-[13px] text-text-secondary leading-[1.55]">
                    <strong className="text-text-primary">
                      Multi-threading
                    </strong>{' '}
                    means establishing active, two-way relationships across
                    multiple departments before late stages.{' '}
                    <strong className="text-text-primary">
                      Bidirectional momentum
                    </strong>{' '}
                    separates <em>outbound rep noise</em> (6 unanswered emails)
                    from real <em>inbound buyer engagement</em>.
                  </p>
                </div>
              </div>

              {/* 5-Persona Buying Committee Table */}
              <div className="border border-border-strong overflow-x-auto">
                <div className="px-4 py-2.5 bg-rail border-b border-border-strong font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary">
                  THE 5-PERSONA ENTERPRISE BUYING COMMITTEE
                </div>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-strong bg-surface font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
                      <th className="py-2.5 px-4">PERSONA</th>
                      <th className="py-2.5 px-4">TYPICAL TITLES</th>
                      <th className="py-2.5 px-4">WHAT THEY CARE ABOUT</th>
                      <th className="py-2.5 px-4">RISK IF MISSING LATE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle text-[12.5px]">
                    <tr>
                      <td className="py-2.5 px-4 font-mono font-semibold text-text-primary">
                        CH // Champion
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Manager / Director
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Solving daily workflow pain; internal credibility
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        No internal advocate to push paperwork
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono font-semibold text-signal">
                        EB // Economic Buyer
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        VP / SVP / CFO / COO
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        ROI, budget trade-offs, strategic alignment
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-signal">
                        FATAL: Budget rejected at the 11th hour
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono font-semibold text-text-primary">
                        TE // Tech Evaluator
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Architect / IT Lead
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Integrations, latency, implementation lift
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Technical veto or delayed POC sign-off
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono font-semibold text-signal">
                        LP // Legal &amp; InfoSec
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        General Counsel / CISO
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        MSA liability caps, SOC 2, data residency
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-signal">
                        SEVERE SLIP: Redlines add 3–6 weeks
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-mono font-semibold text-text-primary">
                        LP // Procurement
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        VP Strategic Sourcing
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        Payment terms, vendor onboarding, discounts
                      </td>
                      <td className="py-2.5 px-4 text-text-secondary">
                        PO issuance blocked past quarter close
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border border-border-strong bg-rail p-4 text-[13px] text-text-secondary">
                <strong className="font-mono text-[11px] uppercase text-text-primary mr-2">
                  MUTUAL ACTION PLAN (MAP):
                </strong>
                A shared, reverse-engineered timeline working backward from the
                customer’s target Go-Live date to contract signature, assigning
                explicit milestones and owners to both seller and buyer.
              </div>
            </>
          )}

          {/* Slide 03: Data Flow & Architecture */}
          {activeSlideId === 'architecture' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 03 // DATA PIPELINE &amp; HYBRID ARCHITECTURE
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Hybrid Deterministic + AI Pattern (Zero Hallucinated Scores)
                </h2>
              </div>

              <p className="text-[13.5px] text-text-secondary leading-[1.6]">
                A classic AI-prototype mistake is asking an LLM to “rate this
                deal’s risk from 1 to 100.” LLMs are inconsistent at calibrated
                arithmetic. When a VP of Sales sees{' '}
                <span className="font-mono font-semibold text-signal">
                  80 / CRITICAL
                </span>
                , they demand an exact audit trail. This app strictly separates{' '}
                <strong className="text-text-primary">
                  deterministic scoring (pure TypeScript)
                </strong>{' '}
                from{' '}
                <strong className="text-text-primary">
                  qualitative synthesis (LLM structured JSON)
                </strong>
                .
              </p>

              {/* Architecture Flow */}
              <div className="grid grid-cols-1 md:grid-cols-3 border border-border-strong divide-y md:divide-y-0 md:divide-x divide-border-strong">
                <div className="p-4 bg-rail">
                  <div className="font-mono text-[10px] font-semibold uppercase text-text-muted mb-1">
                    LAYER 01 // INGESTION
                  </div>
                  <div className="text-[14px] font-bold text-text-primary">
                    CRM + Activity Join
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1.5 leading-[1.5]">
                    Joins Kaggle-schema <code>opportunities</code> with
                    relational <code>engagement_logs</code> keyed by{' '}
                    <code>opportunity_id</code> and classified into 5 personas.
                  </p>
                </div>

                <div className="p-4 bg-surface">
                  <div className="font-mono text-[10px] font-semibold uppercase text-signal mb-1">
                    LAYER 02 // DETERMINISTIC ENGINE
                  </div>
                  <div className="text-[14px] font-bold text-text-primary">
                    Pure Math (`riskEngine.ts`)
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1.5 leading-[1.5]">
                    Unit-tested TypeScript rules compute 0–100 score, severity
                    tier, PersonaStrip states, and explainable risk flags.
                  </p>
                </div>

                <div className="p-4 bg-rail">
                  <div className="font-mono text-[10px] font-semibold uppercase text-text-muted mb-1">
                    LAYER 03 // AI COPILOT (TIER 2)
                  </div>
                  <div className="text-[14px] font-bold text-text-primary">
                    Structured JSON MAP Recovery
                  </div>
                  <p className="text-[12.5px] text-text-secondary mt-1.5 leading-[1.5]">
                    Feeds deterministic flags + last 10 snippets to Gemini/OpenAI
                    to generate Executive Diagnosis, MAP milestones, and
                    Champion-safe outreach.
                  </p>
                </div>
              </div>

              {/* Exact Deterministic Rules */}
              <div className="border border-border-strong p-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary mb-3">
                  DETERMINISTIC SCORING RULES (CAPPED AT 100)
                </div>
                <div className="space-y-2 font-mono text-[12px]">
                  <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                    <span className="text-signal font-semibold">
                      SINGLE_THREADED_CRITICAL
                    </span>
                    <span className="text-text-secondary">
                      Proposal/Negotiation/Commit &amp; inbound personas &lt;= 1
                    </span>
                    <span className="px-1.5 py-0.5 bg-signal text-white font-semibold">
                      +35 PTS
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                    <span className="text-signal font-semibold">
                      NO_ECONOMIC_BUYER
                    </span>
                    <span className="text-text-secondary">
                      Deal value &gt; $50K &amp; 0 inbound EB touchpoints
                    </span>
                    <span className="px-1.5 py-0.5 bg-signal text-white font-semibold">
                      +25 PTS
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                    <span className="text-signal font-semibold">
                      PAPER_PROCESS_BLINDSPOT
                    </span>
                    <span className="text-text-secondary">
                      Negotiation/Commit &amp; 0 Legal/InfoSec/Procurement logs
                    </span>
                    <span className="px-1.5 py-0.5 bg-signal text-white font-semibold">
                      +20 PTS
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-signal font-semibold">
                      GHOSTING_DETECTED
                    </span>
                    <span className="text-text-secondary">
                      &gt;= 3 consecutive outbound OR &gt; 12 days since inbound
                    </span>
                    <span className="px-1.5 py-0.5 bg-signal text-white font-semibold">
                      +20 PTS
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Slide 04: Stakeholders & Users */}
          {activeSlideId === 'stakeholders' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 04 // STAKEHOLDERS &amp; END USERS
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Who Uses the Console &amp; How It Fits Their Weekly Cadence
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    role: 'VP of Sales / Chief Revenue Officer (CRO)',
                    cadence: 'MONDAY FORECAST CALL',
                    usage:
                      'Scans the 4-column Ruled KPI Strip to see exact Pipeline at Risk ($) before committing a number to the Board. Clicks "Single-Threaded Deals" to audit every $150K+ Commit opportunity in under 2 minutes.',
                  },
                  {
                    role: 'Frontline Sales Manager (RVP / Director)',
                    cadence: 'WEEKLY 1:1 DEAL REVIEWS',
                    usage:
                      'Replaces 4–6 hours of manual CRM interrogation with the DealDrawer. Opens a Watermelon Deal, reviews the bidirectional timeline with the rep, and coaches them on looping in the CFO via the MAP Recovery Plan.',
                  },
                  {
                    role: 'Enterprise Account Executive (AE)',
                    cadence: 'DAILY DEAL EXECUTION',
                    usage:
                      'Monitors their own RBAC-scoped pipeline for silent ghosting and paper-process blindspots. Uses the Champion-empowering outreach draft to introduce Legal/Procurement 21+ days before close.',
                  },
                  {
                    role: 'Revenue Operations (RevOps) Lead',
                    cadence: 'MONTHLY PIPELINE HYGIENE',
                    usage:
                      'Exports filtered CSV Risk Audits, calibrates risk thresholds against historical Closed-Lost post-mortems, and tracks org-wide multi-threading maturity in Executive Analytics.',
                  },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="border border-border-strong p-4 bg-surface flex flex-col justify-between"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                        {item.cadence}
                      </div>
                      <h3 className="text-[15px] font-bold text-text-primary mb-2">
                        {item.role}
                      </h3>
                      <p className="text-[13px] text-text-secondary leading-[1.55]">
                        {item.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Slide 05: Commercial Valuations */}
          {activeSlideId === 'valuation' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 05 // COMMERCIAL CONSULTING VALUATION
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  What an External Consulting Firm Would Charge to Build This
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 border border-border-strong divide-y sm:divide-y-0 sm:divide-x divide-border-strong bg-rail">
                <div className="p-4">
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    AGENCY ESTIMATE (TOTAL)
                  </div>
                  <div className="font-mono text-[26px] font-extrabold text-signal tabular-nums mt-1">
                    $120K – $205K
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    TYPICAL TIMELINE
                  </div>
                  <div className="font-mono text-[26px] font-extrabold text-text-primary tabular-nums mt-1">
                    12 – 14 WKS
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-mono text-[10px] uppercase text-text-muted">
                    SAAS MARKET BENCHMARK
                  </div>
                  <div className="font-mono text-[26px] font-extrabold text-text-primary tabular-nums mt-1">
                    $40K–$80K/YR
                  </div>
                </div>
              </div>

              <div className="border border-border-strong overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-rail border-b border-border-strong font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
                      <th className="py-2.5 px-4">DELIVERY PHASE</th>
                      <th className="py-2.5 px-4">CORE DELIVERABLES</th>
                      <th className="py-2.5 px-4">DURATION</th>
                      <th className="py-2.5 px-4 text-right">EST. COST</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle text-[12.5px]">
                    {CONSULTING_VALUATION.map((row) => (
                      <tr key={row.phase}>
                        <td className="py-2.5 px-4 font-mono font-semibold text-text-primary whitespace-nowrap">
                          {row.phase}
                        </td>
                        <td className="py-2.5 px-4 text-text-secondary">
                          {row.deliverables}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-text-muted whitespace-nowrap">
                          {row.duration}
                        </td>
                        <td className="py-2.5 px-4 font-mono font-semibold text-text-primary text-right whitespace-nowrap tabular-nums">
                          {row.costRange}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[12.5px] text-text-secondary">
                Comparable enterprise Revenue Intelligence platforms (Clari,
                Gong Forecast, BoostUp) charge $50K–$120K+ ACV for mid-market
                and enterprise sales orgs. Building this architecture teaches
                you the exact mechanics behind high-ACV B2B SaaS.
              </p>
            </>
          )}

          {/* Slide 06: College & Resume Strategy */}
          {activeSlideId === 'resume' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 06 // COLLEGE APPLICATION &amp; RESUME STRATEGY
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  How This Project Differentiates You From Generic Portfolios
                </h2>
              </div>

              <p className="text-[13.5px] text-text-secondary leading-[1.6]">
                95% of student portfolios feature generic to-do apps, weather
                widgets, or uncalibrated ChatGPT wrappers. Admissions officers
                and hiring managers immediately notice when a builder
                understands{' '}
                <strong className="text-text-primary">
                  real business physics (B2B enterprise revenue risk)
                </strong>{' '}
                and makes disciplined architectural choices (deterministic math
                vs. generative AI).
              </p>

              <div className="border border-border-strong bg-rail p-4 space-y-3">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary">
                  READY-TO-USE RESUME BULLET POINTS
                </div>
                <ul className="space-y-2 text-[13px] text-text-secondary list-disc pl-5">
                  <li>
                    Architected a{' '}
                    <strong className="text-text-primary">
                      Deal-Risk &amp; Multi-Threading Inspection Console
                    </strong>{' '}
                    (React, TypeScript, Tailwind, Vitest) using a hybrid
                    deterministic + LLM architecture to audit B2B enterprise
                    pipelines across 5 MEDDPICC Buying Committee personas.
                  </li>
                  <li>
                    Engineered a pure, unit-tested deterministic risk scoring
                    module (<code>riskEngine.ts</code>) to eliminate LLM scoring
                    hallucinations, flagging single-threaded late-stage
                    “Watermelon Deals,” Economic Buyer gaps, and silent ghosting
                    with 100% explainable audit trails.
                  </li>
                  <li>
                    Designed a high-density Forensic Swiss Audit Grid UI with
                    live stakeholder touchpoint simulation, interactive KPI
                    triage filters, and structured-JSON Mutual Action Plan (MAP)
                    recovery workflows.
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-border-strong p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase text-signal mb-1">
                    COLLEGE ESSAY / SUPPLEMENTAL ANGLE
                  </div>
                  <p className="text-[13px] text-text-secondary leading-[1.55]">
                    Frame it around <em>interdisciplinary problem-solving</em>:
                    combining organizational psychology (how 6–10 enterprise
                    buyers make decisions under risk) with software engineering
                    and data modeling.
                  </p>
                </div>
                <div className="border border-border-strong p-4">
                  <div className="font-mono text-[11px] font-semibold uppercase text-signal mb-1">
                    TECHNICAL INTERVIEW TALKING POINT
                  </div>
                  <p className="text-[13px] text-text-secondary leading-[1.55]">
                    Explain <em>why</em> you decoupled deterministic scoring
                    from LLM generation—and how you prevented the AI from
                    drafting emails that go behind a Champion’s back.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Slide 07: AI Vibe-Coding Prompts */}
          {activeSlideId === 'prompts' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 07 // AI VIBE-CODING PROMPT RUNWAY
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Sequential Prompts Used to Build This App (Tiers 1–3)
                </h2>
                <p className="text-[13px] text-text-secondary mt-1">
                  Click any prompt block to expand and copy the exact
                  instructions from <code>instructions/prompts.md</code>.
                </p>
              </div>

              <div className="space-y-2.5">
                {VIBE_CODING_PROMPTS.map((item) => {
                  const isOpen = openPromptId === item.id;
                  const isCopied = copiedId === item.id;

                  return (
                    <div
                      key={item.id}
                      className="border border-border-strong bg-surface"
                    >
                      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-rail">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenPromptId(isOpen ? '' : item.id)
                          }
                          className="flex-1 flex items-center gap-3 text-left min-w-0"
                        >
                          <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 bg-ink text-text-inverse shrink-0">
                            {item.id}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-signal shrink-0 hidden sm:inline">
                            {item.tier}
                          </span>
                          <span className="text-[13px] font-bold text-text-primary truncate">
                            Prompt {item.id}: {item.title}
                          </span>
                        </button>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyPrompt(item.id, item.prompt)
                            }
                            aria-label={`Copy Prompt ${item.id}`}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                              isCopied
                                ? 'bg-signal text-white border-signal'
                                : 'bg-surface text-text-primary border-border-strong hover:bg-ink hover:text-text-inverse'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check
                                  className="w-3.5 h-3.5"
                                  strokeWidth={1.5}
                                />
                                COPIED
                              </>
                            ) : (
                              <>
                                <Copy
                                  className="w-3.5 h-3.5"
                                  strokeWidth={1.5}
                                />
                                COPY
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenPromptId(isOpen ? '' : item.id)
                            }
                            aria-label={`Toggle Prompt ${item.id}`}
                            className="p-1 border border-border-strong bg-surface text-text-primary hover:bg-hover"
                          >
                            {isOpen ? (
                              <ChevronUp
                                className="w-4 h-4"
                                strokeWidth={1.5}
                              />
                            ) : (
                              <ChevronDown
                                className="w-4 h-4"
                                strokeWidth={1.5}
                              />
                            )}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t border-border-strong">
                          <pre className="p-4 bg-[#111111] text-[#F5F5F5] font-mono text-[11.5px] leading-[1.6] overflow-x-auto whitespace-pre-wrap">
                            {item.prompt}
                          </pre>
                          <div className="px-4 py-2.5 bg-surface border-t border-border-subtle font-mono text-[11px] text-text-secondary">
                            <span className="font-semibold text-text-primary">
                              VERIFICATION CHECKPOINT:{' '}
                            </span>
                            {item.checkpoint}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Slide 08: Further Enhancements */}
          {activeSlideId === 'enhancements' && (
            <>
              <div className="border-b border-border-strong pb-4">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                  SLIDE 08 // FURTHER ENHANCEMENTS &amp; PRODUCTION ROADMAP
                </div>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-text-primary">
                  Taking This Prototype to Production Enterprise Scale
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    tag: 'CRM SYNC',
                    title: 'Live Salesforce & HubSpot OAuth Integration',
                    desc: 'Replace CSV uploads with scheduled REST/Bulk API syncs and write Risk Scores + Flag badges back to custom CRM opportunity fields.',
                  },
                  {
                    tag: 'ACTIVITY GRAPH',
                    title: 'Gmail & Microsoft Graph Calendar Ingestion',
                    desc: 'Automatically ingest email headers and meeting attendee lists via OAuth 2.0 service accounts to compute real-time bidirectional response latency.',
                  },
                  {
                    tag: 'CONVERSATION AI',
                    title: 'Gong / Chorus Call Transcript RAG',
                    desc: 'Feed speaker-diarized call transcripts into the MAP Recovery Agent so it quotes exact buyer objections and competitor mentions.',
                  },
                  {
                    tag: 'ENRICHMENT',
                    title: 'Apollo.io / Clay Org-Chart Persona Mapping',
                    desc: 'Automatically classify unknown email attendees into Economic Buyer, Technical Evaluator, Legal/InfoSec, or Procurement.',
                  },
                  {
                    tag: 'ALERTING',
                    title: 'Proactive Slack & Teams Risk Digests',
                    desc: 'Send automated Monday morning Slack alerts to reps and managers whenever a Commit deal crosses Risk Score >= 70.',
                  },
                  {
                    tag: 'PREDICTIVE ML',
                    title: 'Historical Slip-Probability Calibration',
                    desc: 'Train a logistic regression model on 12 months of Closed-Won vs. Slipped deals to dynamically weight each risk flag by segment.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-border-strong p-4 bg-surface"
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
                      {item.tag}
                    </div>
                    <h3 className="text-[14px] font-bold text-text-primary mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[12.5px] text-text-secondary leading-[1.5]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Bottom Prev / Next Slide Navigation */}
        <div className="px-6 py-4 bg-rail border-t border-border-strong flex items-center justify-between">
          <button
            type="button"
            disabled={activeIdx === 0}
            onClick={() => setActiveSlideId(SLIDES[activeIdx - 1].id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              activeIdx === 0
                ? 'border-border-subtle text-text-muted cursor-not-allowed'
                : 'border-border-strong bg-surface text-text-primary hover:bg-ink hover:text-text-inverse'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            PREV SLIDE
          </button>

          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
            {activeSlide.index} / 08 — {activeSlide.title}
          </div>

          <button
            type="button"
            disabled={activeIdx === SLIDES.length - 1}
            onClick={() => setActiveSlideId(SLIDES[activeIdx + 1].id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 border font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
              activeIdx === SLIDES.length - 1
                ? 'border-border-subtle text-text-muted cursor-not-allowed'
                : 'border-border-strong bg-ink text-text-inverse hover:bg-signal hover:border-signal'
            }`}
          >
            NEXT SLIDE
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

