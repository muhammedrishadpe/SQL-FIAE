import { notFound } from "next/navigation";
import { LESSONS } from "@/lib/lessons";
import { LessonView } from "./LessonView";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const idx = LESSONS.findIndex((l) => l.id === id);
  if (idx < 0) notFound();
  return <LessonView idx={idx} />;
}
