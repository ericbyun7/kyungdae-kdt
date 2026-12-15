"use client";

import { useEffect, useState } from "react";
import { loadContent, type SiteContent } from "@/lib/content";
import CrashDemo from "./CrashDemo";
import ContactForm from "./ContactForm";
import Gauge from "./Gauge";

const FACTS: [string, string][] = [
  ["3개", "마친 AI 수업"],
  ["듣는 중", "빅데이터 과정"],
  ["1개", "대표로 만든 것"],
];


const STACK: [string, string][] = [
  ["Next.js", "화면 만들기"],
  ["Supabase", "자료 저장"],
  ["Nodemailer", "문의 메일 받기"],
  ["AI", "네 쪽에서 따져보기"],
  ["자동화", "반복 일 줄이기"],
];

const FAQ: [string, string][] = [
  [
    "AI 웹 서비스 개발자는 무슨 일을 하나요?",
    "AI가 들어간 웹사이트를 처음부터 끝까지 만들어요.",
  ],
  [
    "점수가 높으면 꼭 성공하나요?",
    "아니요. 위험한 곳이 얼마나 많은지 알려주는 숫자예요.",
  ],
  [
    "스킬자판기는 어떻게 돈을 내나요?",
    "매달 내는 게 아니에요. 한 번 쓸 때마다 조금씩 내요.",
  ],
  ["문의는 어떻게 하나요?", "아래 칸에 써서 보내면 메일로 답해요."],
];


function Icon({ d }: { d: string }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FLOW: [string, string, string][] = [
  ["M10 8h28v32H10z M16 17h16 M16 25h16 M16 33h9", "계획 쓰기", "한두 문장"],
  ["M24 6v10 M10 14l8 7 M38 14l-8 7 M24 24l-9 18 M24 24l9 18 M15 42h18", "네 쪽에서 따지기", "돈·손님·법·운영"],
  ["M10 12h28v24H10z M17 24l5 5 9-11", "질문과 점수", "먼저 답할 것"],
];

function CrashFlow() {
  return (
    <div className="flow" aria-label="예시가 돌아가는 순서">
      {FLOW.map(([d, title, cap], i) => (
        <div className="flow-wrap" key={title}>
          <article className="flow-step">
            <Icon d={d} />
            <strong>{title}</strong>
            <span>{cap}</span>
          </article>
          {i < FLOW.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
        </div>
      ))}
    </div>
  );
}


export default function HomeClient({
  initialContent,
  serverStored,
}: {
  initialContent: SiteContent;
  serverStored: boolean;
}) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [sampleSignal, setSampleSignal] = useState(0);

  useEffect(() => {
    // Server content (Supabase) wins for every visitor. localStorage is
    // only an offline fallback before the server env is configured.
    if (!serverStored) setContent(loadContent());
  }, [serverStored]);

  const steps: [string, string, string][] = [
    ["1", "문제", content.featuredProblem],
    ["2", "생각", content.featuredDesign],
    ["3", "만든 것", content.featuredBuild],
    ["4", "확인", content.featuredVerify],
  ];

  return (
    <>
      <header className="site">
        <div className="wrap nav">
          <a className="brand" href="#top">
            {content.name} <span>| {content.role}</span>
          </a>
          <nav aria-label="주요 섹션">
            <a href="#about">소개</a>
            <a href="#demo">샘플 체험</a>
            <a href="#project">프로젝트</a>
            <a href="#contact">문의</a>
          </nav>
        </div>
        <div className="wrap hero" id="top">
          <div>
            <p className="role">
              {content.name} · {content.role}
            </p>
            <h1>{content.headline}</h1>
            <p className="sub">{content.subheadline}</p>
            <div className="buttons">
              <button
                type="button"
                className="btn primary"
                onClick={() => setSampleSignal((n) => n + 1)}
              >
                샘플 결과 보기
              </button>
              <a className="btn ghost" href="#about">
                마이키 소개
              </a>
            </div>
          </div>
          <Gauge score={73} title="시작 전 점검" caption="돈 · 손님 · 법 · 운영" stamp="CRASH TEST" />
        </div>
        <div className="stripe" aria-hidden="true" />
      </header>

      <main>
        <section id="about" className="alt">
          <div className="wrap">
            <p className="kicker">마이키 소개</p>
            <h2>
              {content.name}, {content.role}
            </h2>
            <p className="big-line">{content.philosophy}</p>
            <p className="lead">{content.about}</p>
            <div className="facts">
              {FACTS.map(([num, label]) => (
                <article className="fact" key={label}>
                  <strong>{num}</strong>
                  <span>{label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="demo">
          <div className="wrap">
            <p className="kicker">샘플 체험</p>
            <h2>예시부터 보세요.</h2>
            <CrashFlow />
            <CrashDemo sampleSignal={sampleSignal} />
          </div>
        </section>

        <section id="project">
          <div className="wrap">
            <p className="kicker">만든 것</p>
            <h2>제가 만든 것, 스킬자판기</h2>
            <p className="lead">말로만 하지 않고, 직접 만든 걸로 보여드릴게요.</p>
            <ul className="built-list">
              {content.built.split("\n").filter(Boolean).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="steps">
              {steps.map(([no, title, body]) => (
                <article className="step" key={no}>
                  <div className="no">{no}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <div className="cards" style={{ marginTop: 28 }}>
              {content.projects.map((p) => (
                <article className="card" key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">{p.tags}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="alt" id="ecosystem">
          <div className="wrap">
            <p className="kicker">블로그 × 채널</p>
            <h2>블로그 3개와 채널 4개도 준비 중이에요.</h2>
            <p className="lead">지금 되는 것만 표시했어요. 나머지는 아직 준비 중이에요.</p>
            <p className="eco-line">
              이 사이트 <b>되는 중</b> · 블로그 3개(AI 사용설명서·실패연구소·소비의 기술) <span className="badge">준비 중</span> · 채널 4개(네이버·인스타·스레드·유튜브) <span className="badge">준비 중</span> · 스킬자판기 <span className="badge">준비 중</span>
            </p>
          </div>
        </section>

        <section id="stack">
          <div className="wrap">
            <p className="kicker">제가 정한 것</p>
            <h2>점수보다 질문을 먼저 보여줘요.</h2>
            <p className="lead">
              점수만 보면 성공할 것처럼 착각하기 쉬워요. 그래서 먼저
              답해야 할 질문을 보여줘요. 쓴 내용에 없는 건 ‘정보 없음’이라고
              솔직히 말해요. 모르는 건 모른다고 말하는 게 제일 중요해요.
            </p>
            <p className="stack-chips" aria-label="쓰는 도구">
              {STACK.map(([tech, why]) => (
                <span className="chip" key={tech}>
                  <b>{tech}</b> {why}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section className="alt" id="faq">
          <div className="wrap">
            <p className="kicker">FAQ</p>
            <h2>자주 묻는 질문</h2>
            {FAQ.map(([q, a]) => (
              <details className="faq" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <p className="kicker">문의</p>
            <h2>문의하기</h2>
            <p className="lead">써서 보내면 제 메일로 와요.</p>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">
          <p>
            {content.name} · {content.role} · <a href="/admin">관리자</a>
          </p>
        </div>
      </footer>
    </>
  );
}
