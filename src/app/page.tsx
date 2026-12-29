import { MainLayout } from "@/components/layout/MainLayout";
import { FAQSection } from "@/components/home/FAQSection";
import { StudyHome } from "@/components/home/StudyHome";

export default function HomePage() {
  return <MainLayout>
    <StudyHome />
    <FAQSection />
  </MainLayout>;
}
