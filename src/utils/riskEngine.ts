import type {
  DealStage,
  EngagementLog,
  Opportunity,
  PersonaCellCoverage,
  PersonaCellState,
  PersonaRole,
  RiskEvaluation,
  RiskFlagDetail,
  RiskSeverity,
} from '../types/pipeline';

const LATE_STAGES_SINGLE_THREAD: ReadonlySet<DealStage> = new Set([
  'Proposal',
  'Negotiation',
  'Commit',
]);

const PAPER_PROCESS_STAGES: ReadonlySet<DealStage> = new Set([
  'Negotiation',
  'Commit',
]);

const MS_PER_DAY = 1000 * 60 * 60 * 24;

function daysBetween(olderIso: string, referenceDate: Date): number {
  const olderMs = new Date(olderIso).getTime();
  const diffMs = referenceDate.getTime() - olderMs;
  return Math.max(0, Math.floor(diffMs / MS_PER_DAY));
}

function buildPersonaCell(
  code: 'CH' | 'EB' | 'TE' | 'LP',
  label: string,
  roles: PersonaRole[],
  sortedLogsDesc: EngagementLog[],
  referenceDate: Date,
  isCriticalGap: boolean
): PersonaCellCoverage {
  const matching = sortedLogsDesc.filter((l) => roles.includes(l.persona_role));
  const inbound = matching.filter((l) => l.direction === 'inbound');
  const latestInbound = inbound[0] ?? null;
  const latestAny = matching[0] ?? null;

  let state: PersonaCellState = 'missing';
  if (inbound.length > 0) {
    state = 'engaged';
  } else if (isCriticalGap) {
    state = 'critical_gap';
  }

  return {
    code,
    label,
    state,
    contactName: latestInbound?.contact_name ?? latestAny?.contact_name ?? null,
    contactTitle: latestInbound?.contact_title ?? latestAny?.contact_title ?? null,
    daysSinceLastInbound: latestInbound
      ? daysBetween(latestInbound.timestamp, referenceDate)
      : null,
    inboundCount: inbound.length,
    totalCount: matching.length,
  };
}

/**
 * Pure deterministic deal-risk scoring engine.
 * Never delegates numeric scoring to an LLM.
 */
export function evaluateDealRisk(
  opportunity: Opportunity,
  logs: EngagementLog[],
  referenceDate: Date = new Date('2026-12-29T18:00:00Z')
): RiskEvaluation {
  const dealLogs = logs
    .filter((l) => l.opportunity_id === opportunity.opportunity_id)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

  const inboundLogs = dealLogs.filter((l) => l.direction === 'inbound');
  const activeInboundPersonas = Array.from(
    new Set(inboundLogs.map((l) => l.persona_role))
  );

  const latestInbound = inboundLogs[0] ?? null;
  const daysSinceLastInbound = latestInbound
    ? daysBetween(latestInbound.timestamp, referenceDate)
    : null;

  let consecutiveOutboundCount = 0;
  for (const log of dealLogs) {
    if (log.direction === 'outbound') {
      consecutiveOutboundCount += 1;
    } else {
      break;
    }
  }

  const flags: RiskFlagDetail[] = [];

  // Rule 1: SINGLE_THREADED_CRITICAL (+35)
  const isSingleThreadedCritical =
    LATE_STAGES_SINGLE_THREAD.has(opportunity.deal_stage) &&
    activeInboundPersonas.length <= 1;

  if (isSingleThreadedCritical) {
    flags.push({
      code: 'SINGLE_THREADED_CRITICAL',
      points: 35,
      label: 'SINGLE_THREADED_CRITICAL',
      explanation: `Deal is in ${opportunity.deal_stage} with only ${activeInboundPersonas.length} buyer persona(s) showing inbound engagement. Late-stage single-threaded deals are 3x–5x more likely to slip.`,
    });
  }

  // Rule 2: NO_ECONOMIC_BUYER (+25)
  const ebInboundCount = inboundLogs.filter(
    (l) => l.persona_role === 'Economic Buyer'
  ).length;
  const isNoEconomicBuyer =
    opportunity.close_value > 50000 && ebInboundCount === 0;

  if (isNoEconomicBuyer) {
    flags.push({
      code: 'NO_ECONOMIC_BUYER',
      points: 25,
      label: 'NO_ECONOMIC_BUYER',
      explanation: `Opportunity value ($${opportunity.close_value.toLocaleString('en-US')}) exceeds $50,000 with zero inbound engagement from an Economic Buyer (VP / CFO / C-Suite).`,
    });
  }

  // Rule 3: PAPER_PROCESS_BLINDSPOT (+20)
  const paperProcessCount = dealLogs.filter(
    (l) =>
      l.persona_role === 'Legal/InfoSec' || l.persona_role === 'Procurement'
  ).length;
  const isPaperProcessBlindspot =
    PAPER_PROCESS_STAGES.has(opportunity.deal_stage) &&
    paperProcessCount === 0;

  if (isPaperProcessBlindspot) {
    flags.push({
      code: 'PAPER_PROCESS_BLINDSPOT',
      points: 20,
      label: 'PAPER_PROCESS_BLINDSPOT',
      explanation: `Deal is in ${opportunity.deal_stage} with zero Legal/InfoSec or Procurement touchpoints. Uninitiated MSA/security reviews routinely add 3–6 weeks to close.`,
    });
  }

  // Rule 4: GHOSTING_DETECTED (+20)
  const isGhostedByStreak = consecutiveOutboundCount >= 3;
  const isGhostedBySilence =
    daysSinceLastInbound !== null && daysSinceLastInbound > 12;
  const isGhosted = isGhostedByStreak || isGhostedBySilence;

  if (isGhosted) {
    const reasons: string[] = [];
    if (isGhostedByStreak) {
      reasons.push(
        `${consecutiveOutboundCount} consecutive unanswered outbound touchpoints`
      );
    }
    if (isGhostedBySilence && daysSinceLastInbound !== null) {
      reasons.push(`${daysSinceLastInbound} days since last inbound buyer reply`);
    }
    flags.push({
      code: 'GHOSTING_DETECTED',
      points: 20,
      label: 'GHOSTING_DETECTED',
      explanation: `Bidirectional momentum stalled: ${reasons.join(' and ')}.`,
    });
  }

  const rawScore = flags.reduce((sum, f) => sum + f.points, 0);
  const riskScore = Math.min(100, rawScore);

  let severity: RiskSeverity = 'Healthy';
  if (riskScore >= 70) {
    severity = 'Critical';
  } else if (riskScore >= 40) {
    severity = 'At Risk';
  }

  const personaCoverage: PersonaCellCoverage[] = [
    buildPersonaCell(
      'CH',
      'Champion',
      ['Champion'],
      dealLogs,
      referenceDate,
      false
    ),
    buildPersonaCell(
      'EB',
      'Economic Buyer',
      ['Economic Buyer'],
      dealLogs,
      referenceDate,
      isNoEconomicBuyer
    ),
    buildPersonaCell(
      'TE',
      'Technical Evaluator',
      ['Technical Evaluator'],
      dealLogs,
      referenceDate,
      false
    ),
    buildPersonaCell(
      'LP',
      'Legal / Procurement',
      ['Legal/InfoSec', 'Procurement'],
      dealLogs,
      referenceDate,
      isPaperProcessBlindspot
    ),
  ];

  return {
    riskScore,
    severity,
    flags,
    activeInboundPersonas,
    daysSinceLastInbound,
    consecutiveOutboundCount,
    personaCoverage,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatShortDate(isoOrDate: string): string {
  const d = new Date(isoOrDate);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }) + ' UTC';
}

