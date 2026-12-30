import { ArrowRight } from 'lucide-react';
import type { EvaluatedOpportunity, RiskSeverity } from '../types/pipeline';
import { formatCurrency, formatShortDate } from '../utils/riskEngine';
import { PersonaStrip } from './PersonaStrip';

interface PipelineTableProps {
  rows: EvaluatedOpportunity[];
  selectedOpportunityId: string | null;
  onInspect: (opportunityId: string) => void;
}

function getSeverityBadgeClasses(severity: RiskSeverity): string {
  if (severity === 'Critical') {
    return 'bg-signal text-white border border-signal';
  }
  if (severity === 'At Risk') {
    return 'bg-[var(--risk-at-bg)] text-[var(--risk-at-ink)] border border-[var(--risk-at-border)]';
  }
  return 'bg-ink text-text-inverse border border-border-strong';
}

export function PipelineTable({
  rows,
  selectedOpportunityId,
  onInspect,
}: PipelineTableProps) {
  if (rows.length === 0) {
    return (
      <div className="border border-border-strong bg-surface p-10 text-center">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted mb-1">
          AUDIT LEDGER // 0 MATCHING RECORDS
        </div>
        <p className="text-[13.5px] text-text-secondary">
          No opportunities match the active filter criteria. Reset filters to
          inspect the full pipeline.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-border-strong bg-surface overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-rail border-b border-border-strong">
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              ACCOUNT &amp; PRODUCT
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              SALES AGENT
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              STAGE &amp; CLOSE DATE
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted text-right">
              VALUE ($)
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              BUYING COMMITTEE
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              RISK SCORE
            </th>
            <th className="py-3 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted text-right">
              ACTION
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ opportunity, evaluation }) => {
            const isSelected =
              selectedOpportunityId === opportunity.opportunity_id;
            const flagCount = evaluation.flags.length;

            return (
              <tr
                key={opportunity.opportunity_id}
                onClick={() => onInspect(opportunity.opportunity_id)}
                className={`border-b border-border-subtle cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-hover'
                    : 'bg-surface hover:bg-hover'
                }`}
              >
                {/* Account & Product */}
                <td className="py-3 px-4 align-middle">
                  <div className="text-[14px] font-bold tracking-[-0.01em] text-text-primary leading-tight">
                    {opportunity.account}
                  </div>
                  <div className="font-mono text-[11px] text-text-muted mt-0.5">
                    {opportunity.opportunity_id} // {opportunity.product}
                  </div>
                </td>

                {/* Sales Agent */}
                <td className="py-3 px-4 align-middle text-[13.5px] text-text-secondary whitespace-nowrap">
                  {opportunity.sales_agent}
                </td>

                {/* Stage & Close Date */}
                <td className="py-3 px-4 align-middle whitespace-nowrap">
                  <div className="font-mono text-[12px] font-semibold uppercase text-text-primary">
                    {opportunity.deal_stage}
                  </div>
                  <div className="font-mono text-[11px] text-text-muted tabular-nums mt-0.5">
                    CLOSE: {formatShortDate(opportunity.close_date)}
                  </div>
                </td>

                {/* Value */}
                <td className="py-3 px-4 align-middle text-right font-mono text-[13px] font-semibold text-text-primary tabular-nums whitespace-nowrap">
                  {formatCurrency(opportunity.close_value)}
                </td>

                {/* Buying Committee PersonaStrip */}
                <td className="py-3 px-4 align-middle whitespace-nowrap">
                  <PersonaStrip coverage={evaluation.personaCoverage} />
                </td>

                {/* Risk Score Badge */}
                <td className="py-3 px-4 align-middle whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] tabular-nums ${getSeverityBadgeClasses(
                        evaluation.severity
                      )}`}
                    >
                      {evaluation.riskScore} / {evaluation.severity}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted tabular-nums">
                      {flagCount} {flagCount === 1 ? 'FLAG' : 'FLAGS'}
                    </span>
                  </div>
                </td>

                {/* Action */}
                <td className="py-3 px-4 align-middle text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspect(opportunity.opportunity_id);
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary hover:text-signal transition-colors"
                  >
                    INSPECT
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

