"use client";

import { useEffect, useState } from "react";
import { defaultContent, loadContent, type SiteContent } from "@/lib/content";
import CrashDemo from "./CrashDemo";
import ContactForm from "./ContactForm";

const ECOSYSTEM = [
  {
    title: "블로그 1 · AI 사용설명서",
    description: "AI와 디지털 기술을 실제로 써먹는 법. 스킬자판기 사용 사례를 기록합니다.",
    tags: "Next.js · Supabase · 자동 발행",
  },
  {
    title: "블로그 2 · 실패연구소",
    description: "창업과 기업의 실패 사례를 해부합니다. 크래시테스트가 왜 필요한지 보여주는 기록입니다.",
    tags: "Next.js · Supabase · 자동 발행",
  },
  {
    title: "블로그 3 · 소비의 기술",
    description: "견적, 계약, 구독처럼 돈이 새는 결정의 상식. 의사결정 분석으로 이어지는 글입니다.",
    tags: "Next.js · Supabase · 자동 발행",
  },
  {
    title: "마케팅 채널 4개",
    description:
      "네이버 블로그, 인스타그램, 스레드, 유튜브. 콘텐츠 생성 엔진 하나로 만들고 채널별 발행 모듈로 내보냅니다.",
    tags: "자동 생성 · 발행 로그",
  },
];

const STACK: [string, string][] = [
  ["Next.js", "랜딩, 블로그, 웹앱을 하나의 코드 기반으로. SEO와 서버 렌더링이 필요한 화면에 씁니다."],
  ["Supabase", "블로그 글과 웹앱 데이터, 관리자 인증을 맡깁니다. 작은 팀이 빠르게 운영하기 좋습니다."],
  ["Nodemailer", "문의 폼을 실제 이메일로 받습니다. 별도 CRM 없이 회신 흐름을 만듭니다."],
  ["AI 에이전트", "반대회의처럼 역할을 나눈 AI 토론으로, 한 번의 답변보다 검증 가능한 결과를 만듭니다."],
  ["자동화 파이프라인", "콘텐츠 생성부터 채널 발행, 실패 기록까지. 반복 작업은 시스템이 맡습니다."],
];

const FAQ: [string, string][] = [
  [
    "AI 웹 서비스 개발자는 무슨 일을 하나요?",
    "AI를 붙인 웹 서비스를 기획부터 배포까지 만드는 일입니다. 이 페이지의 대표 프로젝트처럼, AI 기능이 실제 사용 흐름과 수익 구조 안에 들어가도록 설계합니다.",
  ],
  [
    "AI 크래시테스트는 ChatGPT에 물어보는 것과 무엇이 다른가요?",
    "표준화된 위험 평가 기준, 재무·시장·법률·운영 네 방향의 반론 검증, 근거 표시, 개선 전후 비교, 분석 이력 관리가 다릅니다. 한 번의 답변이 아니라 검증 가능한 보고서를 남깁니다.",
  ],
  [
    "크래시테스트 점수는 성공 확률인가요?",
    "아닙니다. 평가 기준을 공개한 위험 진단입니다. 계산 가능한 항목과 AI의 정성 판단을 구분해서 표시합니다.",
  ],
  [
    "스킬자판기는 어떻게 돈을 버나요?",
    "AI 스킬을 구독이 아니라 1회 실행 단위로 판매합니다. 제작자는 스킬을 올리고 사용료를 나눠 갖습니다. 크래시테스트 재검증처럼 다시 찾게 되는 구조가 핵심입니다.",
  ],
  [
    "프로젝트 문의는 어떻게 하나요?",
    "아래 Contact me 폼으로 보내 주세요. 입력하신 이메일로 직접 회신드립니다.",
  ],
];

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
            <a href="#project">대표 프로젝트</a>
            <a href="#faq">자주 묻는 질문</a>
            <a href="#contact">문의</a>
          </nav>
        </div>
        <div className="wrap hero" id="top">
          <p className="role">
            {content.name} · {content.role}
          </p>
          <h1>{content.headline}</h1>
          <p className="sub">{content.subheadline}</p>
          <div className="buttons">
            <a className="btn primary" href="#demo">
              대표 프로젝트 체험
            </a>
            <a className="btn ghost" href="#contact">
              프로젝트 문의
            </a>
          </div>
        </div>
        <div className="stripe" aria-hidden="true" />
      </header>

      <main>
        <section id="demo">
          <div className="wrap">
            <h2>AI 크래시테스트 미니 체험</h2>
            <p className="lead">
              실행하기 전에 실패부터 경험해 보세요. 계획을 적으면 재무, 시장, 법률,
              운영 네 방향에서 공격해 안전도와 먼저 답해야 할 질문을 보여줍니다.
            </p>
            <CrashDemo />
          </div>
        </section>

        <section id="about" className="alt">
          <div className="wrap">
            <h2>{content.name}, {content.role}</h2>
            <p className="lead">{content.philosophy}</p>
            <p style={{ maxWidth: "46em" }}>{content.about}</p>
          </div>
        </section>

        <section id="project">
          <div className="wrap">
            <h2>대표 프로젝트 · 스킬자판기와 AI 크래시테스트</h2>
            <p className="lead">
              AI를 구독하지 말고 필요한 능력만 사세요. 스킬자판기의 대표 상품이
              크래시테스트입니다.
            </p>
            <div className="steps">
              {steps.map(([no, title, body]) => (
                <article className="step" key={no}>
                  <div className="no">{no}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>

            <h2 style={{ marginTop: 56 }}>만든 것들</h2>
            <div className="cards">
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
            <h2>블로그와 채널로 이어지는 구조</h2>
            <p className="lead">
              블로그 3개와 마케팅 채널 4개가 사람을 모으고, 스킬자판기가 수익을
              만듭니다. 개발은 공통 엔진 하나로, 배포는 목적에 맞게 나눕니다.
            </p>
            <div className="cards">
              {ECOSYSTEM.map((item) => (
                <article className="card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="tags">{item.tags}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack">
          <div className="wrap">
            <h2>기술과 적용 이유</h2>
            <p className="lead">도구 목록이 아니라, 왜 그 도구를 골랐는지가 중요합니다.</p>
            <table className="stack">
              <thead>
                <tr>
                  <th scope="col">기술</th>
                  <th scope="col">적용 이유</th>
                </tr>
              </thead>
              <tbody>
                {STACK.map(([tech, why]) => (
                  <tr key={tech}>
                    <th scope="row" style={{ background: "transparent", color: "inherit" }}>
                      {tech}
                    </th>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="alt" id="faq">
          <div className="wrap">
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
            <h2>Contact me</h2>
            <p className="lead">
              프로젝트 문의와 협업 제안을 받습니다. 보내 주신 내용은 이메일로
              도착하고, 입력하신 주소로 회신드립니다.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">
          <p>
            {content.name} · {content.role} · 대표 프로젝트 스킬자판기 / AI 크래시테스트
          </p>
          <p>
            <a href="/admin">관리자 페이지</a>에서 이 페이지의 문구를 직접 고칠 수 있습니다.
          </p>
        </div>
      </footer>
    </>
  );
}
