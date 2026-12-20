"use client";
import { useLang, type Lang } from "@/lib/i18n";
import { IconDb } from "./Icons";

const OPTIONS: { lang: Lang; flag: string; label: string; sub: string }[] = [
  { lang: "de", flag: "🇩🇪", label: "Deutsch", sub: "Alles auf Deutsch, wie in der IHK-Prüfung" },
  { lang: "en", flag: "🇬🇧", label: "English", sub: "Explanations in English, SQL stays the same" },
];

export function LanguagePicker() {
  const { chosen, setLang } = useLang();
  if (chosen) return null;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="lang-title">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <div className="animate-pop relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-white/10 dark:bg-[#12152a]">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 via-brand-600 to-fuchsia-600 text-white shadow-lg shadow-brand-500/30">
          <IconDb />
        </span>
        <h2 id="lang-title" className="mt-4 text-xl font-bold">Sprache wählen · Choose language</h2>
        <div className="mt-5 space-y-2">
          {OPTIONS.map((o) => (
            <button key={o.lang} onClick={() => setLang(o.lang)}
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 p-4 text-left transition hover:border-brand-400 hover:bg-brand-50 dark:border-white/10 dark:hover:bg-brand-500/10">
              <span className="text-2xl">{o.flag}</span>
              <span>
                <span className="block font-semibold">{o.label}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">{o.sub}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-400">Später änderbar · You can change this later</p>
      </div>
    </div>
  );
}

export function LanguageSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-semibold dark:border-white/10 dark:bg-white/5" role="group" aria-label="Sprache / Language">
      {(["de", "en"] as Lang[]).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`rounded-lg px-2 py-1.5 uppercase transition ${lang === l ? "bg-brand-500 text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-white"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
