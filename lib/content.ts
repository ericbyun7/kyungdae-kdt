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

export const STORAGE_KEY = "landing-content-v3";

export const defaultContent: SiteContent = {
  name: "마이키",
  role: "AI 웹 서비스 개발자",
  headline: "아이디어를 설계하고, 작동하는 서비스로 만듭니다.",
  subheadline:
    "AI 웹 서비스 개발자 마이키입니다. 대표 프로젝트, AI 크래시테스트를 직접 체험해 보세요.",
  philosophy:
    "자동차는 출시 전에 충돌 테스트를 받습니다. 중요한 결정도 실행 전에 검증해야 합니다.",
  about:
    "OpenAI Academy 수료. 빅데이터 전문가 과정 수강 중. 배운 기술은 실제 서비스로 만들어 검증합니다.",
  featuredProblem:
    "되돌리기 어려운 결정, 약점은 실행 후에 드러납니다.",
  featuredDesign:
    "AI 스킬을 골라 쓴 만큼만 결제. 대표 상품은 크래시테스트.",
  featuredBuild:
    "Next.js + Supabase. 네 방향 AI 토론 엔진.",
  featuredVerify:
    "점수는 성공 확률이 아닌 위험 진단. 위 체험에서 바로 확인.",
  projects: [
    {
      title: "스킬자판기 · AI 크래시테스트",
      description:
        "계획을 네 방향에서 공격하는 AI 검증 서비스.",
      tags: "Next.js, Supabase, AI 에이전트",
    },
    {
      title: "학교 마켓플레이스 운영 준비",
      description:
        "소싱부터 재고·마진 점검까지, 판매 준비 기록.",
      tags: "마켓플레이스, 운영 자동화",
    },
    {
      title: "Next.js + Supabase 웹 프로젝트",
      description:
        "관리자 페이지와 데이터 연동을 갖춘 웹 프로젝트.",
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
