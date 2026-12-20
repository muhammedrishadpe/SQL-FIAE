"use client";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { highlight } from "@/components/SqlEditor";
import { IconDb, IconStack, IconTerminal, IconX } from "@/components/Icons";
import { apiRequest } from "@/lib/mockApi";
import { useLang } from "@/lib/i18n";

type Aufgabe = { id: number; titel: string; erledigt: boolean };
type Exchange = { method: string; url: string; body?: unknown; status?: number; sql?: string; params?: unknown[]; json?: unknown };

const STAGES = [
  { label: ["React-Komponente", "React component"], sub: ["onClick → fetch()", "onClick → fetch()"] },
  { label: ["HTTP-Request", "HTTP request"], sub: ["Methode + URL + JSON-Body", "method + URL + JSON body"] },
  { label: ["Backend-API", "Backend API"], sub: ["validiert Eingaben", "validates input"] },
  { label: ["SQL-Abfrage", "SQL query"], sub: ["mit ? Platzhaltern", "with ? placeholders"] },
  { label: ["Datenbank", "Database"], sub: ["SQLite führt aus", "SQLite runs it"] },
  { label: ["JSON-Response", "JSON response"], sub: ["zurück an React → neu rendern", "back to React → re-render"] },
];
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const METHOD_COLOR: Record<string, string> = { GET: "bg-emerald-500", POST: "bg-sky-500", PUT: "bg-amber-500", DELETE: "bg-rose-500" };

