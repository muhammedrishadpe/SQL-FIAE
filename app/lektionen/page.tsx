"use client";
import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { PageHeader } from "@/components/PageHeader";
import { IconCheck } from "@/components/Icons";
import { useLang } from "@/lib/i18n";
import { localizeLesson } from "@/lib/lessons";

const LEVEL_STYLE = {
  Einsteiger: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Grundlagen: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  Fortgeschritten: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
};

export default function Lektionen() {
  const { progress } = useProgress();
  const { lang, tr } = useLang();
  return (
    <>
      <PageHeader eyebrow={tr("Lernpfad", "Learning path")} title={tr("SQL Schritt für Schritt", "SQL step by step")}>
        {tr("Arbeite die Lektionen der Reihe nach durch. Jede Lektion hat Theorie, Syntax, ein Live-Beispiel und einen Merksatz für die Prüfung.", "Work through the lessons in order. Each lesson has theory, syntax, a live example and a key takeaway for the exam.")}
      </PageHeader>
      <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-gradient-to-b before:from-brand-400 before:to-fuchsia-400/20">
        {LESSONS.map((raw, i) => {
          const l = localizeLesson(raw, lang);
          const done = progress.lessons.includes(l.id);
          return (
            <li key={l.id} className="animate-fade-up" style={{ animationDelay: `${i * 35}ms` }}>
              <Link href={`/lektionen/${l.id}`} className="card group relative flex items-center gap-4 p-4 pl-3 transition hover:border-brand-300 hover:shadow-lg dark:hover:border-brand-500/40">
                <span className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold ring-4 ring-slate-50 dark:ring-[#0b0d17] ${done ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white" : "bg-white text-slate-500 border border-slate-200 dark:bg-[#151a2e] dark:border-white/10 dark:text-slate-300"}`}>
                  {done ? <IconCheck /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-300">{l.title}</h3>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${LEVEL_STYLE[l.level]}`}>{l.levelLabel}</span>
                  </div>
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">{l.kurz}</p>
                </div>
                <span className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-500">→</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
