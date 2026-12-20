"use client";
import { useEffect, useState } from "react";
import { IconPlay, IconReset } from "../Icons";
import { useLang } from "@/lib/i18n";

const STEPS = [
  { kw: "FROM / JOIN", written: 2, text: ["Zuerst werden die Tabellen geladen und ggf. verbunden. Es entsteht eine große Zwischentabelle.", "First the tables are loaded and joined if needed. This creates one big intermediate table."] },
  { kw: "WHERE", written: 3, text: ["Einzelne Zeilen werden gefiltert. Aggregate (COUNT, SUM …) gibt es hier noch nicht!", "Single rows are filtered. Aggregates (COUNT, SUM …) don't exist yet at this point!"] },
  { kw: "GROUP BY", written: 4, text: ["Die übrigen Zeilen werden zu Gruppen zusammengefasst.", "The remaining rows are combined into groups."] },
  { kw: "HAVING", written: 5, text: ["Ganze Gruppen werden gefiltert – jetzt sind Aggregate erlaubt.", "Whole groups are filtered – now aggregates are allowed."] },
  { kw: "SELECT", written: 1, text: ["Erst jetzt werden die Spalten ausgewählt, berechnet und Aliase vergeben.", "Only now are columns selected, calculated and given aliases."] },
  { kw: "ORDER BY", written: 6, text: ["Das Ergebnis wird sortiert. Hier darf man Aliase aus dem SELECT benutzen.", "The result is sorted. Aliases from SELECT may be used here."] },
  { kw: "LIMIT", written: 7, text: ["Zum Schluss wird die Anzahl der Zeilen begrenzt.", "Finally the number of rows is limited."] },
];
const WRITTEN = [...STEPS].sort((a, b) => a.written - b.written);

export function ExecutionOrder() {
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const { tr } = useLang();

  useEffect(() => {
    if (!playing) return;
    if (step >= STEPS.length - 1) { setPlaying(false); return; }
    const t = setTimeout(() => setStep((s) => s + 1), step < 0 ? 200 : 1400);
    return () => clearTimeout(t);
  }, [playing, step]);

  const activeKw = STEPS[step]?.kw;
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{tr("So schreibst du es", "How you write it")}</p>
        <div className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-4 font-mono text-sm dark:border-white/10 dark:bg-[#0a0c16]">
          {WRITTEN.map((s) => {
            const idx = STEPS.indexOf(s);
            const on = s.kw === activeKw, past = idx < step;
            return (
              <div key={s.kw} className={`flex items-center gap-3 rounded-lg px-3 py-1.5 transition-all duration-500 ${on ? "scale-[1.03] bg-brand-500 text-white shadow-lg shadow-brand-500/30" : past ? "text-slate-400 dark:text-slate-500" : ""}`}>
                <span className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold ${on ? "bg-white/25" : "bg-slate-100 dark:bg-white/10"}`}>{idx + 1}</span>
                <span className="font-semibold">{s.kw}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex gap-2">
          <button className="btn-primary" onClick={() => { setStep(-1); setPlaying(true); }}><IconPlay width={14} /> {tr("Abspielen", "Play")}</button>
          <button className="btn-ghost" onClick={() => setStep((s) => Math.min(s + 1, STEPS.length - 1))}>{tr("Schritt", "Step")} →</button>
          <button className="btn-ghost" onClick={() => { setPlaying(false); setStep(-1); }} aria-label={tr("Zurücksetzen", "Reset")}><IconReset width={14} /></button>
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{tr("So führt die Datenbank es aus", "How the database runs it")}</p>
        <ol className="relative space-y-2">
          {STEPS.map((s, i) => (
            <li key={s.kw} className={`flex gap-3 rounded-xl border p-3 transition-all duration-500 ${
              i === step ? "border-brand-300 bg-brand-50 shadow-md dark:border-brand-500/40 dark:bg-brand-500/10" : i < step ? "border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-500/5" : "border-slate-200 opacity-50 dark:border-white/10"}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${i <= step ? "bg-gradient-to-br from-brand-500 to-fuchsia-500 text-white" : "bg-slate-100 text-slate-500 dark:bg-white/10"}`}>{i + 1}</span>
              <div>
                <p className="font-mono text-sm font-semibold">{s.kw}</p>
                {i <= step && <p className="animate-fade-up text-sm text-slate-600 dark:text-slate-400">{tr(s.text[0], s.text[1])}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
