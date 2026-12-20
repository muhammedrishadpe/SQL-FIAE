"use client";
import { useEffect, useState } from "react";
import { useDb } from "@/lib/useDb";
import { runSql, type RunResult } from "@/lib/sql";
import { SqlEditor } from "@/components/SqlEditor";
import { ResultTable } from "@/components/ResultTable";
import { PageHeader } from "@/components/PageHeader";
import { IconDb, IconKey, IconPlay, IconReset } from "@/components/Icons";
import { AiHelper } from "@/components/AiHelper";
import { DbStatus } from "@/components/SqlRunner";
import { useLang } from "@/lib/i18n";

const EXAMPLES = [
  { label: "Alle Kunden", en: "All customers", sql: "SELECT * FROM kunde;" },
  { label: "WHERE + ORDER BY", en: "WHERE + ORDER BY", sql: "SELECT vorname, nachname, gehalt\nFROM mitarbeiter\nWHERE gehalt >= 4000\nORDER BY gehalt DESC;" },
  { label: "GROUP BY", en: "GROUP BY", sql: "SELECT kategorie, COUNT(*) AS anzahl, SUM(bestand) AS lager\nFROM artikel\nGROUP BY kategorie;" },
  { label: "INNER JOIN", en: "INNER JOIN", sql: "SELECT m.vorname, m.nachname, a.name AS abteilung\nFROM mitarbeiter m\nINNER JOIN abteilung a ON a.abteilung_id = m.abteilung_id;" },
  { label: "3-Tabellen-JOIN", en: "3-table JOIN", sql: "SELECT b.bestellung_id, k.nachname, a.bezeichnung, bp.menge\nFROM bestellung b\nJOIN kunde k ON k.kunde_id = b.kunde_id\nJOIN bestellposition bp ON bp.bestellung_id = b.bestellung_id\nJOIN artikel a ON a.artikel_id = bp.artikel_id\nORDER BY b.bestellung_id;" },
  { label: "Subquery", en: "Subquery", sql: "SELECT bezeichnung, preis\nFROM artikel\nWHERE preis > (SELECT AVG(preis) FROM artikel);" },
];

type Table = { name: string; cols: { name: string; type: string; pk: boolean; fk: boolean }[]; count: number };

