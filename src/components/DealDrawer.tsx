import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Mail,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  EngagementChannel,
  EngagementDirection,
  EngagementLog,
  EvaluatedOpportunity,
  PersonaRole,
} from '../types/pipeline';
import {
  formatCurrency,
  formatShortDate,
  formatTimestamp,
} from '../utils/riskEngine';
import { PersonaStrip } from './PersonaStrip';

interface DealDrawerProps {
  deal: EvaluatedOpportunity | null;
  onClose: () => void;
  onAddTouchpoint: (log: Omit<EngagementLog, 'id'>) => void;
}

const PERSONA_OPTIONS: PersonaRole[] = [
  'Champion',
  'Economic Buyer',
  'Technical Evaluator',
  'Legal/InfoSec',
  'Procurement',
];

const DEFAULT_CONTACT_BY_PERSONA: Record<
  PersonaRole,
  { name: string; title: string }
> = {
  Champion: { name: 'Alex Morgan', title: 'Director of Operations' },
  'Economic Buyer': { name: 'Catherine Wu', title: 'Chief Financial Officer' },
  'Technical Evaluator': {
    name: 'David Chen',
    title: 'Principal Solutions Architect',
  },
  'Legal/InfoSec': {
    name: 'Sarah Jenkins',
    title: 'Associate General Counsel',
  },
  Procurement: {
    name: 'Michael Brooks',
    title: 'VP of Strategic Sourcing',
  },
};

