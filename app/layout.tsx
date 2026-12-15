import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-site.vercel.app";

// Main SEO keyword: "AI 웹 서비스 개발자"
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "마이키 | AI 웹 서비스 개발자",
  description:
    "실행 전에 실패할 이유부터 찾는 AI 웹 서비스 개발자 마이키의 포트폴리오. 대표작 스킬자판기와 AI 크래시테스트 샘플 결과를 바로 볼 수 있습니다.",
  keywords: [
    "AI 웹 서비스 개발자",
    "AI 업무 자동화",
    "Next.js 개발자",
    "Supabase",
    "AI 크래시테스트",
    "스킬자판기",
  ],
  authors: [{ name: "마이키" }],
  openGraph: {
    title: "마이키 | AI 웹 서비스 개발자",
    description:
      "실행 전에 실패할 이유부터 찾는 AI 웹 개발자, 마이키입니다. 크래시테스트 샘플 결과 포함.",
    url: siteUrl,
    siteName: "마이키 포트폴리오",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "마이키 | AI 웹 서비스 개발자",
    description: "실행 전에 실패할 이유부터 찾는 AI 웹 개발자, 마이키입니다.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
