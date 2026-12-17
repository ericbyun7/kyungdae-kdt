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

const SERVICES: [string, string][] = [
  ["AI가 들어간 웹사이트", "계획을 넣으면 답이 나오는, 실제로 쓰는 화면을 만들어요."],
  ["글 바꾸는 관리자 페이지", "어려운 코드 없이, 글과 내용을 직접 바꿀 수 있게 해요."],
  ["문의 메일 받기", "사이트에서 보낸 문의가 메일로 바로 오게 해요."],
  ["검색에 뜨게 하기", "구글과 네이버에서 찾을 수 있게 기본 준비를 해요."],
  ["반복 일 줄이기", "매번 손으로 하던 일을 자동으로 돌게 만들어요."],
  ["블로그와 채널 잇기", "글 하나를 여러 곳에 올리기 쉽게 이어줘요."],
];

const PROCESS: [string, string][] = [
  ["이야기 듣기", "무엇을 만들고 싶은지, 누가 쓸 건지 먼저 들어요."],
  ["쉬운 그림으로 정하기", "화면에 무엇이 들어갈지 짧고 쉽게 정리해요."],
  ["직접 만들기", "작게라도 실제로 되는 것부터 만들어요."],
  ["같이 눌러보기", "휴대폰과 컴퓨터에서 직접 눌러보고 고쳐요."],
  ["올리고 알려주기", "인터넷에 올리고, 글 바꾸는 법까지 알려줘요."],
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
    "아직 준비 중이에요. 지금은 크래시테스트 샘플만 공개돼 있어요. 크레딧과 결제는 준비 중이라 지금은 돈을 받지 않아요.",
  ],
  ["문의는 어떻게 하나요?", "아래 칸에 써서 보내면 메일로 답해요."],
  [
    "만든 뒤에 글은 제가 바꿀 수 있나요?",
    "네. 관리자 페이지에서 직접 바꿀 수 있게 만들어요. 이 사이트도 그렇게 바꿔요.",
  ],
  [
    "휴대폰에서도 잘 보이나요?",
    "네. 휴대폰과 컴퓨터 둘 다에서 보기 좋게 만들어요.",
  ],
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
    ["1", "자주 생기는 문제", content.featuredProblem],
    ["2", "제가 본 점", content.featuredDesign],
    ["3", "직접 만든 것", content.featuredBuild],
    ["4", "달라진 점", content.featuredVerify],
  ];

  return (
    <>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <header className="site">
        <div className="wrap nav">
          <a className="brand" href="#top">
            {content.name} <span>| {content.role}</span>
          </a>
          <nav aria-label="주요 섹션">
            <a href="#about">소개</a>
            <a href="#services">할 수 있는 일</a>
            <a href="#demo">샘플 체험</a>
            <a href="#project">프로젝트</a>
            <a href="#pricing">가격</a>
            <a href="#contact">문의</a>
          </nav>
        </div>
        <div className="wrap hero" id="top">
          <div>
            <p className="role">
              {content.name} · {content.role}
            </p>
            <h1>계획에서 빠진 질문을 찾아드립니다</h1>
            <p className="sub">
              카페·앱·가게처럼 새 일을 준비하는 분이, 시작하기 전에
              돈·손님·법·운영에서 먼저 답해야 할 질문을 샘플로 바로
              확인해볼 수 있어요.
            </p>
            <p className="sub">
              지금 공개된 건 <b>크래시테스트 샘플</b>이에요.
              스킬자판기 크레딧·결제는 아직 준비 중이라 돈을 받지 않아요.
            </p>
            <div className="buttons">
              <a
                className="btn primary"
                href="#demo"
                onClick={() => setSampleSignal((n) => n + 1)}
              >
                크래시테스트 샘플 보기
              </a>
              <a className="btn ghost" href="#about">
                Mikey 소개
              </a>
            </div>
          </div>
          <Gauge score={73} title="시작 전 점검" caption="돈 · 손님 · 법 · 운영" stamp="CRASH TEST" />
        </div>
        <div className="stripe" aria-hidden="true" />
      </header>

      <main id="main">
        <section id="about" className="alt">
          <div className="wrap">
            <p className="kicker">Mikey 소개</p>
            <h2>안녕하세요, {content.name}예요.</h2>
            <p className="lead">{content.role}로 일하고 있어요.</p>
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

        <section id="services">
          <div className="wrap">
            <p className="kicker">할 수 있는 일</p>
            <h2>이런 걸 만들 수 있어요.</h2>
            <p className="lead">어려운 말은 빼고, 실제로 되는 것만 적었어요.</p>
            <div className="cards">
              {SERVICES.map(([title, body]) => (
                <article className="card" key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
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
            <h2>공개된 것, 크래시테스트 샘플</h2>
            <p className="lead">크래시테스트 샘플은 지금 바로 써볼 수 있어요. 스킬자판기의 크레딧·결제 기능은 아직 준비 중이에요.</p>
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

        <section id="pricing">
          <div className="wrap">
            <p className="kicker">가격</p>
            <h2>지금은 샘플만 무료예요.</h2>
            <p className="lead">
              아래 유료 가격은 <b>예정 가격</b>이에요. 아직 결제 안 받아요.
              준비 중이에요.
            </p>
            <div className="cards">
              <article className="card pricing-card">
                <span className="badge">지금 가능</span>
                <h3>크래시테스트 샘플</h3>
                <p className="price">무료</p>
                <p>예시 계획으로, 먼저 답해야 할 질문을 바로 확인해요.</p>
                <p><a href="#demo">샘플 보기</a></p>
              </article>
              <article className="card pricing-card">
                <span className="badge">준비 중</span>
                <h3>정밀 점검</h3>
                <p className="price">예정 2,900원 <small>/ 1회</small></p>
                <p>내 계획을 돈·손님·법·운영으로 더 자세히 따져봐요.</p>
              </article>
              <article className="card pricing-card">
                <span className="badge">준비 중</span>
                <h3>수정 후 재검증</h3>
                <p className="price">예정 990원 <small>/ 1회</small></p>
                <p>고친 계획을 다시 확인해, 빠진 질문이 줄었는지 봐요.</p>
              </article>
              <article className="card pricing-card">
                <span className="badge">준비 중</span>
                <h3>기업용 점검</h3>
                <p className="price">예정 9,900원 <small>/ 1회</small></p>
                <p>팀이 같이 볼 수 있게 질문과 위험한 곳을 정리해요.</p>
              </article>
            </div>
            <p className="pricing-note">
              예정 가격이라 바뀔 수 있어요. 지금은 돈을 받지 않아요.
              결제가 열리면 여기에 먼저 알려요.
            </p>
          </div>
        </section>

        <section className="alt" id="ecosystem">
          <div className="wrap">
            <p className="kicker">블로그 × 채널</p>
            <h2>블로그 3개와 채널 4개가 공개됐어요.</h2>
            <p className="lead">지금 되는 것만 표시했어요. 스킬자판기 크레딧·결제는 아직 준비 중이에요.</p>
            <p className="eco-line">
              이 사이트 <b>되는 중</b> · 블로그 3개 공개 중:{" "}
              <a href="https://mikey-fail-lab.vercel.app" target="_blank" rel="noreferrer">실패연구소</a> ·{" "}
              <a href="https://mikey-ai-guide.vercel.app" target="_blank" rel="noreferrer">AI 사용설명서</a> ·{" "}
              <a href="https://mikey-spending.vercel.app" target="_blank" rel="noreferrer">소비의 기술</a>{" "}
              · 채널 4개 공개 중:{" "}
              <a href="https://blog.naver.com/mikeylog" target="_blank" rel="noreferrer">네이버</a> ·{" "}
              <a href="https://www.instagram.com/mikey97kdt/" target="_blank" rel="noreferrer">인스타그램</a> ·{" "}
              <a href="https://www.threads.com/@closedb2" target="_blank" rel="noreferrer">스레드</a> ·{" "}
              <a href="https://www.youtube.com/@ericbyun7" target="_blank" rel="noreferrer">유튜브</a>{" "}
              · 스킬자판기 크레딧·결제 <span className="badge">준비 중</span>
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

        <section id="process">
          <div className="wrap">
            <p className="kicker">일하는 순서</p>
            <h2>이렇게 진행해요.</h2>
            <div className="steps">
              {PROCESS.map(([title, body], i) => (
                <article className="step" key={title}>
                  <div className="no">{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="alt" id="faq">
          <div className="wrap">
            <p className="kicker">질문과 답</p>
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
          <nav className="footer-sns" aria-label="Mikey 채널">
            <a href="https://blog.naver.com/mikeylog" target="_blank" rel="noreferrer">네이버 블로그</a>
            <a href="https://www.instagram.com/mikey97kdt/" target="_blank" rel="noreferrer">인스타그램</a>
            <a href="https://www.threads.com/@closedb2" target="_blank" rel="noreferrer">스레드</a>
            <a href="https://www.youtube.com/@ericbyun7" target="_blank" rel="noreferrer">유튜브</a>
            <a href="https://mikey-fail-lab.vercel.app" target="_blank" rel="noreferrer">실패연구소</a>
            <a href="https://mikey-ai-guide.vercel.app" target="_blank" rel="noreferrer">AI 사용설명서</a>
            <a href="https://mikey-spending.vercel.app" target="_blank" rel="noreferrer">소비의 기술</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
