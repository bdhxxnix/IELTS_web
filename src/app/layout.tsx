import { StudySession } from "@/components/study/StudySession";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: "IELTS 自习室 - 雅思冲刺诊断与个性化辅导平台",
    template: "%s | IELTS 自习室",
  },
  description:
    "面向已有雅思基础、目标6.5-7.5分的中国考生。通过免费冲刺诊断、专业作文精批和一对一教师指导，帮你找到真正的卡分点，制定可执行的冲刺计划。",
  keywords: [
    "雅思",
    "IELTS",
    "雅思备考",
    "雅思写作",
    "雅思口语",
    "作文批改",
    "口语模考",
    "一对一雅思",
    "雅思诊断",
  ],
  openGraph: {
    title: "IELTS 自习室 - 雅思冲刺诊断平台",
    description: "找到真正的卡分点，制定可执行的冲刺计划",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content="base-uri 'self'; object-src 'none'; form-action 'self'; upgrade-insecure-requests" />
        <script dangerouslySetInnerHTML={{ __html: 'try { document.documentElement.dataset.theme = localStorage.getItem("ielts_theme") === "dark" ? "dark" : "light"; } catch { document.documentElement.dataset.theme = "light"; }' }} />
        {/* Fonts loaded at runtime via CDN — avoids build-time network dependency */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&display=swap"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning><StudySession>{children}</StudySession></body>
    </html>
  );
}
