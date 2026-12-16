import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";

// Main SEO keyword: "AI 웹 서비스 개발자"
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mikey | AI 웹 서비스 개발자",
  description:
    "AI 웹 서비스 개발자 Mikey의 소개 사이트예요. 시작하기 전에 망할 이유부터 찾아주는 AI 예시를 바로 볼 수 있어요.",
  keywords: [
    "AI 웹 서비스 개발자",
    "AI 업무 자동화",
    "Next.js 개발자",
    "Supabase",
    "AI 크래시테스트",
    "스킬자판기",
  ],
  authors: [{ name: "Mikey" }],
  openGraph: {
    title: "Mikey | AI 웹 서비스 개발자",
    description:
      "시작하기 전에 망할 이유부터 찾아주는 AI 웹사이트를 만드는 Mikey예요.",
    url: siteUrl,
    siteName: "Mikey 소개",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "시작하기 전에 망할 이유부터 찾아주는 AI 웹사이트를 만드는 Mikey. 점수 그림.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mikey | AI 웹 서비스 개발자",
    description: "시작하기 전에 망할 이유부터 찾아주는 AI 웹사이트를 만드는 Mikey예요.",
    images: [
      {
        url: "/twitter-image.png",
        width: 1200,
        height: 630,
        alt: "시작하기 전에 망할 이유부터 찾아주는 AI 웹사이트를 만드는 Mikey. 점수 그림.",
      },
    ],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1c1e22" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
