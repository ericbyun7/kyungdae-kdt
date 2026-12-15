/**
 * Editable site content.
 *
 * The /admin page edits these fields and persists them to localStorage
 * (key: STORAGE_KEY). The shape is intentionally flat JSON so the storage
 * layer can later be swapped for Supabase: replace loadContent/saveContent
 * with Supabase queries and keep every component unchanged.
 *
 * Fields marked [수정 가능] are meant to be replaced with the owner's real
 * details in /admin. Do not invent career or education history here.
 */

export type Project = {
  title: string;
  description: string;
  tags: string;
};

export type SiteContent = {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  philosophy: string;
  about: string;
  featuredProblem: string;
  featuredDesign: string;
  featuredBuild: string;
  featuredVerify: string;
  projects: Project[];
};

export const STORAGE_KEY = "landing-content-v1";

export const defaultContent: SiteContent = {
  name: "변변도혜",
  role: "AI 웹 서비스 개발자",
  headline: "아이디어를 설계하고, 작동하는 서비스로 만듭니다.",
  subheadline:
    "AI를 경영과 비즈니스에 적용하는 일을 공부하며, Next.js와 Supabase로 실제로 돌아가는 웹 서비스를 만들고 있습니다. 대표 프로젝트는 AI 스킬을 골라 바로 써보는 스킬자판기와, 계획을 실행 전에 충돌 테스트하는 AI 크래시테스트입니다.",
  philosophy:
    "자동차는 출시 전에 충돌 테스트를 받습니다. 중요한 결정도 실패하고 나서가 아니라, 실행하기 전에 검증해야 한다고 생각합니다. 그래서 만드는 서비스마다 '먼저 부딪혀 보고, 근거를 남기는' 구조를 넣습니다.",
  about:
    "OpenAI Academy의 AI Foundations, Applied AI Foundations, Agents and Workflows 과정을 수료했고, 지금은 빅데이터 전문가 교육 과정을 수강 중입니다. 학교 마켓플레이스 판매를 준비하며 소싱과 공급 조건, 운영 자동화를 공부했고, 뉴스 사이트 클론과 Next.js·Supabase 웹사이트를 만들며 관리자 페이지와 데이터 연동을 익혔습니다. 배운 기술을 실제 서비스로 만들어 검증하는 과정 자체를 포트폴리오로 남기고 있습니다.",
  featuredProblem:
    "계약서, 견적서, 창업 계획처럼 한 번 결정하면 되돌리기 어려운 일은, 실행하고 나서야 약점이 드러납니다. 혼자 검토하면 자기 가정을 의심하기 어렵고, 전문가 검토는 비싸고 느립니다.",
  featuredDesign:
    "스킬자판기는 AI 스킬을 자판기처럼 골라 쓴 만큼만 내는 웹앱입니다. 대표 상품인 AI 크래시테스트는 계획을 재무·시장·법률·운영 네 방향에서 공격해 위험 점수와 실패 원인, 개선안을 보여줍니다. 고친 뒤 재검증하면 전후를 비교할 수 있어 다시 찾게 되는 구조입니다.",
  featuredBuild:
    "Next.js와 Supabase로 스킬 선택, 실행, 크레딧 차감, 결과 이력을 구현합니다. 반대회의 엔진(옹호·반대·숫자·약관 역할의 AI 토론)이 크래시테스트의 공격을 맡습니다. 이 랜딩페이지의 미니 체험이 그 축소판입니다.",
  featuredVerify:
    "점수는 성공 확률이 아니라 평가 기준을 공개한 위험 진단입니다. 계산 가능한 항목과 AI의 정성 판단을 구분해 표시하고, 개선 전후 결과를 나란히 보여줘 검증 가능하게 만듭니다. 이 페이지의 미니 체험에서 입력한 계획이 네 방향 공격 카드와 종합 판정으로 바뀌는 과정을 바로 확인할 수 있습니다.",
  projects: [
    {
      title: "스킬자판기 · AI 크래시테스트",
      description:
        "AI 스킬 종량제 웹앱. 대표 상품 크래시테스트가 계획을 네 방향에서 공격해 위험 점수와 개선안을 제시합니다.",
      tags: "Next.js, Supabase, AI 에이전트",
    },
    {
      title: "학교 마켓플레이스 운영 준비",
      description:
        "소싱과 공급 조건을 정리하고, 재고·마진·문의 점검을 돕는 운영판으로 판매 준비 과정을 기록했습니다.",
      tags: "마켓플레이스, 운영 자동화",
    },
    {
      title: "Next.js + Supabase 웹 프로젝트",
      description:
        "교육 과정 과제로 뉴스 사이트 클론과 Next.js·Supabase 웹사이트를 만들며 관리자 페이지와 데이터 연동을 익혔습니다.",
      tags: "Next.js, Supabase",
    },
  ],
};

export function loadContent(): SiteContent {
  if (typeof window === "undefined") return defaultContent;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return { ...defaultContent, ...parsed };
  } catch {
    return defaultContent;
  }
}

export function saveContent(content: SiteContent): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function resetContent(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
