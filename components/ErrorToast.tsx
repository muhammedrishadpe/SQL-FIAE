"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

// Zeigt unerwartete Fehler sichtbar an, statt dass einfach "nichts passiert".
export function ErrorToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const { tr } = useLang();
  useEffect(() => {
    const onError = (e: ErrorEvent) => setMsg(e.message);
    const onReject = (e: PromiseRejectionEvent) => setMsg(String(e.reason?.message ?? e.reason));
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onReject);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onReject);
    };
  }, []);
  if (!msg) return null;
  return (
    <div translate="no" className="notranslate animate-pop fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-rose-200 bg-white p-4 text-sm shadow-xl dark:border-rose-500/30 dark:bg-[#1a0f16]">
      <p className="font-semibold text-rose-600 dark:text-rose-300">{tr("Etwas ist schiefgelaufen", "Something went wrong")}</p>
      <p className="mt-1 break-words font-mono text-xs text-slate-600 dark:text-slate-300">{msg}</p>
      <div className="mt-3 flex gap-2">
        <button className="btn-primary py-1.5 text-xs" onClick={() => location.reload()}>{tr("Neu laden", "Reload")}</button>
        <button className="btn-ghost py-1.5 text-xs" onClick={() => setMsg(null)}>{tr("Schließen", "Close")}</button>
      </div>
    </div>
  );
}
