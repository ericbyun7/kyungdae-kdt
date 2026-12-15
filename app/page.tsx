import HomeClient from "@/components/HomeClient";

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
  name: "변변도혜",
  jobTitle: "AI 웹 서비스 개발자",
  description: "아이디어를 설계하고, 작동하는 서비스로 만드는 AI 웹 서비스 개발자.",
};

export default function Page() {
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
      <HomeClient />
    </>
  );
}
