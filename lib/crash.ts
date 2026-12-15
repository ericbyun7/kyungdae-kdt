/**
 * Mini crash-test demo analysis.
 *
 * This is a client-side, rule-based DEMO for the landing page only.
 * It is not the real AI 크래시테스트 engine: no AI model is called and
 * the scores are illustrative. The UI labels it as a demo.
 */

export type AttackResult = {
  direction: "재무" | "시장" | "법률" | "운영";
  score: number; // 0-100, higher = safer
  finding: string;
  question: string;
};

const MAX_INPUT = 500;

type Rule = {
  direction: AttackResult["direction"];
  base: number;
  riskWords: string[];
  safeWords: string[];
  riskFinding: string;
  safeFinding: string;
  question: string;
};

const RULES: Rule[] = [
  {
    direction: "재무",
    base: 55,
    riskWords: ["대출", "빚", "전재산", "보증금", "월세", "고정비", "인테리어", "장비"],
    safeWords: ["예산", "손익분기", "현금흐름", "예비비", "단계별", "테스트"],
    riskFinding: "초기 고정비와 자금 회수 계획이 약하면, 매출이 늦어지는 순간 현금이 먼저 마릅니다.",
    safeFinding: "자금 계획을 단계로 나눈 점은 좋습니다. 그래도 매출이 3개월 늦어지는 경우를 계산해 보세요.",
    question: "매출이 0인 상태로 몇 개월을 버틸 수 있습니까?",
  },
  {
    direction: "시장",
    base: 52,
    riskWords: ["무인", "유행", "핫한", "누구나", "대박", "경쟁자 없"],
    safeWords: ["고객", "수요", "사전예약", "인터뷰", "타깃", "차별"],
    riskFinding: "고객이 누구인지, 왜 지금 사야 하는지가 흐리면 좋은 제품도 팔리지 않습니다.",
    safeFinding: "고객을 특정한 점은 좋습니다. 그 고객이 이미 돈을 쓰고 있는 대안이 무엇인지 확인하세요.",
    question: "첫 고객 10명은 누구이고, 어디서 만납니까?",
  },
  {
    direction: "법률",
    base: 60,
    riskWords: ["계약", "동업", "지분", "개인정보", "환불", "광고", "상표"],
    safeWords: ["계약서", "허가", "신고", "약관", "검토"],
    riskFinding: "계약·허가·환불 조건을 실행 뒤에 확인하면, 되돌리는 비용이 실행 비용보다 커집니다.",
    safeFinding: "법적 검토를 계획에 넣은 점은 좋습니다. 서명 전에 해지 조건부터 읽으세요.",
    question: "이 계획을 멈춰야 할 때, 계약상 무엇이 발목을 잡습니까?",
  },
  {
    direction: "운영",
    base: 54,
    riskWords: ["혼자", "24시간", "매일", "수작업", "전화", "배달"],
    safeWords: ["자동화", "매뉴얼", "대체", "백업", "시스템"],
    riskFinding: "운영이 한 사람의 시간에 묶이면, 아픈 날 하루가 전체 중단이 됩니다.",
    safeFinding: "자동화와 대체 수단을 생각한 점은 좋습니다. 가장 자주 반복되는 일부터 시스템으로 옮기세요.",
    question: "당신이 일주일 쉬면 무엇이 멈춥니까?",
  },
];

function countHits(text: string, words: string[]): number {
  return words.reduce((sum, w) => sum + (text.includes(w) ? 1 : 0), 0);
}

export function runCrashTest(plan: string): AttackResult[] {
  const text = plan.slice(0, MAX_INPUT);
  return RULES.map((rule) => {
    const risk = countHits(text, rule.riskWords);
    const safe = countHits(text, rule.safeWords);
    const detail = Math.min(text.length / 25, 10); // longer, specific plans score a bit higher
    const score = Math.max(
      8,
      Math.min(94, Math.round(rule.base + detail + safe * 9 - risk * 11)),
    );
    return {
      direction: rule.direction,
      score,
      finding: risk > safe ? rule.riskFinding : rule.safeFinding,
      question: rule.question,
    };
  });
}

export const DEMO_MAX_INPUT = MAX_INPUT;
