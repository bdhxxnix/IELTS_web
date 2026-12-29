import { WritingSidebar } from "@/components/writing/WritingSidebar";
import type { ReactNode } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { SkillNav } from "@/components/study/SkillNav";
import "./writing.css";

export default function WritingLayout({ children }: { children: ReactNode }) {
  return <MainLayout>
    <SkillNav skill="writing" />
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 lg:px-8">
      <WritingSidebar>{children}</WritingSidebar>
    </div>
  </MainLayout>;
}
