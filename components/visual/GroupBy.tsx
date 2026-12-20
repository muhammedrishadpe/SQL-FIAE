"use client";
import { useState } from "react";
import { highlight } from "../SqlEditor";
import { useLang } from "@/lib/i18n";

const ARTIKEL: [string, string, number][] = [
  ["Laptop Pro 14", "Hardware", 1299], ["USB-C Dock", "Hardware", 149.9], ["Monitor 27\"", "Hardware", 329],
  ["Office Lizenz", "Software", 99], ["Antivirus 1 Jahr", "Software", 39.99], ["Tastatur", "Zubehör", 59.9], ["Maus", "Zubehör", 24.9],
];
const SHUFFLED = [0, 3, 5, 1, 4, 6, 2].map((i) => ARTIKEL[i]);
const COLORS: Record<string, string> = {
  Hardware: "border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200",
  Software: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-800 dark:border-fuchsia-500/40 dark:bg-fuchsia-500/10 dark:text-fuchsia-200",
  Zubehör: "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200",
};
const CATS = ["Hardware", "Software", "Zubehör"];
const LABELS = {
  de: ["1 · Ausgangstabelle", "2 · Gruppen bilden (GROUP BY kategorie)", "3 · Pro Gruppe aggregieren", "4 · HAVING AVG(preis) > 100"],
  en: ["1 · Source table", "2 · Build groups (GROUP BY kategorie)", "3 · Aggregate per group", "4 · HAVING AVG(preis) > 100"],
};
const NOTES = {
  de: ["7 Zeilen, ungeordnet.", "Zeilen mit gleicher Kategorie landen in derselben Gruppe.", "Jede Gruppe wird zu genau EINER Ergebniszeile zusammengefasst.", "HAVING filtert ganze Gruppen – Software (Ø 69,50 €) und Zubehör (Ø 42,40 €) fliegen raus."],
  en: ["7 rows, unordered.", "Rows with the same category end up in the same group.", "Each group is combined into exactly ONE result row.", "HAVING filters whole groups – Software (avg 69.50 €) and Zubehör (avg 42.40 €) drop out."],
};

export function GroupBy() {
  const [step, setStep] = useState(0);
  const { lang, tr } = useLang();
  const sql = `SELECT kategorie, COUNT(*) AS anzahl, ROUND(AVG(preis),2) AS schnitt\nFROM artikel\nGROUP BY kategorie${step === 3 ? "\nHAVING AVG(preis) > 100" : ""};`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {LABELS[lang].map((l, i) => (
          <button key={l} onClick={() => setStep(i)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${step === i ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300"}`}>{l}</button>
        ))}
      </div>
      <pre translate="no" className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-[13px] leading-6 dark:border-white/10 dark:bg-[#0a0c16]" dangerouslySetInnerHTML={{ __html: highlight(sql) }} />

      {step === 0 && (
        <div key="s0" className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {SHUFFLED.map(([n, k, p], i) => (
            <div key={n} className={`animate-pop rounded-xl border px-3 py-2 text-sm ${COLORS[k]}`} style={{ animationDelay: `${i * 50}ms` }}>
              <p className="font-semibold">{n}</p><p className="font-mono text-xs opacity-80">{k} · {p.toFixed(2)} €</p>
            </div>
          ))}
        </div>
      )}

      {step >= 1 && (
        <div key={"s" + Math.min(step, 2)} className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CATS.map((k, gi) => {
            const items = ARTIKEL.filter((a) => a[1] === k);
            const avg = items.reduce((s, a) => s + a[2], 0) / items.length;
            const out = step === 3 && avg <= 100;
            return (
              <div key={k} className={`animate-pop rounded-2xl border-2 border-dashed p-3 transition-all duration-500 ${COLORS[k]} ${out ? "scale-95 opacity-25 grayscale" : ""}`} style={{ animationDelay: `${gi * 120}ms` }}>
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider">{k}</p>
                {step === 1 ? (
                  <div className="space-y-1.5">
                    {items.map(([n, , p], i) => (
                      <div key={n} className="animate-fade-up rounded-lg bg-white/70 px-2.5 py-1.5 text-xs dark:bg-black/20" style={{ animationDelay: `${gi * 120 + i * 80}ms` }}>
                        {n} <span className="float-right font-mono">{p.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="animate-pop grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-lg bg-white/70 p-2 dark:bg-black/20"><p className="text-[10px] uppercase opacity-70">COUNT(*)</p><p className="text-2xl font-bold">{items.length}</p></div>
                    <div className="rounded-lg bg-white/70 p-2 dark:bg-black/20"><p className="text-[10px] uppercase opacity-70">AVG(preis)</p><p className="text-lg font-bold">{avg.toFixed(2)}</p></div>
                  </div>
                )}
                {out && <p className="mt-2 text-center text-xs font-semibold">✗ {tr("fällt durch HAVING raus", "removed by HAVING")}</p>}
              </div>
            );
          })}
        </div>
      )}
      <p className="text-sm text-slate-500">
        {NOTES[lang][step]}
      </p>
    </div>
  );
}
