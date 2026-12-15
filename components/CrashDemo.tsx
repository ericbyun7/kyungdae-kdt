"use client";

import { useState } from "react";
import { runCrashTest, DEMO_MAX_INPUT, type AttackResult } from "@/lib/crash";
import Gauge from "./Gauge";

const SAMPLE_PLAN =
  "대출을 받아 무인 카페를 열고, 혼자 운영하면서 월세와 고정비를 감당할 계획입니다.";

export default function CrashDemo() {
  const [plan, setPlan] = useState("");
  const [results, setResults] = useState<AttackResult[] | null>(null);
  const [shownPlan, setShownPlan] = useState("");
  // Bumping runId remounts the result so the needle sweep replays every run.
  const [runId, setRunId] = useState(0);

  const showSample = () => {
    setShownPlan(SAMPLE_PLAN);
    setResults(runCrashTest(SAMPLE_PLAN));
    setRunId((n) => n + 1);
  };

  const runMine = () => {
    if (!plan.trim()) return;
    setShownPlan(plan.trim());
    setResults(runCrashTest(plan));
    setRunId((n) => n + 1);
  };

  const total = results
    ? Math.round(results.reduce((s, r) => s + r.score, 0) / results.length)
    : null;
  const worst = results
    ? [...results].sort((a, b) => a.score - b.score)[0]
    : null;

  return (
    <div className="rig">
      <div className="sample-head">
        <div>
          <strong>빈 입력창부터 보지 마세요.</strong>
          <span>예시 계획의 결과부터 바로 보여드립니다.</span>
        </div>
        <button type="button" className="btn primary" onClick={showSample}>
          샘플 결과 보기
        </button>
      </div>
      <p className="demo-note">
        샘플 체험입니다. 규칙 기반 축소판이라 점수는 예시예요.
      </p>

      {results && total !== null && worst && (
        <div className="result" key={runId}>
          <p className="sample-plan">예시 계획: “{shownPlan}”</p>
          <div className="result-top">
            <Gauge
              score={total}
              animate
              title={`${total}점`}
              caption="종합 안전도"
              stamp="CRASH TEST"
            />
            <div className="summary-stack">
              <article className="summary-card danger">
                <span>가장 큰 위험 1개</span>
                <strong>
                  {worst.direction} — {worst.finding}
                </strong>
              </article>
              <article className="summary-card next">
                <span>다음에 확인할 일 1개</span>
                <strong>{worst.question}</strong>
              </article>
            </div>
          </div>
          <p className="verdict">
            종합 안전도 {total}점
            <span className="stamp">
              {total < 50 ? "고위험" : total < 70 ? "보완 필요" : "실행 검토"}
            </span>
          </p>
          <div className="attacks">
            {results.map((r, i) => (
              <article
                key={r.direction}
                style={{ animationDelay: `${0.45 + i * 0.08}s` }}
                className={`attack ${r.score < 45 ? "danger" : r.score < 65 ? "warn" : ""}`}
              >
                <h3>{r.direction} 공격</h3>
                <span
                  className={`level ${r.score < 45 ? "danger" : r.score < 65 ? "warn" : "ok"}`}
                >
                  {r.score < 45 ? "⛔ 위험" : r.score < 65 ? "⚠ 주의" : "✓ 양호"}
                </span>
                <div className="score">
                  {r.score}
                  <small> / 100 안전도</small>
                </div>
                <p>{r.finding}</p>
                <p className="q">{r.question}</p>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="custom-plan">
        <label htmlFor="plan">내 계획도 넣어보기</label>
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
          <button
            type="button"
            className="btn ghost"
            onClick={runMine}
            disabled={!plan.trim()}
          >
            내 계획 검증
          </button>
        </div>
      </div>
    </div>
  );
}
