/**
 * Editable site content.
 *
 * Server storage (Supabase, see lib/server-content.ts) is the source of
 * truth when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set, so edits
 * made in /admin show up for every visitor. localStorage below is only an
 * offline fallback for when the server env is not configured yet.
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
  /** What 마이키 built directly, one line per row. */
  built: string;
  featuredProblem: string;
  featuredDesign: string;
  featuredBuild: string;
  featuredVerify: string;
  projects: Project[];
};

export const STORAGE_KEY = "landing-content-v4";

export const defaultContent: SiteContent = {
  name: "마이키",
  role: "AI 웹 서비스 개발자",
  headline: "실행 전에 실패할 이유부터 찾는 AI 웹 개발자, 마이키입니다.",
  subheadline:
    "AI 웹 서비스 개발자 마이키의 포트폴리오입니다. 만든 것으로 증명합니다.",
  philosophy:
    "자동차는 출시 전에 충돌 테스트를 받습니다. 중요한 결정도 실행 전에 검증해야 합니다.",
  about:
    "OpenAI Academy 수료. 빅데이터 전문가 과정 수강 중. 배운 기술은 실제 서비스로 만들어 검증합니다.",
  built:
    "네 방향 AI 토론 엔진 설계\nNext.js 화면·관리자·문의 폼 구현\n점수 기준을 공개한 위험 진단 설계",
  featuredProblem:
    "되돌리기 어려운 결정, 약점은 실행 후에 드러납니다.",
  featuredDesign:
    "AI 스킬을 골라 쓴 만큼만 결제. 대표 상품은 크래시테스트.",
  featuredBuild:
    "Next.js + Supabase. 네 방향 AI 토론 엔진.",
  featuredVerify:
    "점수는 성공 확률이 아닌 위험 진단. 아래 샘플에서 바로 확인.",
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

const STRING_KEYS = [
  "name",
  "role",
  "headline",
  "subheadline",
  "philosophy",
  "about",
  "built",
  "featuredProblem",
  "featuredDesign",
  "featuredBuild",
  "featuredVerify",
] as const;

/** Merge untrusted JSON (Supabase row, localStorage, admin PUT) over defaults. */
export function mergeContent(raw: unknown): SiteContent {
  if (!raw || typeof raw !== "object") return defaultContent;
  const input = raw as Record<string, unknown>;
  const merged: SiteContent = { ...defaultContent };
  for (const key of STRING_KEYS) {
    const value = input[key];
    if (typeof value === "string" && value.trim()) {
      merged[key] = value.slice(0, 2000);
    }
  }
  if (Array.isArray(input.projects)) {
    const projects = input.projects
      .filter((p): p is Record<string, unknown> => !!p && typeof p === "object")
      .slice(0, 12)
      .map((p) => ({
        title: String(p.title ?? "").slice(0, 200),
        description: String(p.description ?? "").slice(0, 1000),
        tags: String(p.tags ?? "").slice(0, 300),
      }))
      .filter((p) => p.title.trim());
    if (projects.length) merged.projects = projects;
  }
  return merged;
}

export function loadContent(): SiteContent {
  if (typeof window === "undefined") return defaultContent;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    return mergeContent(JSON.parse(raw));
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
