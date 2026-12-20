import type { QueryExecResult } from "sql.js";

export function ResultTable({ result, highlightRows, maxHeight = 360 }: { result: QueryExecResult; highlightRows?: Set<number>; maxHeight?: number }) {
  return (
    <div translate="no" className="notranslate overflow-auto rounded-xl border border-slate-200 dark:border-white/10" style={{ maxHeight }}>
      <table className="w-full border-collapse text-left text-sm">
        <thead className="sticky top-0 bg-slate-100/95 backdrop-blur dark:bg-[#151a2e]/95">
          <tr>
            {result.columns.map((c, i) => (
              <th key={i} className="whitespace-nowrap border-b border-slate-200 px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {result.values.map((row, r) => (
            <tr key={r} className={`animate-fade-up border-b border-slate-100 last:border-0 dark:border-white/5 ${highlightRows?.has(r) ? "bg-brand-50 dark:bg-brand-500/10" : "hover:bg-slate-50 dark:hover:bg-white/[.03]"}`}
              style={{ animationDelay: `${Math.min(r, 15) * 25}ms` }}>
              {row.map((v, i) => (
                <td key={i} className="whitespace-nowrap px-3 py-2 font-mono text-[13px]">
                  {v === null ? <span className="rounded bg-slate-200 px-1.5 text-[11px] text-slate-500 dark:bg-white/10 dark:text-slate-400">NULL</span> : String(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
