"use client";
import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { Rich } from "@/components/Rich";
import { SqlRunner } from "@/components/SqlRunner";
import { highlight } from "@/components/SqlEditor";
import { IconBulb, IconCheck, IconEye } from "@/components/Icons";
import { useLang } from "@/lib/i18n";
import { localizeLesson } from "@/lib/lessons";

export function LessonView({ idx }: { idx: number }) {
  const { lang, tr } = useLang();
  const l = localizeLesson(LESSONS[idx], lang);
  const prev = LESSONS[idx - 1] && localizeLesson(LESSONS[idx - 1], lang);
  const next = LESSONS[idx + 1] && localizeLesson(LESSONS[idx + 1], lang);
  const { progress, markLesson } = useProgress();
  const done = progress.lessons.includes(l.id);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/lektionen" className="text-sm text-slate-500 hover:text-brand-600">← {tr("Alle Lektionen", "All lessons")}</Link>
      <div className="animate-fade-up mt-4">
        <p className="text-sm font-semibold text-brand-600 dark:text-brand-300">{tr("Lektion", "Lesson")} {idx + 1} {tr("von", "of")} {LESSONS.length} · {l.levelLabel}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{l.title}</h1>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div className="h-full bg-gradient-to-r from-brand-500 to-fuchsia-500" style={{ width: `${((idx + 1) / LESSONS.length) * 100}%` }} />
        </div>
      </div>

      <section className="prose-de mt-8 space-y-4">
        {l.theorie.map((t, i) => <p key={i}><Rich text={t} /></p>)}
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">{tr("Syntax", "Syntax")}</h2>
        <pre translate="no" className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 font-mono text-[13.5px] leading-6 dark:border-white/10 dark:bg-[#0a0c16]" dangerouslySetInnerHTML={{ __html: highlight(l.syntax) }} />
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">{tr("Live ausprobieren", "Try it live")}</h2>
        <SqlRunner key={l.id} initial={l.beispiel} rows={Math.min(8, l.beispiel.split("\n").length + 1)} />
      </section>

      <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 dark:border-amber-500/20 dark:from-amber-500/10 dark:to-orange-500/5">
        <IconBulb className="mt-0.5 shrink-0 text-amber-500" width={22} height={22} />
        <div>
          <p className="font-semibold text-amber-900 dark:text-amber-200">{tr("Merke für die Prüfung", "Remember for the exam")}</p>
          <p className="mt-1 text-sm leading-6 text-amber-800 dark:text-amber-100/80">{l.merke}</p>
        </div>
      </div>

      {l.visual && (
        <Link href={l.visual.href} className="mt-4 flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm font-semibold text-brand-700 transition hover:bg-brand-100 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-200">
          <IconEye /> {l.visualLabel} →
        </Link>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
        {prev ? <Link href={`/lektionen/${prev.id}`} className="btn-ghost">← {prev.title}</Link> : <span />}
        <div className="flex gap-3">
          <button onClick={() => markLesson(l.id)} className={done ? "btn-ghost text-emerald-600 dark:text-emerald-400" : "btn-ghost"}>
            <IconCheck width={16} /> {done ? tr("Abgeschlossen", "Completed") : tr("Als erledigt markieren", "Mark as done")}
          </button>
          {next && <Link href={`/lektionen/${next.id}`} onClick={() => markLesson(l.id)} className="btn-primary">{tr("Weiter", "Next")}: {next.title} →</Link>}
        </div>
      </div>
    </article>
  );
}
