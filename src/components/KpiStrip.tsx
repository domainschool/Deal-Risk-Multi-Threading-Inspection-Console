import type { KpiQuickFilter } from '../types/pipeline';
import { formatCurrency } from '../utils/riskEngine';

interface KpiStripProps {
  totalPipelineValue: number;
  totalDealsCount: number;
  atRiskPipelineValue: number;
  atRiskDealsCount: number;
  singleThreadedCount: number;
  ghostedCount: number;
  activeQuickFilter: KpiQuickFilter;
  onSelectQuickFilter: (filter: KpiQuickFilter) => void;
}

export function KpiStrip({
  totalPipelineValue,
  totalDealsCount,
  atRiskPipelineValue,
  atRiskDealsCount,
  singleThreadedCount,
  ghostedCount,
  activeQuickFilter,
  onSelectQuickFilter,
}: KpiStripProps) {
  const atRiskPct =
    totalPipelineValue > 0
      ? Math.round((atRiskPipelineValue / totalPipelineValue) * 100)
      : 0;

  const blocks: Array<{
    id: KpiQuickFilter;
    index: string;
    label: string;
    value: string;
    meta: string;
    signalAccent?: boolean;
  }> = [
    {
      id: 'all',
      index: '01',
      label: 'TOTAL OPEN PIPELINE',
      value: formatCurrency(totalPipelineValue),
      meta: `${totalDealsCount} DEALS`,
    },
    {
      id: 'at_risk',
      index: '02',
      label: 'PIPELINE AT RISK',
      value: formatCurrency(atRiskPipelineValue),
      meta: `${atRiskPct}% // ${atRiskDealsCount} DEALS`,
      signalAccent: true,
    },
    {
      id: 'single_threaded',
      index: '03',
      label: 'SINGLE-THREADED DEALS',
      value: String(singleThreadedCount).padStart(2, '0'),
      meta: 'LATE-STAGE <= 1 PERSONA',
    },
    {
      id: 'ghosted',
      index: '04',
      label: 'GHOSTED DEALS',
      value: String(ghostedCount).padStart(2, '0'),
      meta: '3+ OUTBOUND OR >12D SILENT',
    },
  ];

  return (
    <section
      aria-label="Pipeline KPI Summary"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border border-border-strong bg-surface"
    >
      {blocks.map((block, idx) => {
        const isActive = activeQuickFilter === block.id;
        return (
          <button
            key={block.id}
            type="button"
            onClick={() =>
              onSelectQuickFilter(
                isActive && block.id !== 'all' ? 'all' : block.id
              )
            }
            className={`relative text-left p-5 transition-colors focus:outline-none ${
              idx > 0 ? 'border-t sm:border-t-0 sm:border-l border-border-strong' : ''
            } ${
              isActive
                ? 'bg-ink text-text-inverse'
                : 'bg-surface text-text-primary hover:bg-hover'
            }`}
          >
            {block.signalAccent && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[4px] bg-signal"
              />
            )}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                  isActive ? 'text-text-inverse' : 'text-text-muted'
                }`}
              >
                {block.index} // {block.label}
              </span>
              {isActive && (
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] px-1.5 py-0.5 bg-signal text-white">
                  ACTIVE
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <span
                className={`text-[36px] xl:text-[40px] font-extrabold tracking-[-0.04em] leading-none tabular-nums ${
                  block.signalAccent && !isActive ? 'text-signal' : ''
                }`}
              >
                {block.value}
              </span>
            </div>

            <div
              className={`font-mono text-[11px] font-medium uppercase tracking-[0.04em] mt-3 tabular-nums ${
                isActive ? 'text-text-inverse/80' : 'text-text-muted'
              }`}
            >
              {block.meta}
            </div>
          </button>
        );
      })}
    </section>
  );
}

