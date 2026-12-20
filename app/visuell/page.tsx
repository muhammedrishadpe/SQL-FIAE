"use client";
import { useLang } from "@/lib/i18n";
import { PageHeader } from "@/components/PageHeader";
import { ExecutionOrder } from "@/components/visual/ExecutionOrder";
import { SelectWhere } from "@/components/visual/SelectWhere";
import { GroupBy } from "@/components/visual/GroupBy";
import { Joins } from "@/components/visual/Joins";
import { ErDiagram } from "@/components/visual/ErDiagram";

const SECTIONS = [
  { id: "select", title: ["SELECT & WHERE", "SELECT & WHERE"], sub: ["Spalten auswählen und Zeilen filtern – live.", "Choose columns and filter rows – live."], C: SelectWhere },
  { id: "order", title: ["Ausführungsreihenfolge", "Execution order"], sub: ["Warum WHERE kein COUNT kennt und ORDER BY Aliase schon.", "Why WHERE doesn't know COUNT but ORDER BY knows aliases."], C: ExecutionOrder },
  { id: "group", title: ["GROUP BY & HAVING", "GROUP BY & HAVING"], sub: ["Aus vielen Zeilen werden Gruppen – und aus Gruppen eine Zeile.", "Many rows become groups – and each group becomes one row."], C: GroupBy },
  { id: "join", title: ["JOINs", "JOINs"], sub: ["INNER vs. LEFT JOIN – mit Venn-Diagramm und Live-Ergebnis.", "INNER vs. LEFT JOIN – with a Venn diagram and live result."], C: Joins },
  { id: "er", title: ["Beziehungen & Schlüssel", "Relationships & keys"], sub: ["Das ER-Modell unserer Beispieldatenbank.", "The ER model of our sample database."], C: ErDiagram },
];

export default function Visuell() {
  const { tr } = useLang();
  return (
    <>
      <PageHeader eyebrow={tr("Interaktiv", "Interactive")} title={tr("SQL visuell verstehen", "Understand SQL visually")}>
        {tr("Klicke, ziehe und spiele die Animationen ab. Alle Daten stammen aus derselben Beispieldatenbank wie im Playground.", "Click, drag and play the animations. All data comes from the same sample database as the playground.")}
      </PageHeader>
      <nav className="sticky top-14 z-20 -mx-2 mb-8 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white/80 p-2 backdrop-blur lg:top-4 dark:border-white/10 dark:bg-[#0d1020]/80">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap rounded-xl px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700 dark:text-slate-300 dark:hover:bg-brand-500/10 dark:hover:text-brand-200">{tr(s.title[0], s.title[1])}</a>
        ))}
      </nav>
      <div className="space-y-10">
        {SECTIONS.map(({ id, title, sub, C }, i) => (
          <section key={id} id={id} className="card scroll-mt-24 p-6 sm:p-8">
            <div className="mb-6 flex items-start gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 font-bold text-white shadow-lg shadow-brand-500/25">{i + 1}</span>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{tr(title[0], title[1])}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{tr(sub[0], sub[1])}</p>
              </div>
            </div>
            <C />
          </section>
        ))}
      </div>
    </>
  );
}
