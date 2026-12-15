"use client";

import { useState } from "react";
import { runCrashTest, DEMO_MAX_INPUT, type AttackResult } from "@/lib/crash";

export default function CrashDemo() {
  const [plan, setPlan] = useState("");
  const [results, setResults] = useState<AttackResult[] | null>(null);

  const run = () => {
    if (!plan.trim()) return;
    setResults(runCrashTest(plan));
  };

  const total = results
    ? Math.round(results.reduce((s, r) => s + r.score, 0) / results.length)
    : null;

  return (
    <div className="rig">
      <label htmlFor="plan">검증할 계획을 한두 문장으로 적어 보세요</label>
      <textarea
        id="plan"
        value={plan}
        maxLength={DEMO_MAX_INPUT}
        onChange={(e) => setPlan(e.target.value)}
        placeholder="예: 대출을 받아 무인 카페를 열고, 혼자 운영하면서 월세와 고정비를 감당할 계획입니다."
      />
      <div className="meta">
        <span>
          {plan.length} / {DEMO_MAX_INPUT}자
        </span>
        <button type="button" className="btn primary" onClick={run} disabled={!plan.trim()}>
          크래시테스트 실행
        </button>
      </div>
      <p className="demo-note">
        이 체험은 랜딩페이지용 데모입니다. 실제 AI 모델을 호출하지 않는 규칙 기반
        축소판이며, 점수는 예시입니다. 정식 AI 크래시테스트는 반대회의 엔진으로
        근거와 함께 분석합니다.
      </p>

      {results && total !== null && (
        <>
          <div className="attacks">
            {results.map((r) => (
              <article
                key={r.direction}
                className={`attack ${r.score < 45 ? "danger" : r.score < 65 ? "warn" : ""}`}
              >
                <h3>{r.direction} 공격</h3>
                <div className="score">
                  {r.score}
                  <small> / 100 안전도</small>
                </div>
                <p>{r.finding}</p>
                <p className="q">{r.question}</p>
              </article>
            ))}
          </div>
          <p className="verdict">
            종합 안전도 {total}점
            <span className="stamp">{total < 50 ? "고위험" : total < 70 ? "보완 필요" : "실행 검토"}</span>
          </p>
        </>
      )}
    </div>
  );
}
