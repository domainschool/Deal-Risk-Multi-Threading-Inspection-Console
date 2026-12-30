import type { PersonaCellCoverage } from '../types/pipeline';

interface PersonaStripProps {
  coverage: PersonaCellCoverage[];
}

export function PersonaStrip({ coverage }: PersonaStripProps) {
  return (
    <div
      className="inline-flex items-center"
      aria-label="Buying Committee Coverage"
    >
      {coverage.map((cell, idx) => {
        const stateClasses =
          cell.state === 'engaged'
            ? 'bg-ink text-text-inverse border-border-strong border-solid'
            : cell.state === 'critical_gap'
              ? 'bg-surface text-signal border-signal border-solid'
              : 'bg-surface text-text-muted border-[var(--blindspot-border)] border-dashed';

        return (
          <div
            key={cell.code}
            className={`relative group ${idx > 0 ? '-ml-px' : ''}`}
          >
            <div
              className={`w-[30px] h-[24px] flex items-center justify-center border font-mono text-[11px] font-semibold tracking-[0.02em] select-none ${stateClasses}`}
            >
              {cell.code}
            </div>

            {/* Sharp 0px black tooltip */}
            <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-100 absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-52 bg-[#111111] text-[#FFFFFF] border border-[#3F3F46] p-2.5 text-left">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
                {cell.code} // {cell.label}
              </div>
              {cell.contactName ? (
                <>
                  <div className="text-[12px] font-bold mt-1 leading-tight">
                    {cell.contactName}
                  </div>
                  <div className="text-[11px] text-[#A1A1AA] leading-tight">
                    {cell.contactTitle}
                  </div>
                  <div className="font-mono text-[10px] mt-1.5 text-[#FFFFFF]">
                    {cell.daysSinceLastInbound !== null
                      ? `LAST INBOUND: ${cell.daysSinceLastInbound}D AGO (${cell.inboundCount} IN)`
                      : `OUTBOUND ONLY (${cell.totalCount} SENT)`}
                  </div>
                </>
              ) : (
                <div className="font-mono text-[10px] mt-1 text-[#FF4D5A]">
                  {cell.state === 'critical_gap'
                    ? 'CRITICAL GAP // ZERO ENGAGEMENT'
                    : 'BLINDSPOT // NOT ENGAGED'}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

