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
        text: "AI를 붙인 웹 서비스를 기획부터 배포까지 만드는 일입니다. AI 기능이 실제 사용 흐름과 수익 구조 안에 들어가도록 설계합니다.",
      },
    },
    {
      "@type": "Question",
      name: "AI 크래시테스트 점수는 성공 확률인가요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "아닙니다. 평가 기준을 공개한 위험 진단이며, 계산 가능한 항목과 AI의 정성 판단을 구분해 표시합니다.",
      },
    },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "마이키",
  jobTitle: "AI 웹 서비스 개발자",
  description:
    "실행 전에 실패할 이유부터 찾는 AI 웹 서비스 개발자 마이키의 포트폴리오.",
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
