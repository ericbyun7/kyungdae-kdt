import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-site.vercel.app";

// Main SEO keyword: "AI 웹 서비스 개발자"
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "변변도혜 | AI 웹 서비스 개발자",
  description:
    "AI 웹 서비스 개발자 변변도혜의 포트폴리오. 아이디어를 설계하고 작동하는 서비스로 만듭니다. 대표 프로젝트 스킬자판기와 AI 크래시테스트를 직접 체험해 보세요.",
  keywords: [
    "AI 웹 서비스 개발자",
    "AI 업무 자동화",
    "Next.js 개발자",
    "Supabase",
    "AI 크래시테스트",
    "스킬자판기",
  ],
  authors: [{ name: "변변도혜" }],
  openGraph: {
    title: "변변도혜 | AI 웹 서비스 개발자",
    description:
      "아이디어를 설계하고, 작동하는 서비스로 만듭니다. AI 크래시테스트 미니 체험 포함.",
    url: siteUrl,
    siteName: "변변도혜 포트폴리오",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "변변도혜 | AI 웹 서비스 개발자",
    description: "아이디어를 설계하고, 작동하는 서비스로 만듭니다.",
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
