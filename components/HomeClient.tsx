"use client";

import { useEffect, useState } from "react";
import { loadContent, type SiteContent } from "@/lib/content";
import CrashDemo from "./CrashDemo";
import ContactForm from "./ContactForm";

const FACTS: [string, string][] = [
  ["3", "OpenAI Academy 과정 수료"],
  ["진행 중", "빅데이터 전문가 과정"],
  ["1", "대표 프로젝트, 크래시테스트"],
];

// href가 있는 것만 실제로 연결된 것. 나머지는 준비 중으로 표시한다.
const ECOSYSTEM: { no: string; title: string; desc: string; href: string | null }[] = [
  { no: "01", title: "AI 사용설명서", desc: "AI, 실제로 써먹는 법", href: null },
  { no: "02", title: "실패연구소", desc: "실패 사례 해부", href: null },
  { no: "03", title: "소비의 기술", desc: "돈 새는 결정 막기", href: null },
  { no: "04", title: "채널 4개", desc: "네이버 · 인스타 · 스레드 · 유튜브", href: null },
];

const STACK: [string, string][] = [
  ["Next.js", "화면과 SEO"],
  ["Supabase", "데이터와 로그인"],
  ["Nodemailer", "문의 메일 수신"],
  ["AI 에이전트", "역할 나눈 토론 검증"],
  ["자동화", "생성부터 발행까지"],
];

const FAQ: [string, string][] = [
  [
    "AI 웹 서비스 개발자는 무슨 일을 하나요?",
    "AI를 붙인 웹 서비스를 기획부터 배포까지 만듭니다.",
  ],
  [
    "크래시테스트 점수는 성공 확률인가요?",
    "아니요. 기준을 공개한 위험 진단입니다.",
  ],
  [
    "스킬자판기는 어떻게 돈을 버나요?",
    "구독이 아니라 1회 실행 단위로 판매합니다.",
  ],
  ["문의는 어떻게 하나요?", "아래 폼으로 보내면 이메일로 답합니다."],
];


function Icon({ d }: { d: string }) {
  return (
    <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FLOW: [string, string, string][] = [
  ["M10 8h28v32H10z M16 17h16 M16 25h16 M16 33h9", "계획 입력", "한두 문장"],
  ["M24 6v10 M10 14l8 7 M38 14l-8 7 M24 24l-9 18 M24 24l9 18 M15 42h18", "네 방향 공격", "재무·시장·법률·운영"],
  ["M10 12h28v24H10z M17 24l5 5 9-11", "판정과 질문", "먼저 답할 것"],
];

function CrashFlow() {
  return (
    <div className="flow" aria-label="크래시테스트 작동 방식">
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

function EcosystemDiagram() {
  const nodes: [string, string][] = [
    ["랜딩", "이 페이지 · 연결됨"],
    ["블로그 3", "준비 중"],
    ["채널 4", "준비 중"],
    ["스킬자판기", "준비 중"],
  ];
  return (
    <div className="flow" aria-label="프로젝트 구조도">
      {nodes.map(([title, cap], i) => (
        <div className="flow-wrap" key={title}>
          <article className={`flow-step ${i === 0 ? "highlight" : "pending"}`}>
            <strong className="node-title">{title}</strong>
            <span>{cap}</span>
          </article>
          {i < nodes.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
        </div>
      ))}
    </div>
  );
}

function Gauge() {
  return (
    <div className="gauge" aria-hidden="true">
      <svg viewBox="0 0 320 190" role="img">
        <path d="M30 170 A130 130 0 0 1 290 170" fill="none" stroke="#3a3f47" strokeWidth="26" />
        <path d="M30 170 A130 130 0 0 1 105 62" fill="none" stroke="#d93a2b" strokeWidth="26" />
        <path d="M105 62 A130 130 0 0 1 215 62" fill="none" stroke="#ffc400" strokeWidth="26" />
        <path d="M215 62 A130 130 0 0 1 290 170" fill="none" stroke="#3fae5a" strokeWidth="26" />
        <line x1="160" y1="170" x2="228" y2="92" stroke="#f2f3f5" strokeWidth="7" strokeLinecap="round" />
        <circle cx="160" cy="170" r="14" fill="#f2f3f5" />
      </svg>
      <div className="gauge-label">
        <strong>실행 전 검증</strong>
        <span>재무 · 시장 · 법률 · 운영</span>
      </div>
      <span className="hero-stamp">CRASH TEST</span>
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

  useEffect(() => {
    // Server content (Supabase) wins for every visitor. localStorage is
    // only an offline fallback before the server env is configured.
    if (!serverStored) setContent(loadContent());
  }, [serverStored]);

  const steps: [string, string, string][] = [
    ["1", "문제", content.featuredProblem],
    ["2", "설계", content.featuredDesign],
    ["3", "구현", content.featuredBuild],
    ["4", "검증", content.featuredVerify],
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
              <a className="btn primary" href="#demo">
                샘플 결과 보기
              </a>
              <a className="btn ghost" href="#about">
                마이키 소개
              </a>
            </div>
          </div>
          <Gauge />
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
            <h2>예시 결과부터 보세요.</h2>
            <CrashFlow />
            <CrashDemo />
          </div>
        </section>

        <section id="project">
          <div className="wrap">
            <p className="kicker">대표작</p>
            <h2>소개를 증명하는 대표작, 스킬자판기</h2>
            <p className="lead">실행 전에 실패할 이유를 찾는다는 말을, 이 서비스로 증명합니다.</p>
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
            <h2>블로그 3개, 채널 4개.</h2>
            <p className="lead">연결된 것만 강조합니다. 나머지는 준비 중입니다.</p>
            <EcosystemDiagram />
            <div className="cards">
              {ECOSYSTEM.map((item) => (
                <article className={`card eco ${item.href ? "" : "pending"}`} key={item.no}>
                  <div className="no">{item.no}</div>
                  <h3>
                    {item.href ? <a href={item.href}>{item.title}</a> : item.title}
                    {!item.href && <span className="badge">준비 중</span>}
                  </h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack">
          <div className="wrap">
            <p className="kicker">기술</p>
            <h2>쓰는 기술, 쓰는 이유.</h2>
            <div className="stack-grid">
              {STACK.map(([tech, why]) => (
                <article className="stack-item" key={tech}>
                  <strong>{tech}</strong>
                  <span>{why}</span>
                </article>
              ))}
            </div>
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
            <h2>Contact me</h2>
            <p className="lead">문의는 이메일로 도착합니다.</p>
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
