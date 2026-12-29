import { Account } from "@/components/account/Account";
import { MainLayout } from "@/components/layout/MainLayout";
import { StudyHome } from "@/components/home/StudyHome";
import { Flight } from "@/components/home/Flight";
import "./account.css";

export const metadata = { title: "账号与个人中心" };

export default function AccountPage() {
  return <MainLayout showFooter={false}>
    <Account background={<StudyHome />} illustration={<Flight />} />
  </MainLayout>;
}
