"use client";

import { useEffect, useRef, useState } from "react";
import {
  runCrashTest,
  DEMO_MAX_INPUT,
  type CrashReport,
} from "@/lib/crash";
import Gauge from "./Gauge";

const SAMPLE_PLAN =
  "대출을 받아 무인 카페를 열고, 혼자 운영하면서 월세와 고정비를 감당할 계획입니다.";

export default function CrashDemo({ sampleSignal = 0 }: { sampleSignal?: number }) {
  const [plan, setPlan] = useState("");
  const [report, setReport] = useState<CrashReport | null>(null);
  const [shownPlan, setShownPlan] = useState("");
  const [isSample, setIsSample] = useState(false);
  // Bumping runId remounts the result so the needle sweep replays every run.
  const [runId, setRunId] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const showSample = () => {
    setShownPlan(SAMPLE_PLAN);
    setIsSample(true);
    setReport(runCrashTest(SAMPLE_PLAN));
    setRunId((n) => n + 1);
  };

  // Hero "샘플 결과 보기": one click scrolls here AND opens the result.
  useEffect(() => {
    if (sampleSignal > 0) {
      showSample();
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sampleSignal]);

  const runMine = () => {
    if (!plan.trim()) return;
    setShownPlan(plan.trim());
    setIsSample(false);
    setReport(runCrashTest(plan));
    setRunId((n) => n + 1);
  };

  const { total, biggestRisk, insufficient, questions, results, scoredCount } =
    report ?? {
      total: null,
      biggestRisk: null,
      insufficient: false,
      questions: [],
      results: [],
      scoredCount: 0,
    };

  return (
    <div className="rig" ref={rootRef}>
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
        샘플 체험입니다. 입력에 없는 내용은 지어내지 않고 ‘정보 없음’으로
        표시해요.
      </p>

      {report && (
        <div className="result" key={runId}>
          <p className="sample-plan">
            {isSample ? "예시 계획" : "내 계획"}: “{shownPlan}”
          </p>

          {/* Questions before scores: a score is not a success probability. */}
          <article className="summary-card questions-first">
            <span>다음에 확인할 질문</span>
            {insufficient && (
              <strong>정보가 부족해요. 점수보다 이 질문에 먼저 답해 보세요.</strong>
            )}
            <ul className="question-list">
              {questions.map((q) => (
                <li key={q.direction}>
                  <b>{q.direction}</b> {q.question}
                </li>
              ))}
            </ul>
          </article>

          <div className="result-top">
            {total !== null ? (
              <Gauge
                score={total}
                animate
                title={`${total}점`}
                caption={`종합 안전도 · ${scoredCount}/4 방향만 채점`}
                stamp="CRASH TEST"
              />
            ) : (
              <div className="gauge gauge-unknown">
                <strong>채점 불가</strong>
                <span>입력에서 판단할 근거를 찾지 못했어요.</span>
              </div>
            )}
            <div className="summary-stack">
              {biggestRisk ? (
                <article className="summary-card danger">
                  <span>가장 큰 위험 1개</span>
                  <strong>
                    {biggestRisk.direction} — {biggestRisk.finding}
                  </strong>
                </article>
              ) : (
                <article className="summary-card danger">
                  <span>가장 큰 위험 1개</span>
                  <strong>
                    아직 말할 수 없어요. 입력에 위험 신호가 없어서, 없는
                    위험을 지어내지 않습니다.
                  </strong>
                </article>
              )}
              <article className="summary-card next">
                <span>점수 읽는 법</span>
                <strong>
                  점수는 성공 확률이 아니에요. 입력에 언급된 것만 채점했고,
                  나머지는 정보 없음입니다.
                </strong>
              </article>
            </div>
          </div>

          <div className="attacks">
            {results.map((r, i) => (
              <article
                key={r.direction}
                style={{ animationDelay: `${0.45 + i * 0.08}s` }}
                className={`attack ${
                  r.status === "unknown"
                    ? "unknown"
                    : (r.score ?? 100) < 45
                      ? "danger"
                      : (r.score ?? 100) < 65
                        ? "warn"
                        : ""
                }`}
              >
                <h3>{r.direction} 공격</h3>
                {r.status === "unknown" ? (
                  <>
                    <span className="level unknown">？ 정보 없음</span>
                    <div className="score">
                      —
                      <small> 채점 안 함</small>
                    </div>
                  </>
                ) : (
                  <>
                    <span
                      className={`level ${(r.score ?? 100) < 45 ? "danger" : (r.score ?? 100) < 65 ? "warn" : "ok"}`}
                    >
                      {(r.score ?? 100) < 45
                        ? "⛔ 위험"
                        : (r.score ?? 100) < 65
                          ? "⚠ 주의"
                          : "✓ 양호"}
                    </span>
                    <div className="score">
                      {r.score}
                      <small> / 100 안전도</small>
                    </div>
                  </>
                )}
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
          placeholder="예: 무료 반려식물 기록 앱"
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
