import { useEffect, useMemo, useState } from 'react';
import { Download, FileUp } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { DealDrawer } from './components/DealDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FilterBar } from './components/FilterBar';
import { KpiStrip } from './components/KpiStrip';
import { LeftRail, type ActiveNavTab } from './components/LeftRail';
import { PipelineTable } from './components/PipelineTable';
import {
  INITIAL_ENGAGEMENT_LOGS,
  INITIAL_OPPORTUNITIES,
  REFERENCE_DATE,
} from './data/mockPipeline';
import type {
  DealStage,
  EngagementLog,
  EvaluatedOpportunity,
  KpiQuickFilter,
  RiskSeverity,
  SortOption,
} from './types/pipeline';
import { evaluateDealRisk } from './utils/riskEngine';

function ConsoleWorkspace() {
  const [activeTab, setActiveTab] = useState<ActiveNavTab>('audit');
  const [isDark, setIsDark] = useState<boolean>(false);

  const [opportunities] = useState(INITIAL_OPPORTUNITIES);
  const [logs, setLogs] = useState<EngagementLog[]>(INITIAL_ENGAGEMENT_LOGS);

  // Filters & Sort
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stageFilter, setStageFilter] = useState<DealStage | 'All'>('All');
  const [agentFilter, setAgentFilter] = useState<string>('All');
  const [severityFilter, setSeverityFilter] = useState<RiskSeverity | 'All'>(
    'All'
  );
  const [quickFilter, setQuickFilter] = useState<KpiQuickFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('risk_desc');

  // Selected Deal for Slide-Over Drawer
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<
    string | null
  >(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Evaluate all opportunities deterministically
  const evaluatedPipeline: EvaluatedOpportunity[] = useMemo(() => {
    return opportunities.map((opportunity) => {
      const dealLogs = logs.filter(
        (l) => l.opportunity_id === opportunity.opportunity_id
      );
      const evaluation = evaluateDealRisk(
        opportunity,
        dealLogs,
        REFERENCE_DATE
      );
      return { opportunity, logs: dealLogs, evaluation };
    });
  }, [opportunities, logs]);

  // KPI Metrics (computed across full open pipeline)
  const kpiMetrics = useMemo(() => {
    let totalPipelineValue = 0;
    let atRiskPipelineValue = 0;
    let atRiskDealsCount = 0;
    let singleThreadedCount = 0;
    let ghostedCount = 0;
    let criticalCount = 0;

    for (const item of evaluatedPipeline) {
      totalPipelineValue += item.opportunity.close_value;
      if (item.evaluation.riskScore >= 40) {
        atRiskPipelineValue += item.opportunity.close_value;
        atRiskDealsCount += 1;
      }
      if (item.evaluation.severity === 'Critical') {
        criticalCount += 1;
      }
      if (
        item.evaluation.flags.some((f) => f.code === 'SINGLE_THREADED_CRITICAL')
      ) {
        singleThreadedCount += 1;
      }
      if (item.evaluation.flags.some((f) => f.code === 'GHOSTING_DETECTED')) {
        ghostedCount += 1;
      }
    }

    return {
      totalPipelineValue,
      totalDealsCount: evaluatedPipeline.length,
      atRiskPipelineValue,
      atRiskDealsCount,
      singleThreadedCount,
      ghostedCount,
      criticalCount,
    };
  }, [evaluatedPipeline]);

  const agents = useMemo(
    () =>
      Array.from(new Set(opportunities.map((o) => o.sales_agent))).sort(),
    [opportunities]
  );

  // Filtered & Sorted Rows
  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = evaluatedPipeline.filter(({ opportunity, evaluation }) => {
      if (
        q &&
        !opportunity.account.toLowerCase().includes(q) &&
        !opportunity.sales_agent.toLowerCase().includes(q) &&
        !opportunity.product.toLowerCase().includes(q) &&
        !opportunity.opportunity_id.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (stageFilter !== 'All' && opportunity.deal_stage !== stageFilter) {
        return false;
      }
      if (agentFilter !== 'All' && opportunity.sales_agent !== agentFilter) {
        return false;
      }
      if (severityFilter !== 'All' && evaluation.severity !== severityFilter) {
        return false;
      }
      if (quickFilter === 'at_risk' && evaluation.riskScore < 40) {
        return false;
      }
      if (
        quickFilter === 'single_threaded' &&
        !evaluation.flags.some((f) => f.code === 'SINGLE_THREADED_CRITICAL')
      ) {
        return false;
      }
      if (
        quickFilter === 'ghosted' &&
        !evaluation.flags.some((f) => f.code === 'GHOSTING_DETECTED')
      ) {
        return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'risk_desc') {
        if (b.evaluation.riskScore !== a.evaluation.riskScore) {
          return b.evaluation.riskScore - a.evaluation.riskScore;
        }
        return b.opportunity.close_value - a.opportunity.close_value;
      }
      return b.opportunity.close_value - a.opportunity.close_value;
    });
  }, [
    evaluatedPipeline,
    searchQuery,
    stageFilter,
    agentFilter,
    severityFilter,
    quickFilter,
    sortBy,
  ]);

  const selectedDeal = useMemo(
    () =>
      evaluatedPipeline.find(
        (d) => d.opportunity.opportunity_id === selectedOpportunityId
      ) ?? null,
    [evaluatedPipeline, selectedOpportunityId]
  );

  const hasActiveFilters =
    searchQuery !== '' ||
    stageFilter !== 'All' ||
    agentFilter !== 'All' ||
    severityFilter !== 'All' ||
    quickFilter !== 'all';

  const handleResetFilters = () => {
    setSearchQuery('');
    setStageFilter('All');
    setAgentFilter('All');
    setSeverityFilter('All');
    setQuickFilter('all');
  };

  const handleAddTouchpoint = (newLog: Omit<EngagementLog, 'id'>) => {
    const id = `LOG-SIM-${Date.now()}`;
    setLogs((prev) => [{ ...newLog, id }, ...prev]);
  };

  const handleExportCsv = () => {
    const header = [
      'opportunity_id',
      'account',
      'sales_agent',
      'deal_stage',
      'close_date',
      'close_value',
      'risk_score',
      'severity',
      'flags',
    ];
    const csvRows = [
      header.join(','),
      ...filteredRows.map(({ opportunity, evaluation }) =>
        [
          opportunity.opportunity_id,
          `"${opportunity.account}"`,
          `"${opportunity.sales_agent}"`,
          opportunity.deal_stage,
          opportunity.close_date,
          opportunity.close_value,
          evaluation.riskScore,
          evaluation.severity,
          `"${evaluation.flags.map((f) => f.code).join('; ')}"`,
        ].join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deal-risk-audit.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-canvas text-text-primary flex">
      <LeftRail
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        criticalCount={kpiMetrics.criticalCount}
      />

      <main className="flex-1 min-w-0 p-6 space-y-5">
        {/* Header Band */}
        <header className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-border-strong">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              Q4 ENTERPRISE // DETERMINISTIC RISK ENGINE
            </div>
            <h1 className="text-[28px] font-extrabold tracking-[-0.035em] leading-[1.1] text-text-primary mt-1">
              {activeTab === 'audit'
                ? 'Pipeline Multi-Threading Audit'
                : activeTab === 'analytics'
                  ? 'Executive Analytics'
                  : activeTab === 'import'
                    ? 'Import Pipeline CSV'
                    : 'About & Educational Playbook'}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('import')}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-surface text-text-primary border border-border-strong font-mono text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-hover transition-colors"
            >
              <FileUp className="w-4 h-4" strokeWidth={1.5} />
              IMPORT CSV
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-ink text-text-inverse border border-border-strong font-mono text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-signal hover:border-signal transition-colors"
            >
              <Download className="w-4 h-4" strokeWidth={1.5} />
              EXPORT AUDIT
            </button>
          </div>
        </header>

        {activeTab === 'audit' && (
          <>
            <KpiStrip
              totalPipelineValue={kpiMetrics.totalPipelineValue}
              totalDealsCount={kpiMetrics.totalDealsCount}
              atRiskPipelineValue={kpiMetrics.atRiskPipelineValue}
              atRiskDealsCount={kpiMetrics.atRiskDealsCount}
              singleThreadedCount={kpiMetrics.singleThreadedCount}
              ghostedCount={kpiMetrics.ghostedCount}
              activeQuickFilter={quickFilter}
              onSelectQuickFilter={setQuickFilter}
            />

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              stageFilter={stageFilter}
              onStageChange={setStageFilter}
              agentFilter={agentFilter}
              onAgentChange={setAgentFilter}
              severityFilter={severityFilter}
              onSeverityChange={setSeverityFilter}
              sortBy={sortBy}
              onToggleSort={() =>
                setSortBy((prev) =>
                  prev === 'risk_desc' ? 'value_desc' : 'risk_desc'
                )
              }
              agents={agents}
              onResetFilters={handleResetFilters}
              hasActiveFilters={hasActiveFilters}
            />

            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted">
              <span>
                SHOWING {filteredRows.length} OF {evaluatedPipeline.length}{' '}
                OPPORTUNITIES
              </span>
              <span>CLICK ANY ROW TO OPEN FORENSIC INSPECTION DRAWER</span>
            </div>

            <PipelineTable
              rows={filteredRows}
              selectedOpportunityId={selectedOpportunityId}
              onInspect={setSelectedOpportunityId}
            />
          </>
        )}

        {activeTab === 'analytics' && (
          <section className="border border-border-strong bg-surface p-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-2">
              TIER 3 MODULE // SCHEDULED AFTER MVP 1 &amp; TIER 2
            </div>
            <h2 className="text-[18px] font-bold tracking-[-0.02em] mb-2">
              Executive Analytics (Recharts)
            </h2>
            <p className="text-[13.5px] text-text-secondary max-w-2xl leading-[1.55] mb-5">
              This view will render Pipeline Value by Risk Severity (Stacked
              Bar), Multi-Threading vs. Deal Size (Scatter Plot), and Risk Flag
              Distribution (Horizontal Bar) using strict 0px Swiss styling.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className="px-4 py-2 bg-ink text-text-inverse font-mono text-[11px] font-semibold uppercase tracking-[0.08em] border border-border-strong hover:bg-signal hover:border-signal transition-colors"
            >
              RETURN TO 01 PIPELINE AUDIT
            </button>
          </section>
        )}

        {activeTab === 'import' && (
          <section className="border border-border-strong bg-surface p-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-2">
              TIER 2 MODULE // SCHEDULED AFTER MVP 1 APPROVAL
            </div>
            <h2 className="text-[18px] font-bold tracking-[-0.02em] mb-2">
              Server-Side Pipeline CSV &amp; Engagement JSON Ingestion
            </h2>
            <p className="text-[13.5px] text-text-secondary max-w-2xl leading-[1.55] mb-5">
              In Tier 2, you will be able to drag-and-drop Kaggle CRM CSVs and
              synthetic engagement JSON logs to recalculate pipeline risk via
              server-side API routes.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('audit')}
              className="px-4 py-2 bg-ink text-text-inverse font-mono text-[11px] font-semibold uppercase tracking-[0.08em] border border-border-strong hover:bg-signal hover:border-signal transition-colors"
            >
              RETURN TO 01 PIPELINE AUDIT
            </button>
          </section>
        )}

        {activeTab === 'about' && <AboutPage />}
      </main>

      <DealDrawer
        deal={selectedDeal}
        onClose={() => setSelectedOpportunityId(null)}
        onAddTouchpoint={handleAddTouchpoint}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ConsoleWorkspace />
    </ErrorBoundary>
  );
}

