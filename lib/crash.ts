/**
 * Mini crash-test demo analysis.
 *
 * Client-side, rule-based DEMO only — no AI model is called.
 * Honesty rule: a direction is only scored when the input actually
 * mentions something about it. Missing areas are "정보 없음" with a
 * question to check, never invented praise or invented facts.
 */

export type DirectionStatus = "risk" | "mentioned" | "unknown";

export type AttackResult = {
  direction: "재무" | "시장" | "법률" | "운영";
  status: DirectionStatus;
  /** 0-100, higher = safer. null when the input says nothing (정보 없음). */
  score: number | null;
  /** Words actually found in the input for this direction. */
  signals: string[];
  finding: string;
  question: string;
};

export type CrashReport = {
  results: AttackResult[];
  /** Average of scored directions only; null when nothing could be scored. */
  total: number | null;
  scoredCount: number;
  /** Lowest-scored direction with real signals; null if none. */
  biggestRisk: AttackResult | null;
  /** True when too little is known to judge (short/vague input). */
  insufficient: boolean;
  /** Questions to check next, unknown areas first. */
  questions: { direction: AttackResult["direction"]; question: string }[];
};

const MAX_INPUT = 500;

type Rule = {
  direction: AttackResult["direction"];
  riskWords: string[];
  safeWords: string[];
  /** What to look for, named in the 정보 없음 message. */
  topic: string;
  riskFinding: (signals: string[]) => string;
  mentionedFinding: (signals: string[]) => string;
  question: string;
};

const quote = (signals: string[]) =>
  signals.map((s) => `‘${s}’`).join(", ");

const RULES: Rule[] = [
  {
    direction: "재무",
    riskWords: ["대출", "빚", "전재산", "보증금", "월세", "고정비", "인테리어", "장비", "무료"],
    safeWords: ["예산", "손익분기", "현금흐름", "예비비", "단계별", "유료", "구독", "수익"],
    topic: "돈이 들어오고 나가는 계획",
    riskFinding: (s) =>
      `입력에 ${quote(s)} 표현이 있어요. 매출이 늦어져도 버틸 현금이 있는지부터 확인하세요.`,
    mentionedFinding: (s) =>
      `입력에 ${quote(s)} 언급이 있어요. 그 숫자가 매출 0인 달에도 버티는지 확인하세요.`,
    question: "매출이 0인 상태로 몇 개월을 버틸 수 있습니까?",
  },
  {
    direction: "시장",
    riskWords: ["무인", "유행", "핫한", "누구나", "대박", "경쟁자 없"],
    safeWords: ["고객", "수요", "사전예약", "인터뷰", "타깃", "차별", "사용자"],
    topic: "누가 왜 사는지",
    riskFinding: (s) =>
      `입력에 ${quote(s)} 표현이 있어요. 고객이 누구인지, 왜 지금 사야 하는지가 먼저 필요합니다.`,
    mentionedFinding: (s) =>
      `입력에 ${quote(s)} 언급이 있어요. 그 고객이 이미 돈을 쓰고 있는 대안이 무엇인지 확인하세요.`,
    question: "첫 고객 10명은 누구이고, 어디서 만납니까?",
  },
  {
    direction: "법률",
    riskWords: ["계약", "동업", "지분", "개인정보", "환불", "광고", "상표"],
    safeWords: ["계약서", "허가", "신고", "약관", "검토"],
    topic: "계약·허가·약관",
    riskFinding: (s) =>
      `입력에 ${quote(s)} 표현이 있어요. 실행 뒤에 조건을 확인하면 되돌리는 비용이 더 커집니다.`,
    mentionedFinding: (s) =>
      `입력에 ${quote(s)} 언급이 있어요. 서명 전에 해지 조건부터 읽으세요.`,
    question: "이 계획을 멈춰야 할 때, 계약상 무엇이 발목을 잡습니까?",
  },
  {
    direction: "운영",
    riskWords: ["혼자", "24시간", "매일", "수작업", "전화", "배달"],
    safeWords: ["자동화", "매뉴얼", "대체", "백업", "시스템", "팀"],
    topic: "누가 어떻게 운영하는지",
    riskFinding: (s) =>
      `입력에 ${quote(s)} 표현이 있어요. 운영이 한 사람의 시간에 묶이면 아픈 날 하루가 전체 중단이 됩니다.`,
    mentionedFinding: (s) =>
      `입력에 ${quote(s)} 언급이 있어요. 가장 자주 반복되는 일부터 시스템으로 옮기세요.`,
    question: "당신이 일주일 쉬면 무엇이 멈춥니까?",
  },
];

function hits(text: string, words: string[]): string[] {
  return words.filter((w) => text.includes(w));
}

const REVENUE_WORDS = ["유료", "구독", "수익", "매출", "판매", "가격", "결제"];

/** Free plan with no revenue mentioned: ask about time/cost burden, not runway. */
function isFreeNoRevenue(text: string): boolean {
  return text.includes("무료") && !REVENUE_WORDS.some((w) => text.includes(w));
}

