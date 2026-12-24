import { Practice } from "@/components/study/Practice";

export const metadata = { title: "写作真题练习" };

export default function ExamPage() {
  return <><h1 className="mb-6 text-3xl font-bold">真题练习</h1><Practice skill="writing" /></>;
}
