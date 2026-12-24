import { StudyLoading } from "@/components/study/StudyLoading";

export default function Loading() {
  return <div className="grid min-h-[70dvh] place-items-center">
    <StudyLoading label="正在加载页面" />
  </div>;
}
