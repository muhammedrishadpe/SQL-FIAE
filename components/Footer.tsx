"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { tr } = useLang();
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 text-xs text-slate-400 sm:px-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-6 dark:border-white/10">
        <span>SQL Akademie · {tr("kostenlos, ohne Werbung", "free, no ads")}</span>
        <Link href="/datenschutz" className="hover:text-brand-600 hover:underline">{tr("Datenschutz", "Privacy")}</Link>
      </div>
    </footer>
  );
}
