import { describe, expect, it } from 'vitest';
import { evaluateDealRisk } from './riskEngine';
import type { EngagementLog, Opportunity } from '../types/pipeline';

const REF_DATE = new Date('2026-12-29T18:00:00Z');

const baseOpportunity: Opportunity = {
  opportunity_id: 'OPP-TEST-01',
  sales_agent: 'Alex Rivera',
  account: 'Meridian Logistics',
  sector: 'Supply Chain',
  product: 'Enterprise Telemetry Suite',
  deal_stage: 'Commit',
  engage_date: '2026-10-01',
  close_date: '2026-12-31',
  close_value: 240000,
};

describe('evaluateDealRisk (Deterministic Risk Engine)', () => {
  it('scores a healthy multi-threaded Commit deal as 0 / Healthy', () => {
    const logs: EngagementLog[] = [
      {
        id: '1',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-27T14:00:00Z',
        channel: 'meeting',
        direction: 'inbound',
        contact_name: 'Priya Nair',
        contact_title: 'Director of Operations',
        persona_role: 'Champion',
        snippet: 'Confirmed go-live timeline.',
      },
      {
        id: '2',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-26T16:00:00Z',
        channel: 'email',
        direction: 'inbound',
        contact_name: 'Marcus Vance',
        contact_title: 'CFO',
        persona_role: 'Economic Buyer',
        snippet: 'Budget approved for Q4 signature.',
      },
      {
        id: '3',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-25T11:00:00Z',
        channel: 'email',
        direction: 'inbound',
        contact_name: 'Hannah Lind',
        contact_title: 'Associate General Counsel',
        persona_role: 'Legal/InfoSec',
        snippet: 'MSA redlines accepted.',
      },
    ];

    const result = evaluateDealRisk(baseOpportunity, logs, REF_DATE);
    expect(result.riskScore).toBe(0);
    expect(result.severity).toBe('Healthy');
    expect(result.flags).toHaveLength(0);
    expect(result.activeInboundPersonas).toHaveLength(3);
  });

  it('flags a single-threaded late-stage Watermelon Deal as Critical (>= 70)', () => {
    const logs: EngagementLog[] = [
      {
        id: '1',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-26T10:00:00Z',
        channel: 'email',
        direction: 'inbound',
        contact_name: 'Priya Nair',
        contact_title: 'Senior Manager of Ops',
        persona_role: 'Champion',
        snippet: 'Looks solid! Pushing this through internally.',
      },
    ];

    const result = evaluateDealRisk(baseOpportunity, logs, REF_DATE);
    expect(result.riskScore).toBe(80); // 35 + 25 + 20
    expect(result.severity).toBe('Critical');
    expect(result.flags.map((f) => f.code)).toEqual([
      'SINGLE_THREADED_CRITICAL',
      'NO_ECONOMIC_BUYER',
      'PAPER_PROCESS_BLINDSPOT',
    ]);
  });

  it('detects ghosting on 3+ consecutive outbound touchpoints and caps score at 100', () => {
    const logs: EngagementLog[] = [
      {
        id: '1',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-28T10:00:00Z',
        channel: 'email',
        direction: 'outbound',
        contact_name: 'Priya Nair',
        contact_title: 'Senior Manager of Ops',
        persona_role: 'Champion',
        snippet: 'Just bumping this to the top of your inbox.',
      },
      {
        id: '2',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-24T10:00:00Z',
        channel: 'email',
        direction: 'outbound',
        contact_name: 'Priya Nair',
        contact_title: 'Senior Manager of Ops',
        persona_role: 'Champion',
        snippet: 'Checking in on the quote.',
      },
      {
        id: '3',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-21T10:00:00Z',
        channel: 'email',
        direction: 'outbound',
        contact_name: 'Priya Nair',
        contact_title: 'Senior Manager of Ops',
        persona_role: 'Champion',
        snippet: 'Any updates from your VP?',
      },
      {
        id: '4',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-10T10:00:00Z',
        channel: 'email',
        direction: 'inbound',
        contact_name: 'Priya Nair',
        contact_title: 'Senior Manager of Ops',
        persona_role: 'Champion',
        snippet: 'Will review next week.',
      },
    ];

    const result = evaluateDealRisk(baseOpportunity, logs, REF_DATE);
    expect(result.riskScore).toBe(100);
    expect(result.severity).toBe('Critical');
    expect(result.consecutiveOutboundCount).toBe(3);
    expect(result.flags.some((f) => f.code === 'GHOSTING_DETECTED')).toBe(true);
  });

  it('does not trigger SINGLE_THREADED_CRITICAL or PAPER_PROCESS_BLINDSPOT in Discovery', () => {
    const discoveryOpp: Opportunity = {
      ...baseOpportunity,
      deal_stage: 'Discovery',
      close_value: 45000,
    };
    const logs: EngagementLog[] = [
      {
        id: '1',
        opportunity_id: 'OPP-TEST-01',
        timestamp: '2026-12-27T10:00:00Z',
        channel: 'meeting',
        direction: 'inbound',
        contact_name: 'Jordan Kim',
        contact_title: 'IT Manager',
        persona_role: 'Champion',
        snippet: 'Initial discovery call went well.',
      },
    ];

    const result = evaluateDealRisk(discoveryOpp, logs, REF_DATE);
    expect(result.riskScore).toBe(0);
    expect(result.severity).toBe('Healthy');
  });
});

