"use client";

import { useEffect, useState } from "react";
import { defaultContent, loadContent, type SiteContent } from "@/lib/content";
import CrashDemo from "./CrashDemo";
import ContactForm from "./ContactForm";

const FACTS: [string, string][] = [
  ["3", "OpenAI Academy 과정 수료"],
  ["진행 중", "빅데이터 전문가 과정"],
  ["1", "대표 프로젝트, 크래시테스트"],
];

const ECOSYSTEM: [string, string, string][] = [
  ["01", "AI 사용설명서", "AI, 실제로 써먹는 법"],
  ["02", "실패연구소", "실패 사례 해부"],
  ["03", "소비의 기술", "돈 새는 결정 막기"],
  ["04", "채널 4개", "네이버 · 인스타 · 스레드 · 유튜브"],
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
    ["랜딩", "이 페이지"],
    ["블로그 3", "글 자동 발행"],
    ["채널 4", "사람 모으기"],
    ["스킬자판기", "수익"],
  ];
  return (
    <div className="flow" aria-label="프로젝트 구조도">
      {nodes.map(([title, cap], i) => (
        <div className="flow-wrap" key={title}>
          <article className={`flow-step ${i === nodes.length - 1 ? "highlight" : ""}`}>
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

export default function HomeClient() {
  const [content, setContent] = useState<SiteContent>(defaultContent);

  useEffect(() => {
    setContent(loadContent());
  }, []);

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
            <a href="#demo">체험</a>
            <a href="#about">소개</a>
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
                크래시테스트 체험
              </a>
              <a className="btn ghost" href="#contact">
                프로젝트 문의
              </a>
            </div>
          </div>
          <Gauge />
        </div>
        <div className="stripe" aria-hidden="true" />
      </header>

      <main>
        <section id="demo">
          <div className="wrap">
            <p className="kicker">LIVE DEMO</p>
            <h2>계획을 넣으면, 네 방향에서 공격합니다.</h2>
            <CrashFlow />
            <CrashDemo />
          </div>
        </section>

        <section id="about" className="alt">
          <div className="wrap">
            <p className="kicker">ABOUT</p>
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

        <section id="project">
          <div className="wrap">
            <p className="kicker">FEATURED</p>
            <h2>스킬자판기 · AI 크래시테스트</h2>
            <p className="lead">AI 구독 말고, 필요한 능력만 사세요.</p>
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
            <p className="kicker">BLOG × CHANNEL</p>
            <h2>블로그 3개, 채널 4개.</h2>
            <p className="lead">사람을 모으고, 스킬자판기로 연결합니다.</p>
            <EcosystemDiagram />
            <div className="cards">
              {ECOSYSTEM.map(([no, title, desc]) => (
                <article className="card eco" key={no}>
                  <div className="no">{no}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack">
          <div className="wrap">
            <p className="kicker">STACK</p>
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
            <p className="kicker">CONTACT</p>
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
