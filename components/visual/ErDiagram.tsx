"use client";
import { useState } from "react";
import { SCHEMA_OVERVIEW } from "@/lib/seed";
import { useLang } from "@/lib/i18n";

const POS: Record<string, [number, number]> = {
  abteilung: [20, 20], mitarbeiter: [20, 250], kunde: [330, 20], bestellung: [330, 250], artikel: [640, 20], bestellposition: [640, 250],
};
const W = 230, HEAD = 34, ROW = 22;
const h = (t: string) => HEAD + SCHEMA_OVERVIEW.find((s) => s.table === t)!.cols.length * ROW + 10;

const RELS = [
  { id: "r1", from: "abteilung", to: "mitarbeiter", d: `M135 ${20 + h("abteilung")} V250`, l1: [143, 20 + h("abteilung") + 16], ln: [143, 242], text: ["Eine Abteilung hat viele Mitarbeiter (1:n). FK abteilung_id steht in mitarbeiter.", "One department has many employees (1:n). The FK abteilung_id is in mitarbeiter."] },
  { id: "r2", from: "kunde", to: "bestellung", d: `M445 ${20 + h("kunde")} V250`, l1: [453, 20 + h("kunde") + 16], ln: [453, 242], text: ["Ein Kunde gibt viele Bestellungen auf (1:n). FK kunde_id steht in bestellung.", "One customer places many orders (1:n). The FK kunde_id is in bestellung."] },
  { id: "r3", from: "bestellung", to: "bestellposition", d: "M560 296 H640", l1: [566, 290], ln: [626, 290], text: ["Eine Bestellung hat viele Positionen (1:n).", "One order has many order lines (1:n)."] },
  { id: "r4", from: "artikel", to: "bestellposition", d: `M755 ${20 + h("artikel")} V250`, l1: [763, 20 + h("artikel") + 16], ln: [763, 242], text: ["Ein Artikel kommt in vielen Positionen vor (1:n). Zusammen: bestellung ↔ artikel ist n:m – aufgelöst durch die Zwischentabelle bestellposition.", "One product appears in many order lines (1:n). Together: bestellung ↔ artikel is n:m – resolved by the junction table bestellposition."] },
];

export function ErDiagram() {
  const [active, setActive] = useState("r4");
  const { tr } = useLang();
  const rel = RELS.find((r) => r.id === active)!;
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white/60 p-2 dark:border-white/10 dark:bg-[#0a0c16]">
        <svg viewBox="0 0 890 450" className="min-w-[700px]">
          {RELS.map((r) => (
            <g key={r.id} onClick={() => setActive(r.id)} className="cursor-pointer">
              <path d={r.d} strokeWidth={14} stroke="transparent" fill="none" />
              <path d={r.d} fill="none" strokeWidth={active === r.id ? 3 : 2} strokeDasharray="6 6"
                className={`animate-flow ${active === r.id ? "stroke-brand-500" : "stroke-slate-300 dark:stroke-slate-600"}`} />
              <text x={r.l1[0]} y={r.l1[1]} className="fill-brand-600 text-[13px] font-bold dark:fill-brand-300">1</text>
              <text x={r.ln[0]} y={r.ln[1]} className="fill-fuchsia-600 text-[13px] font-bold dark:fill-fuchsia-300">n</text>
            </g>
          ))}
          {SCHEMA_OVERVIEW.map(({ table, cols }) => {
            const [x, y] = POS[table];
            const on = rel.from === table || rel.to === table;
            return (
              <g key={table} transform={`translate(${x} ${y})`}>
                <rect width={W} height={h(table)} rx={14} className={`transition-all ${on ? "fill-white stroke-brand-400 dark:fill-[#161a33]" : "fill-white stroke-slate-200 dark:fill-[#11142a] dark:stroke-white/10"}`} strokeWidth={on ? 2 : 1} />
                <path d={`M0 14 a14 14 0 0 1 14 -14 h${W - 28} a14 14 0 0 1 14 14 v${HEAD - 14} h-${W} z`} className={on ? "fill-brand-500" : "fill-slate-100 dark:fill-white/5"} />
                <text x={14} y={22} className={`font-mono text-[13px] font-bold ${on ? "fill-white" : "fill-slate-700 dark:fill-slate-200"}`}>{table}</text>
                {cols.map((c, i) => {
                  const [name, key] = c.split(" ");
                  return (
                    <g key={c} transform={`translate(14 ${HEAD + 16 + i * ROW})`}>
                      <text className="fill-slate-600 font-mono text-[12px] dark:fill-slate-300">{name}</text>
                      {key && <text x={W - 28} textAnchor="end" className={`font-mono text-[10px] font-bold ${key.startsWith("PK") ? "fill-amber-500" : "fill-sky-500"}`}>{key}</text>}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
      <div key={active} className="animate-fade-up rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-brand-900 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-100">
        <b>{rel.from} → {rel.to}:</b> {tr(rel.text[0], rel.text[1])}
      </div>
      <p className="text-xs text-slate-500">{tr("Klicke auf eine Linie, um die Beziehung zu erklären.", "Click a line to explain the relationship.")} <span className="font-bold text-amber-500">PK</span> = {tr("Primärschlüssel", "primary key")}, <span className="font-bold text-sky-500">FK</span> = {tr("Fremdschlüssel", "foreign key")}.</p>
    </div>
  );
}