export default function Fullstack() {
  const { lang, tr } = useLang();
  const [items, setItems] = useState<Aufgabe[]>([]);
  const [titel, setTitel] = useState("");
  const [stage, setStage] = useState(-1);
  const [ex, setEx] = useState<Exchange | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function call<T>(method: string, url: string, body?: unknown): Promise<T | null> {
    setError(null);
    setEx({ method, url, body });
    const req = apiRequest(method, url, body);
    for (let i = 0; i < STAGES.length - 1; i++) { setStage(i); await sleep(450); }
    const { status, json } = await req;
    setEx({ method, url, body, status, sql: json.sql, params: json.params, json });
    setStage(STAGES.length - 1);
    if (status >= 400) { setError(json.error ?? tr("Fehler", "Error")); return null; }
    return json.data as T;
  }

  const load = async () => { const d = await call<Aufgabe[]>("GET", "/api/aufgaben"); if (d) setItems(d); };
  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = await call<Aufgabe>("POST", "/api/aufgaben", { titel });
    if (d) { setItems((s) => [...s, d]); setTitel(""); }
  };
  const toggle = async (a: Aufgabe) => {
    const d = await call<Aufgabe>("PUT", "/api/aufgaben", { id: a.id, erledigt: !a.erledigt });
    if (d) setItems((s) => s.map((x) => (x.id === a.id ? d : x)));
  };
  const remove = async (a: Aufgabe) => {
    const d = await call<{ geloescht: number }>("DELETE", `/api/aufgaben?id=${a.id}`);
    if (d) setItems((s) => s.filter((x) => x.id !== a.id));
  };

  return (
    <>
      <PageHeader eyebrow={tr("Anwendungsentwicklung", "Application development")} title={tr("Vom Klick bis zur Datenbank", "From click to database")}>
        {tr("Was passiert, wenn du in einer React-App auf „Speichern“ klickst? Probiere die CRUD-App unten aus und beobachte jeden Schritt. Hinweis: Das Backend läuft hier simuliert im Browser (echtes SQLite, echte Platzhalter), weil GitHub Pages keinen Server hat.", "What happens when you click “Save” in a React app? Try the CRUD app below and watch every step. Note: the backend is simulated in your browser here (real SQLite, real placeholders) because GitHub Pages has no server.")}
      </PageHeader>

      <div className="card mb-6 overflow-x-auto p-4 sm:p-6">
        <div className="relative flex flex-col gap-2 sm:min-w-[760px] sm:flex-row sm:items-stretch sm:justify-between">
          {STAGES.map((s, i) => {
            const on = i === stage, done = i < stage;
            const Icon = i === 0 || i === 5 ? IconStack : i === 4 ? IconDb : IconTerminal;
            return (
              <div key={s.label[0]} className="flex flex-1 items-center">
                <div className={`flex-1 rounded-2xl border p-3 text-center transition-all duration-300 ${on ? "sm:scale-105 border-brand-400 bg-brand-500 text-white shadow-xl shadow-brand-500/30" : done ? "border-brand-200 bg-brand-50 dark:border-brand-500/30 dark:bg-brand-500/10" : "border-slate-200 dark:border-white/10"}`}>
                  <Icon className={`mx-auto mb-1 ${on ? "text-white" : "text-brand-500"}`} />
                  <p className="text-xs font-bold">{tr(s.label[0], s.label[1])}</p>
                  <p className={`text-[11px] ${on ? "text-white/80" : "text-slate-500"}`}>{tr(s.sub[0], s.sub[1])}</p>
                </div>
                {i < STAGES.length - 1 && (
                  <div className="relative mx-1 hidden h-1 w-6 rounded-full bg-slate-200 sm:block dark:bg-white/10">
                    <div className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-500 to-fuchsia-500 transition-all duration-300 ${done || on ? "w-full" : "w-0"}`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Frontend (React)</p>
          <h2 className="mb-4 text-lg font-bold">{tr("Meine Lernaufgaben", "My study tasks")}</h2>
          <form onSubmit={add} className="mb-4 flex gap-2">
            <input value={titel} onChange={(e) => setTitel(e.target.value)} placeholder={tr("Neue Aufgabe …", "New task …")} maxLength={120}
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 dark:border-white/10 dark:bg-white/5" />
            <button className="btn-primary" disabled={!titel.trim()}>{tr("Hinzufügen", "Add")}</button>
          </form>
          {error && <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
          <ul className="space-y-2">
            {items.map((a) => (
              <li key={a.id} className="animate-fade-up group flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 dark:border-white/10">
                <input type="checkbox" checked={a.erledigt} onChange={() => toggle(a)} className="h-4 w-4 accent-brand-500" />
                <span className={`flex-1 text-sm ${a.erledigt ? "text-slate-400 line-through" : ""}`}>{a.titel}</span>
                <span className="font-mono text-[11px] text-slate-400">id {a.id}</span>
                <button onClick={() => remove(a)} aria-label={tr("Löschen", "Delete")} className="text-slate-300 transition hover:text-rose-500"><IconX width={16} /></button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">Create = POST · Read = GET · Update = PUT · Delete = DELETE</p>
        </div>

        <div className="card space-y-4 p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{tr("Was gerade passiert ist", "What just happened")}</p>
          {ex ? (
            <>
              <Block title={tr("① HTTP-Request (Browser → Server)", "① HTTP request (browser → server)")}>
                <span className={`mr-2 rounded px-1.5 py-0.5 text-[11px] font-bold text-white ${METHOD_COLOR[ex.method]}`}>{ex.method}</span>
                <span className="font-mono text-sm">{ex.url}</span>
                {ex.body !== undefined && <pre translate="no" className="mt-2 overflow-x-auto font-mono text-xs text-slate-500">{JSON.stringify(ex.body, null, 2)}</pre>}
              </Block>
              <Block title={tr("② SQL im Backend (parametrisiert)", "② SQL in the backend (parameterised)")}>
                {ex.sql ? <>
                  <pre translate="no" className="overflow-x-auto font-mono text-[13px]" dangerouslySetInnerHTML={{ __html: highlight(ex.sql) }} />
                  <p className="mt-1 font-mono text-xs text-slate-500">{tr("Parameter", "Parameters")}: {JSON.stringify(ex.params)}</p>
                </> : <p className="text-sm text-slate-400">{tr("wird ausgeführt …", "running …")}</p>}
              </Block>
              <Block title={`③ JSON-Response${ex.status ? ` · Status ${ex.status}` : ""}`}>
                <pre translate="no" className="max-h-40 overflow-auto font-mono text-xs text-emerald-700 dark:text-emerald-300">{ex.json ? JSON.stringify((ex.json as { data?: unknown; error?: unknown }).data ?? ex.json, null, 2) : "…"}</pre>
              </Block>
            </>
          ) : <p className="text-sm text-slate-400">{tr("Noch keine Anfrage.", "No request yet.")}</p>}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Code title={tr("Frontend: fetch() in React", "Frontend: fetch() in React")} code={`const res = await fetch("/api/aufgaben", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ titel }),\n});\nconst { data } = await res.json();\nsetItems([...items, data]); // UI neu rendern`} />
        <Code title={tr("Backend: So sähe die API-Route auf einem echten Server aus (Next.js)", "Backend: what the API route would look like on a real server (Next.js)")} code={`export async function POST(req: Request) {\n  const { titel } = await req.json();\n  if (!titel) return Response.json({ error: "…" }, { status: 400 });\n  // ? = Platzhalter → kein SQL-Injection möglich\n  db.run("INSERT INTO aufgabe (titel) VALUES (?)", [titel]);\n  return Response.json({ data: neueAufgabe }, { status: 201 });\n}`} />
      </div>
      <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
        {lang === "en" ? (
          <><b>Security (exam topic):</b> Never put user input straight into SQL (<code className="font-mono">{"\"… WHERE id = \" + id"}</code>) → SQL injection. Always use <b>prepared statements</b> with placeholders. Database credentials belong in the backend (e.g. environment variables), never in the frontend.</>
        ) : (
          <><b>Sicherheit (prüfungsrelevant):</b> Niemals Benutzereingaben direkt in SQL einsetzen (<code className="font-mono">{"\"… WHERE id = \" + id"}</code>) → SQL-Injection. Immer <b>Prepared Statements</b> mit Platzhaltern verwenden. Datenbank-Zugangsdaten gehören ins Backend (z. B. Umgebungsvariablen), nie ins Frontend.</>
        )}
      </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div key={title} className="animate-fade-up rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-[#0a0c16]">
      <p className="mb-2 text-xs font-semibold text-slate-500">{title}</p>
      {children}
    </div>
  );
}

function Code({ title, code }: { title: string; code: string }) {
  return (
    <div className="card overflow-hidden">
      <p className="border-b border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 dark:border-white/10">{title}</p>
      <pre translate="no" className="overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-slate-700 dark:text-slate-300">{code}</pre>
    </div>
  );
}
