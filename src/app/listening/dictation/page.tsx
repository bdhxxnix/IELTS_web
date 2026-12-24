import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import { DictationEmbed } from "@/components/listening/DictationEmbed";

export const metadata: Metadata = { title: "王陆语料库听写" };

export default function DictationPage() {
  return <MainLayout showFooter={false}>
    <SkillNav skill="listening" />
    <DictationEmbed />
  </MainLayout>;
}