/** Target-audience mentions: knowing who is not knowing why they use/pay. */
const AUDIENCE_WORDS = [
  "동네 주민", "1인 가구", "신혼부부", "자영업자", "소상공인", "직장인",
  "대학생", "고등학생", "중학생", "초등학생", "프리랜서", "창업자",
  "사장님", "부모님", "어르신", "반려인", "초보자", "회사원", "보호자",
  "관광객", "외국인", "투자자", "개발자", "디자이너", "마케터",
  "주민", "학생", "부모", "주부", "어린이", "청소년", "노인", "농민",
  "환자", "교사", "선생님",
];
const REASON_WORDS = [
  "불편", "필요", "문제", "결제", "구매", "대안", "인터뷰", "사전예약",
  "수요", "원하", "고민", "아끼", "절약", "줄여",
];

function questionFor(rule: Rule, freeNoRevenue: boolean): string {
  if (!freeNoRevenue) return rule.question;
  if (rule.direction === "재무")
    return "이용자가 없어도 운영에 드는 시간과 비용을 감당할 수 있나요?";
  if (rule.direction === "시장")
    return "첫 이용자 10명은 누구이고, 어디서 만납니까?";
  return rule.question;
}

export function runCrashTest(plan: string): CrashReport {
  const text = plan.slice(0, MAX_INPUT).trim();
  const freeNoRevenue = isFreeNoRevenue(text);
  const results: AttackResult[] = RULES.map((rule) => {
    const risk = hits(text, rule.riskWords);
    const safe = hits(text, rule.safeWords);
    const signals = [...risk, ...safe];
    // Partial market info: audience named, but no reason to use/pay.
    // Split known/unknown instead of marking the whole section unknown.
    if (rule.direction === "시장") {
      const audience = hits(text, AUDIENCE_WORDS).slice(0, 1);
      const hasReason = REASON_WORDS.some((w) => text.includes(w));
      if (audience.length > 0 && hasReason && signals.length === 0) {
        const reasons = hits(text, REASON_WORDS);
        return {
          direction: rule.direction,
          status: "mentioned",
          score: 62,
          signals: [...audience, ...reasons],
          finding: `대상: ${audience[0]} / 왜 쓸지: 입력에 ${quote(reasons)} 언급이 있어요. 그 불편이 실제로 돈을 낼 만큼 큰지 확인하세요.`,
          question: questionFor(rule, freeNoRevenue),
        };
      }
      if (audience.length > 0 && !hasReason && signals.length === 0) {
        const who = freeNoRevenue ? "이용자" : "고객";
        return {
          direction: rule.direction,
          status: "unknown",
          score: null,
          signals: audience,
          finding: `대상: ${audience[0]} / 왜 쓰거나 결제할지: 정보 없음. 대상은 적혀 있지만, 그 사람들이 왜 쓰거나 결제할지는 입력에 없어요.`,
          question: `${audience[0]}이(가) 왜 쓰거나 결제할까요? 첫 ${who} 10명은 어디서 만나나요?`,
        };
      }
    }
    if (signals.length === 0) {
      return {
        direction: rule.direction,
        status: "unknown",
        score: null,
        signals: [],
        finding: `정보 없음 — 입력에서 ${rule.topic} 언급을 찾지 못했어요. 모르는 건 모른다고 표시합니다.`,
        question: questionFor(rule, freeNoRevenue),
      };
    }
    const score = Math.max(
      8,
      Math.min(94, Math.round(58 + safe.length * 9 - risk.length * 13)),
    );
    const isRisk = risk.length > 0 && score < 58;
    const adaptFree = rule.direction === "재무" && freeNoRevenue;
    return {
      direction: rule.direction,
      status: isRisk ? "risk" : "mentioned",
      score,
      signals,
      finding: adaptFree
        ? `입력에 ${quote(signals)} 표현이 있어요. 수익 방식은 정보 없음이에요. 운영에 드는 시간과 비용을 누가 감당하는지가 먼저입니다.`
        : isRisk
          ? rule.riskFinding(risk)
          : rule.mentionedFinding(signals),
      question: questionFor(rule, freeNoRevenue),
    };
  });

  const scored = results.filter((r) => r.score !== null);
  const total =
    scored.length > 0
      ? Math.round(
          scored.reduce((s, r) => s + (r.score ?? 0), 0) / scored.length,
        )
      : null;
  const biggestRisk =
    scored.length > 0
      ? [...scored].sort((a, b) => (a.score ?? 0) - (b.score ?? 0))[0]
      : null;
  // Too little known to judge: almost nothing mentioned, or very short.
  const insufficient = scored.length <= 1 || text.length < 15;
  const questions = [
    ...results.filter((r) => r.status === "unknown"),
    ...results.filter((r) => r.status !== "unknown"),
  ].map((r) => ({ direction: r.direction, question: r.question }));

  return {
    results,
    total,
    scoredCount: scored.length,
    biggestRisk: insufficient && scored.length === 0 ? null : biggestRisk,
    insufficient,
    questions,
  };
}

export const DEMO_MAX_INPUT = MAX_INPUT;
