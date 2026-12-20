"use client";
import { useState } from "react";
import { EXERCISES, localizeExercise } from "@/lib/exercises";
import { useLang } from "@/lib/i18n";
import { grade, type Grade } from "@/lib/grader";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/PageHeader";
import { SqlEditor, highlight } from "@/components/SqlEditor";
import { ResultTable } from "@/components/ResultTable";
import { IconCheck, IconX } from "@/components/Icons";
import { SCHEMA_OVERVIEW } from "@/lib/seed";
import { AiHelper } from "@/components/AiHelper";

export default function Pruefung() {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, Grade>>({});
  const [busy, setBusy] = useState(false);
  const { progress, markExercise } = useProgress();
  const { lang, tr } = useLang();
  const list = EXERCISES.map((e) => localizeExercise(e, lang));
  const ex = list[idx];
  const g = grades[ex.id];

  const submit = async () => {
    setBusy(true);
    try {
      const res = await grade(ex, answers[ex.id] ?? "", lang);
      setGrades((s) => ({ ...s, [ex.id]: res }));
      markExercise(ex.id, res.correct);
    } catch (e) {
      setGrades((s) => ({ ...s, [ex.id]: { correct: false, hints: [], error: tr(`SQLite konnte nicht starten (${(e as Error).message}). Bitte Seite neu laden.`, `SQLite could not start (${(e as Error).message}). Please reload the page.`) } }));
    }
    setBusy(false);
  };

  return (
    <>
      <PageHeader eyebrow={tr("Prüfungsmodus · ohne Autovervollständigung", "Exam mode · no autocomplete")} title={tr("IHK-Prüfungsaufgaben", "IHK exam tasks")}>
        {tr("Wie in der AP2: Lies die Situation, schreibe die vollständige SQL-Anweisung selbst. Nach dem Abgeben vergleicht SQLite dein Ergebnis mit der Musterlösung.", "Like in the AP2 exam: read the situation and write the complete SQL statement yourself. After you submit, SQLite compares your result with the model answer.")}
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-1.5">
          {list.map((e, i) => {
            const solved = progress.exercises[e.id];
            const tried = grades[e.id];
            return (
              <button key={e.id} onClick={() => setIdx(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${i === idx ? "border-brand-300 bg-white shadow-md dark:border-brand-500/40 dark:bg-white/5" : "border-transparent hover:bg-white dark:hover:bg-white/5"}`}>
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${solved ? "bg-emerald-500 text-white" : tried ? "bg-rose-500 text-white" : "bg-slate-200 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}>
                  {solved ? <IconCheck width={14} /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{e.titel}</span>
                  <span className="block truncate text-xs text-slate-500">{e.thema} · {e.punkte} {tr("P.", "pts")}</span>
                </span>
              </button>
            );
          })}
        </aside>

        <div key={ex.id} className="animate-fade-up min-w-0 space-y-5">
          <div className="card p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-brand-700 dark:text-brand-300">{tr("Aufgabe", "Task")} {idx + 1}</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 dark:bg-white/10 dark:text-slate-300">{ex.thema}</span>
              <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-700 dark:text-amber-300">{ex.punkte} {tr("Punkte", "points")}</span>
            </div>
            <h2 className="mt-3 text-xl font-bold">{ex.titel}</h2>
            <p className="mt-2 leading-7 text-slate-700 dark:text-slate-300">{ex.aufgabe}</p>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-medium text-brand-600 dark:text-brand-300">{tr("Tabellenstruktur anzeigen", "Show table structure")}</summary>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {SCHEMA_OVERVIEW.map((t) => (
                  <div key={t.table} className="rounded-lg border border-slate-200 p-2.5 font-mono text-xs dark:border-white/10">
                    <b>{t.table}</b>({t.cols.join(", ")})
                  </div>
                ))}
              </div>
            </details>
          </div>

          <div className="card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{tr("Deine Lösung", "Your answer")}</p>
              <p className="text-xs text-slate-400">{tr("Keine Hervorhebung, keine Vorschläge – wie auf Papier", "No highlighting, no suggestions – like on paper")}</p>
            </div>
            <SqlEditor plain rows={7} value={answers[ex.id] ?? ""} onChange={(v) => setAnswers((s) => ({ ...s, [ex.id]: v }))} onRun={submit} placeholder="SELECT …" />
            <div className="flex flex-wrap gap-2">
              <button className="btn-primary" onClick={submit} disabled={busy}>{busy ? tr("Wird geprüft …", "Checking …") : tr("Abgeben & korrigieren", "Submit & check")}</button>
              {idx < list.length - 1 && <button className="btn-ghost" onClick={() => setIdx(idx + 1)}>{tr("Nächste Aufgabe", "Next task")} →</button>}
            </div>
          </div>

          {g && (
            <div className="animate-pop space-y-4">
              <div className={`flex items-start gap-3 rounded-2xl border p-5 ${g.correct ? "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10" : "border-rose-200 bg-rose-50 dark:border-rose-500/30 dark:bg-rose-500/10"}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-white ${g.correct ? "bg-emerald-500" : "bg-rose-500"}`}>{g.correct ? <IconCheck /> : <IconX />}</span>
                <div>
                  <p className={`font-semibold ${g.correct ? "text-emerald-800 dark:text-emerald-200" : "text-rose-800 dark:text-rose-200"}`}>
                    {g.correct ? tr(`Richtig! ${ex.punkte} von ${ex.punkte} Punkten.`, `Correct! ${ex.punkte} of ${ex.punkte} points.`) : tr("Noch nicht richtig.", "Not quite right yet.")}
                  </p>
                  {g.error && <p className="mt-1 text-sm text-rose-700 dark:text-rose-300">{tr("SQL-Fehler", "SQL error")}: {g.error}</p>}
                  {g.hints.map((h) => <p key={h} className="mt-1 text-sm text-rose-700 dark:text-rose-300">• {h}</p>)}
                </div>
              </div>

              {!g.correct && g.user && g.expected && !ex.check && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{tr("Dein Ergebnis", "Your result")}</p><ResultTable result={g.user} maxHeight={260} /></div>
                  <div><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{tr("Erwartetes Ergebnis", "Expected result")}</p><ResultTable result={g.expected} maxHeight={260} /></div>
                </div>
              )}

              {!g.correct && (
                <AiHelper
                  actions={[
                    {
                      label: tr("Warum ist meine Lösung falsch?", "Why is my answer wrong?"),
                      prompt: () =>
                        tr(
                          `Prüfungsaufgabe: ${ex.aufgabe}\n\nMeine Lösung:\n${answers[ex.id] ?? ""}\n\n${g.error ? `Fehlermeldung: ${g.error}` : `Hinweise der Korrektur: ${g.hints.join(" ")}`}\n\nMusterlösung:\n${ex.loesung}\n\nErkläre mir kurz, worin sich meine Lösung von der Musterlösung unterscheidet und was ich mir merken sollte.`,
                          `Exam task: ${ex.aufgabe}\n\nMy answer:\n${answers[ex.id] ?? ""}\n\n${g.error ? `Error message: ${g.error}` : `Grading hints: ${g.hints.join(" ")}`}\n\nModel answer:\n${ex.loesung}\n\nBriefly explain how my answer differs from the model answer and what I should remember.`,
                        ),
                    },
                  ]}
                  note={tr("Auch eine KI irrt sich mal. Die Musterlösung unten ist verbindlich.", "AI can be wrong too. The model answer below is what counts.")}
                />
              )}

              <div className="card p-5">
                <p className="mb-2 text-sm font-semibold">{tr("Musterlösung", "Model answer")}</p>
                <pre translate="no" className="overflow-x-auto rounded-xl bg-slate-50 p-4 font-mono text-[13px] leading-6 dark:bg-[#0a0c16]" dangerouslySetInnerHTML={{ __html: highlight(ex.loesung) }} />
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><b>{tr("Erklärung", "Explanation")}:</b> {ex.erklaerung}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
