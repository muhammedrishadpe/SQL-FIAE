"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Database } from "sql.js";
import { createSeededDb } from "./sql";

/** Eigene, frisch befüllte SQLite-Datenbank im Browser. */
export function useDb() {
  const ref = useRef<Database | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const reset = useCallback(async () => {
    setReady(false);
    try {
      ref.current?.close();
      ref.current = await createSeededDb();
      setReady(true);
      setVersion((v) => v + 1);
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => {
    reset();
    return () => ref.current?.close();
  }, [reset]);

  return { db: ref.current, ready, error, reset, version };
}
