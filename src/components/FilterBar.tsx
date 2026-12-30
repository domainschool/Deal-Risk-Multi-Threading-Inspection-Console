import { ArrowDownWideNarrow, RotateCcw, Search } from 'lucide-react';
import type { DealStage, RiskSeverity, SortOption } from '../types/pipeline';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  stageFilter: DealStage | 'All';
  onStageChange: (val: DealStage | 'All') => void;
  agentFilter: string;
  onAgentChange: (val: string) => void;
  severityFilter: RiskSeverity | 'All';
  onSeverityChange: (val: RiskSeverity | 'All') => void;
  sortBy: SortOption;
  onToggleSort: () => void;
  agents: string[];
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  stageFilter,
  onStageChange,
  agentFilter,
  onAgentChange,
  severityFilter,
  onSeverityChange,
  sortBy,
  onToggleSort,
  agents,
  onResetFilters,
  hasActiveFilters,
}: FilterBarProps) {
  const inputBase =
    'bg-surface text-text-primary border border-border-strong px-3 py-2 text-[13px] font-mono focus:outline-none focus:border-signal';

  return (
    <div className="bg-rail border border-border-strong p-3 flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[220px]">
        <Search
          className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          strokeWidth={1.5}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="SEARCH ACCOUNT, REP, OR PRODUCT..."
          aria-label="Search accounts or sales agents"
          className={`${inputBase} w-full pl-9 placeholder:text-text-muted`}
        />
      </div>

      {/* Stage Filter */}
      <select
        value={stageFilter}
        onChange={(e) => onStageChange(e.target.value as DealStage | 'All')}
        aria-label="Filter by Deal Stage"
        className={inputBase}
      >
        <option value="All">STAGE: ALL</option>
        <option value="Discovery">STAGE: DISCOVERY</option>
        <option value="Proposal">STAGE: PROPOSAL</option>
        <option value="Negotiation">STAGE: NEGOTIATION</option>
        <option value="Commit">STAGE: COMMIT</option>
      </select>

      {/* Sales Agent Filter */}
      <select
        value={agentFilter}
        onChange={(e) => onAgentChange(e.target.value)}
        aria-label="Filter by Sales Agent"
        className={inputBase}
      >
        <option value="All">REP: ALL</option>
        {agents.map((agent) => (
          <option key={agent} value={agent}>
            REP: {agent.toUpperCase()}
          </option>
        ))}
      </select>

      {/* Severity Filter */}
      <select
        value={severityFilter}
        onChange={(e) =>
          onSeverityChange(e.target.value as RiskSeverity | 'All')
        }
        aria-label="Filter by Risk Severity"
        className={inputBase}
      >
        <option value="All">RISK: ALL</option>
        <option value="Critical">RISK: CRITICAL (&gt;=70)</option>
        <option value="At Risk">RISK: AT RISK (40-69)</option>
        <option value="Healthy">RISK: HEALTHY (&lt;40)</option>
      </select>

      {/* Sort Toggle */}
      <button
        type="button"
        onClick={onToggleSort}
        className="flex items-center gap-2 px-3 py-2 bg-surface text-text-primary border border-border-strong font-mono text-[11px] font-semibold uppercase tracking-[0.06em] hover:bg-hover transition-colors"
      >
        <ArrowDownWideNarrow className="w-4 h-4" strokeWidth={1.5} />
        SORT: {sortBy === 'risk_desc' ? 'RISK SCORE ↓' : 'DEAL VALUE ↓'}
      </button>

      {/* Reset Filters */}
      <button
        type="button"
        onClick={onResetFilters}
        disabled={!hasActiveFilters}
        className={`flex items-center gap-1.5 px-3 py-2 border font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
          hasActiveFilters
            ? 'bg-ink text-text-inverse border-border-strong hover:bg-signal hover:border-signal'
            : 'bg-surface text-text-muted border-border-subtle cursor-not-allowed'
        }`}
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
        RESET
      </button>
    </div>
  );
}

