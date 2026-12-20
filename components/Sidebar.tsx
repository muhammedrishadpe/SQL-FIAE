"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconBook, IconDb, IconEye, IconHome, IconMenu, IconStack, IconTerminal, IconTrophy, IconX } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitch } from "./LanguagePicker";
import { useLang } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { LESSONS } from "@/lib/lessons";
import { EXERCISES } from "@/lib/exercises";

const NAV = [
  { href: "/", label: "Übersicht", en: "Overview", icon: IconHome },
  { href: "/lektionen", label: "Lektionen", en: "Lessons", icon: IconBook },
  { href: "/visuell", label: "Visuell lernen", en: "Visual learning", icon: IconEye },
  { href: "/playground", label: "SQL-Playground", en: "SQL playground", icon: IconTerminal },
  { href: "/pruefung", label: "IHK-Prüfung", en: "IHK exam", icon: IconTrophy },
  { href: "/fullstack", label: "Frontend → DB", en: "Frontend → DB", icon: IconStack },
];

export function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { progress } = useProgress();
  const { tr } = useLang();
  const done = progress.lessons.length + Object.values(progress.exercises).filter(Boolean).length;
  const total = LESSONS.length + EXERCISES.length;
  const pct = Math.round((done / total) * 100);

  const nav = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <Link href="/" className="mb-6 flex items-center gap-3 px-2" onClick={() => setOpen(false)}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400 via-brand-600 to-fuchsia-600 text-white shadow-lg shadow-brand-500/30">
          <IconDb />
        </span>
        <span>
          <span className="block text-[15px] font-bold tracking-tight">SQL Akademie</span>
          <span className="block text-xs text-slate-500 dark:text-slate-400">FIAE · AP1 / AP2</span>
        </span>
      </Link>
      <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tr("Lernen", "Learn")}</p>
      {NAV.map(({ href, label, en, icon: I }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} onClick={() => setOpen(false)}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-brand-50 text-brand-700 shadow-sm dark:bg-brand-500/15 dark:text-brand-200"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"
            }`}>
            <I className={active ? "text-brand-600 dark:text-brand-300" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200"} />
            {tr(label, en)}
          </Link>
        );
      })}
      <div className="mt-auto px-3 pb-3"><LanguageSwitch /></div>
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-brand-50 p-4 dark:border-white/10 dark:from-white/5 dark:to-brand-500/10">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>{tr("Dein Fortschritt", "Your progress")}</span>
          <span className="text-brand-600 dark:text-brand-300">{pct}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{tr(`${done} von ${total} erledigt · lokal gespeichert`, `${done} of ${total} done · saved locally`)}</p>
      </div>
    </nav>
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur lg:hidden dark:border-white/10 dark:bg-[#0b0d17]/80">
        <button onClick={() => setOpen(true)} aria-label={tr("Menü öffnen", "Open menu")} className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 dark:border-white/10"><IconMenu /></button>
        <span className="font-bold">SQL Akademie</span>
        <div className="flex items-center gap-2"><LanguageSwitch /><ThemeToggle /></div>
      </header>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white/70 backdrop-blur-xl lg:block dark:border-white/[.07] dark:bg-[#0d1020]/80">
        <div className="absolute right-4 top-6"><ThemeToggle /></div>
        {nav}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="animate-fade-up absolute inset-y-0 left-0 w-72 bg-white dark:bg-[#0d1020]">
            <button onClick={() => setOpen(false)} aria-label={tr("Menü schließen", "Close menu")} className="absolute right-4 top-6"><IconX /></button>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}
