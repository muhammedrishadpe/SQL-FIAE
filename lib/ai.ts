"use client";
import { SCHEMA_OVERVIEW } from "./seed";

// Puter.js: kostenloser KI-Zugang ohne API-Key. Jede Person meldet sich mit ihrem eigenen Puter-Konto an.
const PUTER_SRC = "https://js.puter.com/v2/";

type ChatPart = { text?: string };
type Puter = {
  auth: { isSignedIn(): boolean; signIn(): Promise<unknown>; signOut(): void };
  ai: {
    chat(messages: { role: string; content: string }[], testMode: boolean, opts: { stream: true }): Promise<AsyncIterable<ChatPart>>;
  };
};

declare global {
  interface Window {
    puter?: Puter;
  }
}

const schema = SCHEMA_OVERVIEW.map((t) => `${t.table}(${t.cols.join(", ")})`).join("\n");

const SYSTEM = `Du bist ein geduldiger SQL-Tutor für Auszubildende (Fachinformatiker Anwendungsentwicklung, IHK-Prüfung).
Antworte immer auf Deutsch, kurz und einfach (höchstens 6 Sätze), mit SQL-Beispielen, wenn sinnvoll.
Die Datenbank ist SQLite mit diesen Tabellen:
${schema}`;

let loading: Promise<Puter> | null = null;

export function loadPuter(): Promise<Puter> {
  if (window.puter) return Promise.resolve(window.puter);
  loading ??= new Promise<Puter>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PUTER_SRC;
    s.onload = () => (window.puter ? resolve(window.puter) : reject(new Error("Puter.js nicht verfügbar")));
    s.onerror = () => reject(new Error("Puter.js konnte nicht geladen werden"));
    document.head.appendChild(s);
  });
  loading.catch(() => (loading = null));
  return loading;
}

export async function ask(question: string, onToken: (text: string) => void) {
  const puter = await loadPuter();
  const stream = await puter.ai.chat(
    [
      { role: "system", content: SYSTEM },
      { role: "user", content: question },
    ],
    false,
    { stream: true },
  );
  let text = "";
  for await (const part of stream) {
    text += part?.text ?? "";
    onToken(text);
  }
  return text;
}
