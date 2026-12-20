"use client";
import { useState } from "react";
import { highlight } from "../SqlEditor";
import { useLang } from "@/lib/i18n";

const KUNDEN = [[1, "Lena Koch"], [2, "Max Richter"], [3, "Sofia Klein"], [4, "Tim Wolf"], [5, "Mia Neumann"]] as const;
const BEST = [[1, 1, "2024-01-12"], [2, 1, "2024-02-03"], [3, 2, "2024-02-14"], [4, 3, "2024-03-01"], [5, 4, "2024-03-09"], [6, 2, "2024-04-22"]] as const;
type Mode = "INNER" | "LEFT";

function Venn({ mode }: { mode: Mode }) {
  return (
    <svg viewBox="0 0 200 120" className="h-28 w-48">
      <defs>
        <clipPath id="clipA"><circle cx="75" cy="60" r="45" /></clipPath>
      </defs>
      <circle cx="75" cy="60" r="45" className={`transition-all duration-500 ${mode === "LEFT" ? "fill-brand-500/70" : "fill-brand-500/10"}`} />
      <circle cx="125" cy="60" r="45" className="fill-fuchsia-500/10" />
      <circle cx="125" cy="60" r="45" clipPath="url(#clipA)" className="fill-brand-500/80" />
      <circle cx="75" cy="60" r="45" className="fill-none stroke-brand-500" strokeWidth="2" />
      <circle cx="125" cy="60" r="45" className="fill-none stroke-fuchsia-500" strokeWidth="2" />
      <text x="50" y="64" className="fill-current text-[11px] font-semibold">kunde</text>
      <text x="128" y="64" className="fill-current text-[11px] font-semibold">bestellung</text>
    </svg>
  );
}

export function Joins() {
  const [mode, setMode] = useState<Mode>("INNER");
  const [hover, setHover] = useState<number | null>(null);
  const { tr } = useLang();
  const result = KUNDEN.flatMap(([kid, name]) => {
    const m = BEST.filter((b) => b[1] === kid);
    if (m.length) return m.map((b) => ({ kid, name, bid: b[0] as number | null, datum: b[2] as string | null }));
    return mode === "LEFT" ? [{ kid, name, bid: null, datum: null }] : [];
  });
  const sql = `SELECT k.vorname, k.nachname, b.bestellung_id, b.datum\nFROM kunde k\n${mode} JOIN bestellung b ON b.kunde_id = k.kunde_id;`;
  const hl = (kid: number) => hover === kid ? "bg-brand-100 dark:bg-brand-500/20" : "";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-6">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-white/5">
          {(["INNER", "LEFT"] as Mode[]).map((m) => (
            <button key={m} onClick={() => setMode(m)} className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${mode === m ? "bg-white text-brand-600 shadow dark:bg-brand-500 dark:text-white" : "text-slate-500"}`}>{m} JOIN</button>
          ))}
        </div>
        <Venn mode={mode} />
        <p className="max-w-xs text-sm text-slate-600 dark:text-slate-400">
          {mode === "INNER" ? tr("Nur Kunden MIT Bestellung. Mia hat keine → fällt raus.", "Only customers WITH an order. Mia has none → she drops out.") : tr("ALLE Kunden. Mia hat keine Bestellung → Bestellspalten werden NULL.", "ALL customers. Mia has no order → the order columns become NULL.")}
        </p>
      </div>
      <pre translate="no" className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-[13px] leading-6 dark:border-white/10 dark:bg-[#0a0c16]" dangerouslySetInnerHTML={{ __html: highlight(sql) }} />
      <p className="text-xs text-slate-500">{tr("Tipp: Tippe auf einen Kunden (oder fahre mit der Maus drüber) – passende Bestellungen und Ergebniszeilen leuchten auf.", "Tip: tap a customer (or hover with the mouse) – matching orders and result rows light up.")}</p>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1.4fr]">
        <MiniTable title="kunde" head={["kunde_id PK", "name"]}>
          {KUNDEN.map(([id, n]) => (
            <tr key={id} onMouseEnter={() => setHover(id)} onMouseLeave={() => setHover(null)} onClick={() => setHover((h) => (h === id ? null : id))} className={`cursor-pointer border-t border-slate-100 transition dark:border-white/5 ${hl(id)}`}>
              <td className="px-3 py-1.5 font-mono font-semibold text-brand-600 dark:text-brand-300">{id}</td><td className="px-3 py-1.5">{n}</td>
            </tr>
          ))}
        </MiniTable>
        <MiniTable title="bestellung" head={["bestellung_id", "kunde_id FK"]}>
          {BEST.map(([bid, kid]) => (
            <tr key={bid} className={`border-t border-slate-100 transition dark:border-white/5 ${hl(kid)}`}>
              <td className="px-3 py-1.5 font-mono">{bid}</td><td className="px-3 py-1.5 font-mono font-semibold text-fuchsia-600 dark:text-fuchsia-300">{kid}</td>
            </tr>
          ))}
        </MiniTable>
        <MiniTable title={tr(`Ergebnis · ${result.length} Zeilen`, `Result · ${result.length} rows`)} head={["name", "bestellung_id", "datum"]} accent>
          {result.map((r) => (
            <tr key={`${mode}-${r.kid}-${r.bid}`} className={`animate-fade-up border-t border-slate-100 transition dark:border-white/5 ${hl(r.kid)}`}>
              <td className="px-3 py-1.5">{r.name}</td>
              {[r.bid, r.datum].map((v, i) => (
                <td key={i} className="px-3 py-1.5 font-mono">{v ?? <span className="rounded bg-rose-100 px-1.5 text-[11px] font-semibold text-rose-600 dark:bg-rose-500/20 dark:text-rose-300">NULL</span>}</td>
              ))}
            </tr>
          ))}
        </MiniTable>
      </div>
    </div>
  );
}

function MiniTable({ title, head, children, accent }: { title: string; head: string[]; children: React.ReactNode; accent?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border ${accent ? "border-brand-300 dark:border-brand-500/40" : "border-slate-200 dark:border-white/10"}`}>
      <p className={`px-3 py-2 font-mono text-xs font-bold ${accent ? "bg-brand-500 text-white" : "bg-slate-100 dark:bg-[#151a2e]"}`}>{title}</p>
      <table className="w-full text-left text-[13px]">
        <thead><tr>{head.map((h) => <th key={h} className="px-3 py-1 font-mono text-[10px] uppercase text-slate-400">{h}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
