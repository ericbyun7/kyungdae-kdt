import HomeClient from "@/components/HomeClient";
import { getServerContent } from "@/lib/server-content";

// Content comes from Supabase when configured, so admin edits are visible
// to every visitor without a redeploy.
export const dynamic = "force-dynamic";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "AI 웹 서비스 개발자는 무슨 일을 하나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI가 들어간 웹사이트를 처음부터 끝까지 만드는 일이에요.",
      },
    },
    {
      "@type": "Question",
      name: "점수가 높으면 꼭 성공하나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "아니요. 위험한 곳이 얼마나 많은지 알려주는 숫자예요.",
      },
    },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mikey",
  jobTitle: "AI 웹 서비스 개발자",
  description:
    "시작하기 전에 망할 이유부터 찾아주는 AI 웹사이트를 만드는 Mikey예요.",
};

export default async function Page() {
  const { content, mode } = await getServerContent();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient initialContent={content} serverStored={mode === "supabase"} />
    </>
  );
}
