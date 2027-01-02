import { readFile } from "node:fs/promises";
import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import { Dictation } from "@/components/listening/Dictation";

export const metadata: Metadata = { title: "王陆语料库听写" };

export default async function DictationPage() {
  const source = await readFile(
    "wanglu-dictation-app/王陆语料库听写练习_v5.html",
    "utf8",
  );
  const data = source.match(/const VOCAB = (\{[\s\S]*?\n\});/);
  if (!data) throw new Error("Missing Wang Lu vocabulary");
  return (
    <MainLayout showFooter={false}>
      <SkillNav skill="listening" />
      <Dictation vocabulary={JSON.parse(data[1])} />
    </MainLayout>
  );
}
