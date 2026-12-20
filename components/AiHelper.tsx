"use client";
import { useEffect, useState } from "react";
import { ask, hasWebGPU, loadEngine, MODEL_SIZE } from "@/lib/ai";
import { IconBulb } from "./Icons";

type Action = { label: string; prompt: () => string };
type State = "checking" | "unsupported" | "idle" | "loading" | "ready" | "thinking";

export function AiHelper({ actions, note }: { actions: Action[]; note?: string }) {
  const [state, setState] = useState<State>("checking");
  const [progress, setProgress] = useState({ pct: 0, text: "" });
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [cached, setCached] = useState(false);

  useEffect(() => {
    setState(hasWebGPU() ? "idle" : "unsupported");
    setCached(!!localStorage.getItem("ai-ready"));
  }, []);

  useEffect(() => {
    if (state !== "loading") return;
    loadEngine((r) => setProgress({ pct: Math.round(r.progress * 100), text: r.text }))
      .then(() => {
        localStorage.setItem("ai-ready", "1");
        setState("ready");
      })
      .catch((e) => {
        setError(`Modell konnte nicht geladen werden: ${(e as Error).message}`);
        setState("idle");
      });
  }, [state]);

  const run = async (prompt: string) => {
    setError(null);
    setAnswer("");
    setState("thinking");
    try {
      await ask(prompt, setAnswer);
    } catch (e) {
      setError((e as Error).message);
    }
    setState("ready");
  };

  return (
    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 dark:border-violet-500/20 dark:from-violet-500/10 dark:to-transparent">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white"><IconBulb width={16} /></span>
        <p className="font-semibold">KI-Tutor</p>
        <span className="rounded-full bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">kostenlos · läuft lokal</span>
      </div>

      {state === "unsupported" && (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Dein Browser unterstützt kein WebGPU. Der KI-Tutor läuft aktuell in Chrome oder Edge (Desktop, aktuelle Version).
        </p>
      )}

      {state === "idle" && (
        <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-400">
          <p>
            Ein Open-Source-Sprachmodell (Qwen2.5, 1,5 Mrd. Parameter) läuft direkt in deinem Browser. Keine Anmeldung, keine Kosten, deine Eingaben verlassen den Rechner nicht.
            {cached ? " Das Modell liegt schon im Browser-Cache." : ` Beim ersten Start werden ${MODEL_SIZE} heruntergeladen, danach kommt es aus dem Cache.`}
          </p>
          <button className="btn-primary" onClick={() => setState("loading")}>{cached ? "KI-Tutor starten" : "KI-Tutor laden"}</button>
        </div>
      )}

      {state === "loading" && (
        <div className="mt-3 space-y-2">
          <div className="h-2 overflow-hidden rounded-full bg-violet-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all" style={{ width: `${progress.pct}%` }} />
          </div>
          <p className="truncate text-xs text-slate-500">{progress.text || "Starte …"}</p>
        </div>
      )}

      {(state === "ready" || state === "thinking") && (
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap gap-2">
            {actions.map((a) => (
              <button key={a.label} className="btn-ghost py-1.5 text-xs" disabled={state === "thinking"} onClick={() => run(a.prompt())}>{a.label}</button>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (question.trim()) run(question); }}>
            <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Eigene Frage, z. B. Was ist der Unterschied zwischen WHERE und HAVING?"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:bg-white/5" />
            <button className="btn-ghost" disabled={state === "thinking" || !question.trim()}>Fragen</button>
          </form>
          {(answer || state === "thinking") && (
            <div translate="no" className="notranslate whitespace-pre-wrap rounded-xl bg-white p-4 text-sm leading-6 text-slate-700 dark:bg-black/20 dark:text-slate-200">
              {answer || <span className="animate-pulse text-slate-400">denkt nach …</span>}
            </div>
          )}
          {note && <p className="text-xs text-slate-400">{note}</p>}
        </div>
      )}

      {error && <p className="mt-3 text-sm text-rose-600 dark:text-rose-400">{error}</p>}
    </div>
  );
}
