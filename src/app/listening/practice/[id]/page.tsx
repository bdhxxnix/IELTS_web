import { listeningPractices } from "@/lib/listening-data";
import { ListeningPracticeClient } from "./client";

export function generateStaticParams() {
  return listeningPractices.map((p) => ({ id: p.id }));
}

export default async function ListeningPracticePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ListeningPracticeClient id={id} />;
}
