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
  /** What Mikey built directly, one line per row. */
  built: string;
  featuredProblem: string;
  featuredDesign: string;
  featuredBuild: string;
  featuredVerify: string;
  projects: Project[];
};

export const STORAGE_KEY = "landing-content-v5";

export const defaultContent: SiteContent = {
  name: "Mikey",
  role: "AI 웹 서비스 개발자",
  headline: "시작하기 전에, 망할 이유부터 찾아주는 AI 웹사이트를 만들어요.",
  subheadline:
    "안녕하세요, Mikey예요. 계획을 넣으면 돈·손님·법·운영 네 쪽에서 위험한 점을 먼저 알려주는 서비스를 만들고 있어요.",
  philosophy:
    "자동차는 팔기 전에 부딪혀 보는 시험을 해요. 큰일도 시작하기 전에 약한 곳부터 찾아야 해요.",
  about:
    "AI 수업을 세 개 마쳤고, 지금은 빅데이터 과정을 듣고 있어요. 배운 건 말로만 하지 않고 직접 만들어서 보여줘요.",
  built:
    "돈·손님·법·운영, 네 쪽에서 따져보는 AI를 만들었어요\n이 화면과 관리자 페이지, 문의 폼을 직접 만들었어요\n점수보다 질문을 먼저 보여주게 정했어요",
  featuredProblem:
    "시작하고 나서야 약한 곳이 보이면, 되돌리기 어려워요.",
  featuredDesign:
    "필요한 AI 기능만 골라 쓰는 자판기처럼 만들고 있어요. 크레딧·결제는 준비 중이에요.",
  featuredBuild:
    "이 사이트와 같은 기술로 만들었어요. 네 쪽에서 따져보는 AI가 핵심이에요.",
  featuredVerify:
    "시작하기 전에 위험한 곳과 먼저 답할 질문을 볼 수 있어요. 위 예시에서 바로 눌러보세요.",
  projects: [
    {
      title: "스킬자판기 · AI 크래시테스트",
      description:
        "계획을 넣으면 돈·손님·법·운영 네 쪽에서 위험한 점을 찾아줘요. 지금은 샘플이 공개돼 있고, 크레딧·결제는 준비 중이에요.",
      tags: "Next.js, Supabase, AI 에이전트",
    },
    {
      title: "학교에서 물건 팔 준비",
      description:
        "물건 구하기부터 남은 개수와 남는 돈 확인까지, 팔 준비를 기록해요.",
      tags: "학교 장터, 자동 관리",
    },
    {
      title: "관리자 페이지가 있는 웹사이트",
      description:
        "글을 바꾸는 관리자 페이지와 자료 저장이 되는 웹사이트예요.",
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


/**
 * Old default copy (pre plain-language rewrite). Stored content that still
 * equals an old default is treated as "never edited" and upgraded to the
 * new default, so production (Supabase) shows the easy copy without an
 * admin save. Anything the owner actually changed is kept as-is.
 */
const LEGACY_DEFAULTS: Partial<Record<(typeof STRING_KEYS)[number], string | string[]>> = {
  name: "마이키",
  headline: "실행 전에 실패할 이유부터 찾는 AI 웹 개발자, 마이키입니다.",
  subheadline: [
    "AI 웹 서비스 개발자 마이키의 포트폴리오입니다. 만든 것으로 증명합니다.",
    "안녕하세요, 마이키예요. 계획을 넣으면 돈·손님·법·운영 네 쪽에서 위험한 점을 먼저 알려주는 서비스를 만들고 있어요.",
  ],
  philosophy:
    "자동차는 출시 전에 충돌 테스트를 받습니다. 중요한 결정도 실행 전에 검증해야 합니다.",
  about:
    "OpenAI Academy 수료. 빅데이터 전문가 과정 수강 중. 배운 기술은 실제 서비스로 만들어 검증합니다.",
  built:
    "네 방향 AI 토론 엔진 설계\nNext.js 화면·관리자·문의 폼 구현\n점수 기준을 공개한 위험 진단 설계",
  featuredProblem: "되돌리기 어려운 결정, 약점은 실행 후에 드러납니다.",
  featuredDesign: "AI 스킬을 골라 쓴 만큼만 결제. 대표 상품은 크래시테스트.",
  featuredBuild: "Next.js + Supabase. 네 방향 AI 토론 엔진.",
  featuredVerify: [
    "점수는 성공 확률이 아닌 위험 진단. 아래 샘플에서 바로 확인.",
    "점수는 성공할 확률이 아니에요. 위험한 곳을 알려주는 숫자예요. 아래 예시에서 바로 볼 수 있어요.",
  ],
};

const LEGACY_PROJECT_TITLES = [
  "스킬자판기 · AI 크래시테스트",
  "학교 마켓플레이스 운영 준비",
  "Next.js + Supabase 웹 프로젝트",
];

/** Merge untrusted JSON (Supabase row, localStorage, admin PUT) over defaults. */
export function mergeContent(raw: unknown): SiteContent {
  if (!raw || typeof raw !== "object") return defaultContent;
  const input = raw as Record<string, unknown>;
  const merged: SiteContent = { ...defaultContent };
  for (const key of STRING_KEYS) {
    const value = input[key];
    if (typeof value === "string" && value.trim()) {
      // Upgrade untouched old defaults to the new plain-language copy.
      const legacy = LEGACY_DEFAULTS[key];
      const isLegacy = Array.isArray(legacy)
        ? legacy.includes(value.trim())
        : value.trim() === legacy;
      if (!isLegacy) {
        merged[key] = value.slice(0, 2000);
      }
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
    const untouchedLegacy =
      projects.length === LEGACY_PROJECT_TITLES.length &&
      projects.every((p, i) => p.title === LEGACY_PROJECT_TITLES[i]);
    if (projects.length && !untouchedLegacy) merged.projects = projects;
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
