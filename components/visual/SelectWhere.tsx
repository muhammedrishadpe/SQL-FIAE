"use client";
import { useState } from "react";
import { highlight } from "../SqlEditor";
import { useLang } from "@/lib/i18n";

const COLS = ["mitarbeiter_id", "vorname", "nachname", "gehalt", "abteilung_id"] as const;
const ROWS = [
  [1, "Anna", "Schmidt", 4200, 1], [2, "Ben", "Müller", 3900, 1], [3, "Clara", "Weber", 5100, 1], [4, "David", "Fischer", 3500, 2],
  [5, "Emma", "Wagner", 3800, 2], [6, "Felix", "Becker", 3300, 3], [7, "Greta", "Hoffmann", 4600, 2], [8, "Hannes", "Schulz", 2900, null],
] as const;

export function SelectWhere() {
  const [cols, setCols] = useState<string[]>(["vorname", "nachname", "gehalt"]);
  const [min, setMin] = useState(3800);
  const [op, setOp] = useState<">=" | "<">(">=");
  const { tr } = useLang();
  const match = (r: (typeof ROWS)[number]) => (op === ">=" ? r[3] >= min : r[3] < min);
  const sql = `SELECT ${cols.length ? cols.join(", ") : "*"}\nFROM mitarbeiter\nWHERE gehalt ${op} ${min};`;
  const shown = cols.length ? cols : [...COLS];
  const hits = ROWS.filter(match).length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm font-semibold">1 · SELECT – {tr("Spalten wählen", "choose columns")} <span className="font-normal text-slate-500">({tr("Projektion", "projection")})</span></p>
          <div className="flex flex-wrap gap-2">
            {COLS.map((c) => {
              const on = cols.includes(c);
              return (
                <button key={c} onClick={() => setCols(on ? cols.filter((x) => x !== c) : COLS.filter((x) => x === c || cols.includes(x)))}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition ${on ? "border-brand-400 bg-brand-500 text-white shadow" : "border-slate-200 bg-white text-slate-500 dark:border-white/10 dark:bg-white/5"}`}>
                  {c}
                </button>
              );
            })}
          </div>
          <p className="pt-2 text-sm font-semibold">2 · WHERE – {tr("Zeilen filtern", "filter rows")} <span className="font-normal text-slate-500">({tr("Selektion", "selection")})</span></p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm">gehalt</span>
            <select value={op} onChange={(e) => setOp(e.target.value as ">=" | "<")} className="rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-sm dark:border-white/10 dark:bg-white/5">
              <option value=">=">&gt;=</option><option value="<">&lt;</option>
            </select>
            <input type="range" min={2800} max={5200} step={100} value={min} onChange={(e) => setMin(+e.target.value)} className="flex-1 accent-brand-500" />
            <span className="w-14 text-right font-mono text-sm font-semibold text-orange-500">{min}</span>
          </div>
        </div>
        <pre translate="no" className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-[13px] leading-6 dark:border-white/10 dark:bg-[#0a0c16]" dangerouslySetInnerHTML={{ __html: highlight(sql) }} />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 dark:bg-[#151a2e]">
            <tr>{COLS.map((c) => (
              <th key={c} className={`px-3 py-2 font-mono text-xs uppercase transition-all duration-500 ${shown.includes(c) ? "text-brand-600 dark:text-brand-300" : "text-slate-300 line-through dark:text-slate-600"}`}>{c}</th>
            ))}</tr>
          </thead>
          <tbody>
            {ROWS.map((r) => {
              const ok = match(r);
              return (
                <tr key={r[0]} className={`border-t border-slate-100 transition-all duration-500 dark:border-white/5 ${ok ? "bg-emerald-50/70 dark:bg-emerald-500/5" : "opacity-30"}`}>
                  {r.map((v, i) => (
                    <td key={i} className={`px-3 py-2 font-mono text-[13px] transition-all duration-500 ${shown.includes(COLS[i]) && ok ? "font-semibold" : "text-slate-400"} ${!shown.includes(COLS[i]) ? "bg-slate-50 dark:bg-white/[.02]" : ""}`}>
                      {v === null ? "NULL" : v}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500">{tr("Ergebnis", "Result")}: <b className="text-slate-900 dark:text-white">{hits} {tr("Zeilen", "rows")} × {shown.length} {tr("Spalten", "columns")}</b>. {tr("Grün = erfüllt WHERE, blasse Spalten = nicht im SELECT.", "Green = matches WHERE, faded columns = not in SELECT.")}</p>
    </div>
  );
}
