"use client";
import { useEffect, useState, useCallback } from "react";

const KEY = "sql-fiae-progress-v1";
export type Progress = { lessons: string[]; exercises: Record<string, boolean> };
const empty: Progress = { lessons: [], exercises: {} };

function read(): Progress {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return empty;
  }
}

/** Lernfortschritt wird nur lokal im Browser (localStorage) gespeichert. */
export function useProgress() {
  const [p, setP] = useState<Progress>(empty);
  useEffect(() => {
    setP(read());
    const on = () => setP(read());
    window.addEventListener("progress-change", on);
    return () => window.removeEventListener("progress-change", on);
  }, []);
  const save = useCallback((next: Progress) => {
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("progress-change"));
  }, []);
  const markLesson = useCallback((id: string) => {
    const cur = read();
    if (!cur.lessons.includes(id)) save({ ...cur, lessons: [...cur.lessons, id] });
  }, [save]);
  const markExercise = useCallback((id: string, ok: boolean) => {
    const cur = read();
    save({ ...cur, exercises: { ...cur.exercises, [id]: cur.exercises[id] || ok } });
  }, [save]);
  const reset = useCallback(() => save(empty), [save]);
  return { progress: p, markLesson, markExercise, reset };
}