export default function Playground() {
  const { db, ready, error, reset, version } = useDb();
  const { lang, tr } = useLang();
  const [sql, setSql] = useState(EXAMPLES[0].sql);
  const [res, setRes] = useState<RunResult | null>(null);
  const [tables, setTables] = useState<Table[]>([]);

  const loadSchema = () => {
    if (!db) return;
    const names = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")[0]?.values.map((v) => String(v[0])) ?? [];
    setTables(names.map((name) => {
      const fks = new Set(db.exec(`SELECT "from" FROM pragma_foreign_key_list('${name.replace(/'/g, "''")}')`)[0]?.values.map((v) => String(v[0])) ?? []);
      const cols = db.exec(`SELECT name, type, pk FROM pragma_table_info('${name.replace(/'/g, "''")}')`)[0]?.values.map((v) => ({ name: String(v[0]), type: String(v[1]), pk: Number(v[2]) > 0, fk: fks.has(String(v[0])) })) ?? [];
      const count = Number(db.exec(`SELECT COUNT(*) FROM "${name.replace(/"/g, '""')}"`)[0].values[0][0]);
      return { name, cols, count };
    }));
  };

  useEffect(() => { if (ready) { loadSchema(); setRes(null); } }, [ready, version]);

  const run = (q = sql) => {
    if (!db) return;
    setRes(runSql(db, q, lang));
    loadSchema();
  };

  return (
    <>
      <PageHeader eyebrow={tr("Echtes SQLite im Browser", "Real SQLite in your browser")} title={tr("SQL-Playground", "SQL playground")}>
        {tr("Schreibe beliebige SQL-Befehle – auch INSERT, UPDATE, DELETE oder CREATE. Nichts kann kaputtgehen: „Datenbank zurücksetzen“ stellt alles wieder her.", "Write any SQL you like – including INSERT, UPDATE, DELETE or CREATE. Nothing can break: “Reset database” restores everything.")}
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((e) => (
              <button key={e.label} onClick={() => { setSql(e.sql); run(e.sql); }}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-brand-300">
                {tr(e.label, e.en)}
              </button>
            ))}
          </div>
          <div className="card space-y-3 p-4">
            <SqlEditor value={sql} onChange={setSql} onRun={() => run()} rows={9} />
            <div className="flex flex-wrap items-center gap-2">
              <button className="btn-primary" onClick={() => run()} disabled={!ready}><IconPlay width={14} /> {tr("Ausführen", "Run")}</button>
              <button className="btn-ghost" onClick={() => reset()}><IconReset width={14} /> {tr("Datenbank zurücksetzen", "Reset database")}</button>
              <span className="ml-auto hidden text-xs text-slate-400 sm:block"><span className="kbd">{tr("Strg", "Ctrl")}</span> + <span className="kbd">Enter</span> {tr("zum Ausführen", "to run")}</span>
            </div>
          </div>

          <DbStatus ready={ready} error={error} />
          {res && !res.ok && (
            <div className="animate-pop rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"><b>{tr("Fehler:", "Error:")}</b> {res.error}</div>
          )}
          {res?.ok && (
            <div className="space-y-4">
              {res.results.length === 0 && (
                <div className="animate-pop rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  ✓ {tr("Erfolgreich ausgeführt", "Done")} · {res.changes} {tr("Zeile(n) betroffen", "row(s) affected")} · {res.ms.toFixed(1)} ms
                </div>
              )}
              {res.results.map((r, i) => (
                <div key={i} className="space-y-2">
                  <ResultTable result={r} maxHeight={420} />
                  <p className="text-xs text-slate-500">{r.values.length} {tr("Zeile(n)", "row(s)")} · {res.ms.toFixed(1)} ms</p>
                </div>
              ))}
            </div>
          )}

          <AiHelper
            actions={[
              { label: tr("Abfrage erklären", "Explain query"), prompt: () => tr(`Erkläre Schritt für Schritt, was diese SQL-Abfrage macht:\n\n${sql}`, `Explain step by step what this SQL query does:\n\n${sql}`) },
              ...(res && !res.ok
                ? [{ label: tr("Fehler erklären", "Explain error"), prompt: () => tr(`Diese SQL-Abfrage erzeugt einen Fehler.\n\nAbfrage:\n${sql}\n\nFehlermeldung: ${res.error}\n\nErkläre, was falsch ist und wie man es korrigiert.`, `This SQL query causes an error.\n\nQuery:\n${sql}\n\nError message: ${res.error}\n\nExplain what is wrong and how to fix it.`) }]
                : []),
            ]}
            note={tr("Auch eine KI irrt sich mal. Prüfe Antworten immer im Editor nach.", "AI can be wrong too. Always check answers in the editor.")}
          />
        </div>

        <aside className="space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold"><IconDb width={16} /> Schema</h2>
          {tables.map((t) => (
            <details key={t.name} className="card group overflow-hidden" open={t.name === "kunde"}>
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold">
                <span className="font-mono">{t.name}</span>
                <span className="rounded-full bg-slate-100 px-2 text-[11px] font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">{t.count}</span>
              </summary>
              <ul className="border-t border-slate-100 px-4 py-2 dark:border-white/5">
                {t.cols.map((c) => (
                  <li key={c.name} className="flex items-center gap-2 py-0.5 font-mono text-xs">
                    {c.pk ? <IconKey width={12} className="text-amber-500" /> : c.fk ? <span className="text-[10px] font-bold text-sky-500">FK</span> : <span className="w-3" />}
                    <span>{c.name}</span>
                    <span className="ml-auto text-slate-400">{c.type}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => { const q = `SELECT * FROM ${t.name};`; setSql(q); run(q); }} className="w-full border-t border-slate-100 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50 dark:border-white/5 dark:text-brand-300 dark:hover:bg-brand-500/10">
                {tr("Inhalt anzeigen", "Show contents")}
              </button>
            </details>
          ))}
        </aside>
      </div>
    </>
  );
}
