"use client";
import Link from "next/link";
import { LESSONS } from "@/lib/lessons";
import { EXERCISES } from "@/lib/exercises";
import { useProgress } from "@/lib/progress";
import { IconArrow, IconBook, IconEye, IconStack, IconTerminal, IconTrophy } from "@/components/Icons";
import { highlight } from "@/components/SqlEditor";
import { useLang } from "@/lib/i18n";
import { localizeLesson } from "@/lib/lessons";

const FEATURES = [
  { href: "/lektionen", icon: IconBook, title: ["14 Lektionen", "14 lessons"], text: ["Von CREATE bis Unterabfragen – in einfachem Deutsch mit Live-Beispielen.", "From CREATE to subqueries – in simple words with live examples."], color: "from-sky-500 to-brand-500" },
  { href: "/visuell", icon: IconEye, title: ["Visuell lernen", "Visual learning"], text: ["Animierte Erklärungen zu WHERE, GROUP BY, JOINs und Ausführungsreihenfolge.", "Animated explanations of WHERE, GROUP BY, JOINs and execution order."], color: "from-brand-500 to-fuchsia-500" },
  { href: "/playground", icon: IconTerminal, title: ["SQL-Playground", "SQL playground"], text: ["Echtes SQLite im Browser. Ausprobieren, Fehler machen, zurücksetzen.", "Real SQLite in your browser. Try things, make mistakes, reset."], color: "from-emerald-500 to-teal-500" },
  { href: "/pruefung", icon: IconTrophy, title: ["IHK-Prüfung", "IHK exam"], text: ["11 Prüfungsaufgaben ohne Autovervollständigung – mit Korrektur.", "11 exam tasks without autocomplete – with automatic grading."], color: "from-amber-500 to-orange-500" },
  { href: "/fullstack", icon: IconStack, title: ["Frontend → Datenbank", "Frontend → database"], text: ["Wie React, HTTP, API, SQL und JSON zusammenspielen – mit echtem CRUD.", "How React, HTTP, API, SQL and JSON work together – with a working CRUD demo."], color: "from-rose-500 to-pink-500" },
];

const DEMO = "SELECT k.nachname, COUNT(*) AS bestellungen\nFROM kunde k\nJOIN bestellung b ON b.kunde_id = k.kunde_id\nGROUP BY k.kunde_id\nHAVING COUNT(*) > 1;";

export default function Home() {
  const { progress, reset } = useProgress();
  const { lang, tr } = useLang();
  const nextLesson = LESSONS.find((l) => !progress.lessons.includes(l.id)) ?? LESSONS[0];
  const solved = Object.values(progress.exercises).filter(Boolean).length;
  const points = EXERCISES.filter((e) => progress.exercises[e.id]).reduce((s, e) => s + e.punkte, 0);
  const maxPoints = EXERCISES.reduce((s, e) => s + e.punkte, 0);

  return (
    <div className="space-y-10">
      <section className="animate-fade-up relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-brand-50 p-8 sm:p-10 dark:border-white/10 dark:from-[#12152a] dark:via-[#0f1224] dark:to-[#1b1640]">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> {tr("100 % kostenlos · läuft komplett im Browser", "100 % free · runs entirely in your browser")}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              {tr("SQL lernen für deine", "Learn SQL for your")}{" "}
              <span className="bg-gradient-to-r from-brand-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">{tr("FIAE-Prüfung", "FIAE exam")}</span>
            </h1>
            <p className="mt-4 max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
              {tr("Verstehen statt auswendig lernen: Lektionen, Animationen, ein echter SQLite-Editor und IHK-Aufgaben mit Korrektur.", "Understand instead of memorising: lessons, animations, a real SQLite editor and IHK exam tasks with grading.")}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/lektionen/${nextLesson.id}`} className="btn-primary px-5 py-3">
                {progress.lessons.length ? tr("Weiterlernen", "Continue") : tr("Jetzt starten", "Start now")}: {localizeLesson(nextLesson, lang).title} <IconArrow width={16} />
              </Link>
              <Link href="/playground" className="btn-ghost px-5 py-3">{tr("Playground öffnen", "Open playground")}</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0a0c16] p-1 shadow-2xl shadow-brand-900/30">
            <div className="flex items-center gap-1.5 px-3 py-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-xs text-slate-500">abfrage.sql</span>
            </div>
            <pre translate="no" className="dark overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6 text-slate-200" dangerouslySetInnerHTML={{ __html: highlight(DEMO) }} />
            <div className="mx-3 mb-3 overflow-hidden rounded-lg border border-white/10 text-xs">
              <div className="grid grid-cols-2 bg-white/5 px-3 py-1.5 font-mono text-slate-400"><span>NACHNAME</span><span>BESTELLUNGEN</span></div>
              {[["Koch", 2], ["Richter", 2]].map(([n, c]) => (
                <div key={n} className="grid grid-cols-2 border-t border-white/5 px-3 py-1.5 font-mono text-slate-200"><span>{n}</span><span className="text-orange-300">{c}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: tr("Lektionen abgeschlossen", "Lessons completed"), value: `${progress.lessons.length}/${LESSONS.length}`, pct: progress.lessons.length / LESSONS.length },
          { label: tr("Prüfungsaufgaben gelöst", "Exam tasks solved"), value: `${solved}/${EXERCISES.length}`, pct: solved / EXERCISES.length },
          { label: tr("IHK-Punkte", "IHK points"), value: `${points}/${maxPoints}`, pct: points / maxPoints },
        ].map((s, i) => (
          <div key={s.label} className="card animate-fade-up p-5" style={{ animationDelay: `${i * 80}ms` }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight">{s.value}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 transition-all duration-700" style={{ width: `${s.pct * 100}%` }} />
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">{tr("Alles, was du für SQL in der Prüfung brauchst", "Everything you need for SQL in the exam")}</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ href, icon: I, title, text, color }, i) => (

            <Link key={href} href={href} className="card group animate-fade-up p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/10" style={{ animationDelay: `${i * 60}ms` }}>
              <span className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${color} text-white shadow-lg`}><I /></span>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{tr(title[0], title[1])}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{tr(text[0], text[1])}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100 dark:text-brand-300">{tr("Öffnen", "Open")} <IconArrow width={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      {(progress.lessons.length > 0 || solved > 0) && (
        <button onClick={() => confirm(tr("Fortschritt wirklich zurücksetzen?", "Really reset your progress?")) && reset()} className="text-xs text-slate-400 underline-offset-2 hover:underline">
          {tr("Fortschritt zurücksetzen", "Reset progress")}
        </button>
      )}
    </div>
  );
}
