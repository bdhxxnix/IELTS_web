import { notFound } from "next/navigation";
import { lessons, examIds, lessonFor } from "@/lib/writing-lessons";
import { WritingLesson } from "@/components/writing/WritingLesson";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...lessons.map(p=>p.id), ...examIds].map(id=>({id}));
}

export default async function LessonPage({ params }: { params: Promise<{id:string}> }) {
  const lesson = lessonFor((await params).id);
  if (!lesson) notFound();
  return <WritingLesson key={lesson.id} lesson={lesson} />;
}
