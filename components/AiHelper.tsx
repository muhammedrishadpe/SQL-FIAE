"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ask, loadPuter } from "@/lib/ai";
import { IconBulb, IconX } from "./Icons";
import { useLang } from "@/lib/i18n";

type Action = { label: string; prompt: () => string };
type State = "off" | "connecting" | "ready" | "thinking";

export function AiHelper({ actions, note }: { actions: Action[]; note?: string }) {
  const [state, setState] = useState<State>("off");
  const [popup, setPopup] = useState(false);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const { lang, tr } = useLang();

  // Wer schon angemeldet ist, muss nicht nochmal klicken
  useEffect(() => {
    if (window.puter?.auth.isSignedIn()) setState("ready");
  }, []);

  const open = async () => {
    setError(null);
    try {
      const puter = await loadPuter();
      if (puter.auth.isSignedIn()) setState("ready");
      else setPopup(true);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const signIn = async () => {
    setState("connecting");
    try {
      const puter = await loadPuter();
      await puter.auth.signIn();
      setPopup(false);
      setState(puter.auth.isSignedIn() ? "ready" : "off");
    } catch {
      setError(tr("Anmeldung abgebrochen oder vom Browser blockiert (Pop-ups erlauben).", "Sign-in was cancelled or blocked by the browser (allow pop-ups)."));
      setState("off");
    }
  };

  const signOut = () => {
    window.puter?.auth.signOut();
    setAnswer("");
    setState("off");
  };

  const run = async (prompt: string) => {
    setError(null);
    setAnswer("");
    setState("thinking");
    try {
      await ask(prompt, setAnswer, lang);
    } catch (e) {
      const msg = (e as { message?: string; error?: { message?: string } })?.message ?? (e as { error?: { message?: string } })?.error?.message;
      setError(msg ? tr(`KI nicht erreichbar: ${msg}`, `AI not reachable: ${msg}`) : tr("KI nicht erreichbar. Bitte später nochmal versuchen.", "AI not reachable. Please try again later."));
    }
    setState("ready");
  };

  const busy = state === "thinking";

  return (
    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 dark:border-violet-500/20 dark:from-violet-500/10 dark:to-transparent">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white"><IconBulb width={16} /></span>
        <p className="font-semibold">{tr("KI-Tutor", "AI tutor")}</p>
        <span className="rounded-full bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">{tr("kostenlos", "free")}</span>
        {state !== "off" && state !== "connecting" && (
          <button onClick={signOut} className="ml-auto text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">{tr("Abmelden", "Sign out")}</button>
        )}
      </div>

      {(state === "off" || state === "connecting") && (
        <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <p>{tr("Lass dir Abfragen und Fehler von einer KI erklären oder stell eigene Fragen zu SQL.", "Let an AI explain queries and errors, or ask your own SQL questions.")}</p>
          <button className="btn-primary" onClick={open}>{tr("KI-Tutor öffnen", "Open AI tutor")}</button>
        </div>
      )}

      {(state === "ready" || busy) && (
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap gap-2">
            {actions.map((a) => (
              <button key={a.label} className="btn-ghost py-1.5 text-xs" disabled={busy} onClick={() => run(a.prompt())}>{a.label}</button>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (question.trim()) run(question); }}>
            <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={tr("Eigene Frage, z. B. Was ist der Unterschied zwischen WHERE und HAVING?", "Your question, e.g. What is the difference between WHERE and HAVING?")}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-white/5" />
            <button className="btn-ghost" disabled={busy || !question.trim()}>{tr("Fragen", "Ask")}</button>
          </form>
          {(answer || busy) && (
            <div translate="no" className="notranslate whitespace-pre-wrap rounded-xl bg-white p-4 text-sm leading-6 text-slate-700 dark:bg-black/20 dark:text-slate-200">
              {answer || <span className="animate-pulse text-slate-400">{tr("denkt nach …", "thinking …")}</span>}
            </div>
          )}
          {note && <p className="text-xs text-slate-400">{note}</p>}
        </div>
      )}

      {error && <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">{error}</p>}

      {popup && createPortal(
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="ai-popup-title">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setPopup(false)} />
          <div className="animate-pop relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12152a]">
            <button onClick={() => setPopup(false)} aria-label={tr("Schließen", "Close")} className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 dark:hover:text-white"><IconX /></button>
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white"><IconBulb /></span>
            <h2 id="ai-popup-title" className="mt-4 text-lg font-bold">{tr("KI-Tutor freischalten", "Unlock the AI tutor")}</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {lang === "en" ? (
                <>
                  <li>• The AI runs on <b>Puter</b>, a free service. You need a <b>free Puter account</b> for it.</li>
                  <li>• You sign in through a Puter window. This site never sees your password.</li>
                  <li>• Your questions and SQL queries are sent to Puter to get an answer. Don&apos;t enter personal data.</li>
                  <li>• Lessons, playground and exam work without signing in.</li>
                </>
              ) : (
                <>
                  <li>• Die KI läuft über <b>Puter</b>, einen kostenlosen Dienst. Dafür brauchst du ein <b>kostenloses Puter-Konto</b>.</li>
                  <li>• Die Anmeldung passiert in einem Fenster von Puter. Diese Seite sieht dein Passwort nie.</li>
                  <li>• Deine Fragen und SQL-Abfragen werden zur Beantwortung an Puter gesendet. Gib keine persönlichen Daten ein.</li>
                  <li>• Lektionen, Playground und Prüfung funktionieren auch ohne Anmeldung.</li>
                </>
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <button className="btn-primary" onClick={signIn} disabled={state === "connecting"}>
                {state === "connecting" ? tr("Warte auf Anmeldung …", "Waiting for sign-in …") : tr("Mit Puter anmelden", "Sign in with Puter")}
              </button>
              <button className="btn-ghost" onClick={() => setPopup(false)}>{tr("Abbrechen", "Cancel")}</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