export function DealDrawer({
  deal,
  onClose,
  onAddTouchpoint,
}: DealDrawerProps) {
  const [personaRole, setPersonaRole] =
    useState<PersonaRole>('Economic Buyer');
  const [direction, setDirection] = useState<EngagementDirection>('inbound');
  const [channel, setChannel] = useState<EngagementChannel>('email');
  const [contactName, setContactName] = useState<string>(
    DEFAULT_CONTACT_BY_PERSONA['Economic Buyer'].name
  );
  const [contactTitle, setContactTitle] = useState<string>(
    DEFAULT_CONTACT_BY_PERSONA['Economic Buyer'].title
  );
  const [snippet, setSnippet] = useState<string>('');
  const [showTier2Notice, setShowTier2Notice] = useState<boolean>(false);

  if (!deal) return null;

  const { opportunity, logs, evaluation } = deal;
  const sortedLogs = [...logs].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const handlePersonaChange = (nextPersona: PersonaRole) => {
    setPersonaRole(nextPersona);
    setContactName(DEFAULT_CONTACT_BY_PERSONA[nextPersona].name);
    setContactTitle(DEFAULT_CONTACT_BY_PERSONA[nextPersona].title);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedSnippet =
      snippet.trim() ||
      (direction === 'inbound'
        ? `Confirmed alignment from ${personaRole} on Q4 timeline and next steps.`
        : `Sent follow-up summary and requested next-step confirmation.`);

    onAddTouchpoint({
      opportunity_id: opportunity.opportunity_id,
      timestamp: '2026-12-29T17:45:00Z',
      channel,
      direction,
      contact_name:
        contactName.trim() || DEFAULT_CONTACT_BY_PERSONA[personaRole].name,
      contact_title:
        contactTitle.trim() || DEFAULT_CONTACT_BY_PERSONA[personaRole].title,
      persona_role: personaRole,
      snippet: trimmedSnippet,
    });
    setSnippet('');
  };

  const scoreColorClass =
    evaluation.severity === 'Critical'
      ? 'text-signal'
      : evaluation.severity === 'At Risk'
        ? 'text-[var(--risk-at-ink)]'
        : 'text-[var(--healthy-accent)]';

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-[var(--bg-overlay)]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${opportunity.account}`}
    >
      <div
        className="w-full max-w-[580px] h-full bg-surface border-l border-border-strong flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-5 py-3.5 bg-rail border-b border-border-strong flex items-center justify-between">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
            FORENSIC DEAL INSPECTION // {opportunity.opportunity_id}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspection drawer"
            className="p-1 border border-border-strong bg-surface text-text-primary hover:bg-ink hover:text-text-inverse transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto divide-y divide-border-strong">
          {/* ZONE 1: Risk Score Header & Deterministic Breakdown */}
          <section className="p-5">
            <div className="grid grid-cols-12 gap-4 items-start">
              {/* Left 70% */}
              <div className="col-span-8">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                  {opportunity.sector} // {opportunity.product}
                </div>
                <h2 className="text-[20px] font-extrabold tracking-[-0.025em] text-text-primary mt-1 leading-tight">
                  {opportunity.account}
                </h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 font-mono text-[12px] text-text-secondary tabular-nums">
                  <span className="font-semibold text-text-primary">
                    {formatCurrency(opportunity.close_value)}
                  </span>
                  <span>STAGE: {opportunity.deal_stage.toUpperCase()}</span>
                  <span>CLOSE: {formatShortDate(opportunity.close_date)}</span>
                </div>
                <div className="mt-3">
                  <PersonaStrip coverage={evaluation.personaCoverage} />
                </div>
              </div>

              {/* Right 30% */}
              <div className="col-span-4 border border-border-strong p-3 text-right bg-rail">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                  RISK SCORE
                </div>
                <div
                  className={`text-[36px] font-extrabold tracking-[-0.04em] leading-none tabular-nums mt-1 ${scoreColorClass}`}
                >
                  {evaluation.riskScore}
                  <span className="text-[14px] font-mono text-text-muted">
                    /100
                  </span>
                </div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] mt-1.5 text-text-primary">
                  {evaluation.severity}
                </div>
              </div>
            </div>

            {/* Triggered Deterministic Risk Flags */}
            <div className="mt-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted mb-2.5">
                DETERMINISTIC RISK BREAKDOWN ({evaluation.flags.length} FLAGS)
              </div>

              {evaluation.flags.length === 0 ? (
                <div className="border border-border-strong p-3 flex items-center gap-2.5 bg-rail">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--healthy-accent)] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-[13px] text-text-primary">
                    No deterministic risk flags triggered. Multi-threading and
                    bidirectional momentum are healthy.
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  {evaluation.flags.map((flag) => (
                    <div
                      key={flag.code}
                      className="border border-border-strong p-3 bg-surface"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-signal">
                          <AlertTriangle
                            className="w-3.5 h-3.5"
                            strokeWidth={1.5}
                          />
                          {flag.label}
                        </span>
                        <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 bg-signal text-white tabular-nums">
                          +{flag.points} PTS
                        </span>
                      </div>
                      <p className="text-[13px] text-text-secondary leading-[1.45]">
                        {flag.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ZONE 2: Bidirectional Engagement Timeline */}
          <section className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
                BIDIRECTIONAL ENGAGEMENT TIMELINE ({sortedLogs.length} EVENTS)
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.06em] text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-ink inline-block" />
                  INBOUND
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 border border-border-strong bg-surface inline-block" />
                  OUTBOUND
                </span>
              </div>
            </div>

            <div className="relative pl-5 border-l border-border-strong space-y-4">
              {sortedLogs.map((log) => {
                const isInbound = log.direction === 'inbound';
                return (
                  <div key={log.id} className="relative">
                    {/* Timeline Marker: Solid for Inbound, Hollow for Outbound */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[25px] top-1 w-2.5 h-2.5 border border-border-strong ${
                        isInbound ? 'bg-ink' : 'bg-surface'
                      }`}
                    />
                    <div className="border border-border-subtle p-3 bg-surface">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 border ${
                              isInbound
                                ? 'bg-ink text-text-inverse border-border-strong'
                                : 'bg-rail text-text-secondary border-border-subtle'
                            }`}
                          >
                            {isInbound ? 'INBOUND' : 'OUTBOUND'}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 border border-border-strong text-text-primary">
                            {log.persona_role}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-text-muted">
                            {log.channel === 'email' ? (
                              <Mail className="w-3 h-3" strokeWidth={1.5} />
                            ) : (
                              <Calendar className="w-3 h-3" strokeWidth={1.5} />
                            )}
                            {log.channel}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-text-muted tabular-nums">
                          {formatTimestamp(log.timestamp)}
                        </span>
                      </div>

                      <div className="text-[13px] font-bold text-text-primary">
                        {log.contact_name}{' '}
                        <span className="font-normal text-text-muted">
                          — {log.contact_title}
                        </span>
                      </div>
                      <p className="text-[13px] text-text-secondary mt-1 leading-[1.45]">
                        “{log.snippet}”
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ZONE 3: Interactive Touchpoint Simulator & MAP Recovery CTA */}
          <section className="p-5 bg-rail space-y-5">
            <div>
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary mb-1">
                + LOG TEST TOUCHPOINT (LIVE RISK SIMULATOR)
              </div>
              <p className="text-[12.5px] text-text-secondary mb-3">
                Simulate a new inbound or outbound stakeholder touchpoint to
                verify live deterministic risk recalculation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted mb-1">
                      PERSONA ROLE
                    </label>
                    <select
                      value={personaRole}
                      onChange={(e) =>
                        handlePersonaChange(e.target.value as PersonaRole)
                      }
                      className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-1.5 font-mono text-[11px] focus:outline-none focus:border-signal"
                    >
                      {PERSONA_OPTIONS.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted mb-1">
                      DIRECTION
                    </label>
                    <select
                      value={direction}
                      onChange={(e) =>
                        setDirection(e.target.value as EngagementDirection)
                      }
                      className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-1.5 font-mono text-[11px] focus:outline-none focus:border-signal"
                    >
                      <option value="inbound">INBOUND (BUYER)</option>
                      <option value="outbound">OUTBOUND (REP)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted mb-1">
                      CHANNEL
                    </label>
                    <select
                      value={channel}
                      onChange={(e) =>
                        setChannel(e.target.value as EngagementChannel)
                      }
                      className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-1.5 font-mono text-[11px] focus:outline-none focus:border-signal"
                    >
                      <option value="email">EMAIL</option>
                      <option value="meeting">MEETING</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Contact Name"
                    className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-1.5 text-[12.5px] focus:outline-none focus:border-signal"
                  />
                  <input
                    type="text"
                    value={contactTitle}
                    onChange={(e) => setContactTitle(e.target.value)}
                    placeholder="Contact Title"
                    className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-1.5 text-[12.5px] focus:outline-none focus:border-signal"
                  />
                </div>

                <textarea
                  rows={2}
                  value={snippet}
                  onChange={(e) => setSnippet(e.target.value)}
                  placeholder="Enter touchpoint snippet (e.g. 'CFO confirmed Q4 budget approval and looped in Legal')..."
                  className="w-full bg-surface text-text-primary border border-border-strong px-2.5 py-2 text-[12.5px] focus:outline-none focus:border-signal"
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-ink text-text-inverse font-mono text-[11px] font-semibold uppercase tracking-[0.08em] border border-border-strong hover:bg-signal hover:border-signal transition-colors"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.5} />
                  APPEND TOUCHPOINT &amp; RECALCULATE RISK
                </button>
              </form>
            </div>

            {/* Signal Red Primary CTA (Tier 2 MAP Recovery Preview) */}
            <div className="pt-4 border-t border-border-strong">
              <button
                type="button"
                onClick={() => setShowTier2Notice((prev) => !prev)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-signal text-white font-mono text-[12px] font-semibold uppercase tracking-[0.08em] border border-signal hover:bg-ink hover:border-border-strong transition-colors"
              >
                <Sparkles className="w-4 h-4" strokeWidth={1.5} />
                GENERATE MAP RECOVERY PLAN
              </button>
              {showTier2Notice && (
                <div className="mt-2.5 p-3 border border-border-strong bg-surface font-mono text-[11px] text-text-secondary leading-[1.5]">
                  <span className="font-semibold text-text-primary">
                    TIER 2 MODULE //
                  </span>{' '}
                  Server-side LLM Mutual Action Plan (MAP) &amp; Champion
                  outreach generator unlocks in Phase 2 once MVP 1 local testing
                  is approved.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

