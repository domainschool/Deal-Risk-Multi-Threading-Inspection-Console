import {
  BarChart3,
  BookOpen,
  FileSpreadsheet,
  Moon,
  ShieldAlert,
  Sun,
} from 'lucide-react';

export type ActiveNavTab = 'audit' | 'analytics' | 'import' | 'about';

interface LeftRailProps {
  activeTab: ActiveNavTab;
  onSelectTab: (tab: ActiveNavTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  criticalCount: number;
}

export function LeftRail({
  activeTab,
  onSelectTab,
  isDark,
  onToggleTheme,
  criticalCount,
}: LeftRailProps) {
  const navItems: Array<{
    id: ActiveNavTab;
    index: string;
    label: string;
    icon: typeof ShieldAlert;
    badge?: string;
  }> = [
    {
      id: 'audit',
      index: '01',
      label: 'PIPELINE AUDIT',
      icon: ShieldAlert,
      badge: criticalCount > 0 ? String(criticalCount) : undefined,
    },
    {
      id: 'analytics',
      index: '02',
      label: 'EXECUTIVE ANALYTICS',
      icon: BarChart3,
      badge: 'T3',
    },
    {
      id: 'import',
      index: '03',
      label: 'IMPORT CSV',
      icon: FileSpreadsheet,
      badge: 'T2',
    },
    {
      id: 'about',
      index: '04',
      label: 'ABOUT & PLAYBOOK',
      icon: BookOpen,
      badge: '08',
    },
  ];

  return (
    <aside className="w-[220px] shrink-0 bg-rail border-r border-border-strong flex flex-col justify-between min-h-screen">
      <div>
        {/* Wordmark */}
        <div className="p-5 border-b border-border-strong">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-signal mb-1">
            REVOPS // AUDIT LEDGER
          </div>
          <div className="text-[15px] font-extrabold tracking-[-0.03em] leading-[1.15] text-text-primary">
            DEAL-RISK // CONSOLE
          </div>
          <div className="font-mono text-[10px] text-text-muted mt-1.5 leading-[1.35]">
            Deal-Risk &amp; Multi-Threading Inspection Console
          </div>
        </div>

        {/* Navigation */}
        <nav className="py-2" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left border-b border-border-subtle transition-colors ${
                  isActive
                    ? 'bg-ink text-text-inverse'
                    : 'bg-transparent text-text-primary hover:bg-hover'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] truncate">
                    {item.index} {item.label}
                  </span>
                </span>
                {item.badge && (
                  <span
                    className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 border ${
                      item.id === 'audit'
                        ? 'bg-signal text-white border-signal'
                        : isActive
                          ? 'border-text-inverse text-text-inverse'
                          : 'border-border-subtle text-text-muted'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Controls */}
      <div className="border-t border-border-strong">
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between px-4 py-3 border-b border-border-subtle hover:bg-hover transition-colors"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text-primary flex items-center gap-2">
            {isDark ? (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            )}
            {isDark ? 'LIGHT MODE' : 'DARK MODE'}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            {isDark ? 'DARK' : 'LIGHT'}
          </span>
        </button>

        <div className="px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
            ACTIVE PROFILE
          </div>
          <div className="font-mono text-[11px] font-semibold text-text-primary mt-0.5">
            VP_SALES // FULL_AUDIT
          </div>
          <div className="font-mono text-[10px] text-text-muted mt-0.5">
            TIER 1 // LOCAL ENGINE
          </div>
        </div>
      </div>
    </aside>
  );
}

