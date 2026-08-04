import type { ReactNode } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { WritingSidebar } from "@/components/writing/WritingSidebar";
import { WritingBreadcrumb } from "@/components/writing/WritingBreadcrumb";

export const metadata = {
  title: {
    default: "写作备考资料库",
    template: "%s — 写作备考 | [BRAND_NAME]",
  },
};

export default function WritingLayout({ children }: { children: ReactNode }) {
  return (
    <MainLayout>
      <div className="mx-auto flex max-w-7xl gap-8 px-4 pt-24 pb-16 lg:px-8 lg:pt-28 lg:pb-24">
        <WritingSidebar />
        <div className="min-w-0 flex-1">
          <WritingBreadcrumb />
          {children}
        </div>
      </div>
    </MainLayout>
  );
}
