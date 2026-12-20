"use client";
import { useState } from "react";
import { useDb } from "@/lib/useDb";
import { runSql, type RunResult } from "@/lib/sql";
import { SqlEditor } from "./SqlEditor";
import { ResultTable } from "./ResultTable";
import { IconPlay, IconReset } from "./Icons";
import { useLang } from "@/lib/i18n";

export function DbStatus({ ready, error }: { ready: boolean; error: string | null }) {
  const { tr } = useLang();
  if (error)
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
        <b>{tr("SQLite konnte nicht starten:", "SQLite could not start:")}</b> {error}. {tr("Bitte Seite neu laden. Wenn das nicht hilft: Werbeblocker für diese Seite ausschalten oder einen anderen Browser testen.", "Please reload the page. If that doesn't help, turn off ad blockers for this site or try another browser.")}
      </div>
    );
  if (!ready) return <p className="animate-pulse text-xs text-slate-400">{tr("SQLite wird geladen …", "Loading SQLite …")}</p>;
  return null;
}

export function ResultView({ res }: { res: RunResult | null }) {
  const { tr } = useLang();
  if (!res) return null;
  if (!res.ok)
    return (
      <div className="animate-pop rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
        <b>{tr("Fehler:", "Error:")}</b> {res.error}
      </div>
    );
  if (res.results.length === 0)
    return (
      <div className="animate-pop rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
        ✓ {tr("Ausgeführt", "Done")} · {res.changes} {tr("Zeile(n) betroffen", "row(s) affected")} · {res.ms.toFixed(1)} ms
      </div>
    );
  const last = res.results[res.results.length - 1];
  return (
    <div className="space-y-2">
      <ResultTable result={last} />
      <p className="text-xs text-slate-500">{last.values.length} {tr("Zeile(n)", "row(s)")} · {res.ms.toFixed(1)} ms</p>
    </div>
  );
}

export function SqlRunner({ initial, rows = 4 }: { initial: string; rows?: number }) {
  const { db, ready, error, reset } = useDb();
  const [sql, setSql] = useState(initial);
  const [res, setRes] = useState<RunResult | null>(null);
  const { lang, tr } = useLang();
  const run = () => db && setRes(runSql(db, sql, lang));
  return (
    <div className="card space-y-3 p-4">
      <SqlEditor value={sql} onChange={setSql} onRun={run} rows={rows} />
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-primary" onClick={run} disabled={!ready}><IconPlay width={14} /> {tr("Ausführen", "Run")}</button>
        <button className="btn-ghost" onClick={() => { reset(); setSql(initial); setRes(null); }}><IconReset width={14} /> {tr("Zurücksetzen", "Reset")}</button>
        <span className="ml-auto hidden text-xs text-slate-400 sm:block"><span className="kbd">{tr("Strg", "Ctrl")}</span> + <span className="kbd">Enter</span></span>
      </div>
      <DbStatus ready={ready} error={error} />
      <ResultView res={res} />
    </div>
  );
}
