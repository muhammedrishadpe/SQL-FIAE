"use client";
import type { MLCEngine, InitProgressReport } from "@mlc-ai/web-llm";
import { SCHEMA_OVERVIEW } from "./seed";

// Qwen2.5 läuft per WebLLM/WebGPU komplett im Browser, die Gewichte landen im Browser-Cache
export const MODEL_ID = "Qwen2.5-1.5B-Instruct-q4f16_1-MLC";
export const MODEL_SIZE = "ca. 1 GB";

const schema = SCHEMA_OVERVIEW.map((t) => `${t.table}(${t.cols.join(", ")})`).join("\n");

const SYSTEM = `Du bist ein geduldiger SQL-Tutor für Auszubildende (Fachinformatiker Anwendungsentwicklung, IHK-Prüfung).
Antworte immer auf Deutsch, kurz und einfach (höchstens 6 Sätze), mit SQL-Beispielen in Codeblöcken, wenn sinnvoll.
Die Datenbank ist SQLite mit diesen Tabellen:
${schema}`;

let engine: Promise<MLCEngine> | null = null;

export const hasWebGPU = () => typeof navigator !== "undefined" && "gpu" in navigator;

export function loadEngine(onProgress: (r: InitProgressReport) => void) {
  engine ??= import("@mlc-ai/web-llm")
    .then((m) => m.CreateMLCEngine(MODEL_ID, { initProgressCallback: onProgress }))
    .catch((e) => {
      engine = null;
      throw e;
    });
  return engine;
}

export async function ask(question: string, onToken: (text: string) => void) {
  if (!engine) throw new Error("Modell ist noch nicht geladen");
  const e = await engine;
  const stream = await e.chat.completions.create({
    stream: true,
    temperature: 0.3,
    max_tokens: 400,
    messages: [
      { role: "system", content: SYSTEM },
      { role: "user", content: question },
    ],
  });
  let text = "";
  for await (const chunk of stream) {
    text += chunk.choices[0]?.delta?.content ?? "";
    onToken(text);
  }
  return text;
}
