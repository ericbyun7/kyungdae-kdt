"use client";

import { useEffect, useState } from "react";
import {
  defaultContent,
  loadContent,
  saveContent,
  resetContent,
  type SiteContent,
} from "@/lib/content";

type AdminState = {
  mode: "supabase" | "local";
  authRequired: boolean;
  authenticated: boolean;
};

/**
 * Admin: login (ADMIN_PASSWORD) + server storage (Supabase) when the env
 * vars are set, so saved edits show for every visitor on any computer.
 * Before that setup, it falls back to this browser's localStorage and
 * says so clearly.
 */
export default function AdminPage() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [state, setState] = useState<AdminState | null>(null);
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await fetch("/api/admin/content", { cache: "no-store" });
      const data = await res.json();
      setState({
        mode: data.mode,
        authRequired: data.authRequired,
        authenticated: data.authenticated,
      });
      setContent(data.mode === "supabase" ? data.content : loadContent());
    } catch {
      setState({ mode: "local", authRequired: false, authenticated: false });
      setContent(loadContent());
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const login = async () => {
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? "로그인에 실패했습니다.");
      return;
    }
    setPassword("");
    await load();
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    await load();
  };

  const save = async (next: SiteContent) => {
    setError("");
    setStatus("");
    if (state?.mode === "supabase") {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "서버 저장에 실패했습니다.");
        return;
      }
      setStatus(
        `${new Date().toLocaleTimeString("ko-KR")}에 서버(Supabase)에 저장했습니다. 다른 컴퓨터에서도 바로 보입니다.`,
      );
    } else {
      saveContent(next);
      setStatus(
        `${new Date().toLocaleTimeString("ko-KR")}에 이 브라우저에만 저장했습니다. 다른 컴퓨터에서는 보이지 않습니다.`,
      );
    }
  };

  const set = (key: keyof SiteContent, value: string) =>
    setContent((c) => ({ ...c, [key]: value }));

  const setProject = (
    index: number,
    key: "title" | "description" | "tags",
    value: string,
  ) =>
    setContent((c) => ({
      ...c,
      projects: c.projects.map((p, i) =>
        i === index ? { ...p, [key]: value } : p,
      ),
    }));

  const field = (label: string, key: "name" | "role" | "headline") => (
    <label>
      {label}
      <input value={content[key]} onChange={(e) => set(key, e.target.value)} />
    </label>
  );

  const area = (
    label: string,
    key:
      | "subheadline"
      | "philosophy"
      | "about"
      | "built"
      | "featuredProblem"
      | "featuredDesign"
      | "featuredBuild"
      | "featuredVerify",
  ) => (
    <label>
      {label}
      <textarea value={content[key]} onChange={(e) => set(key, e.target.value)} />
    </label>
  );

  // Edit UI only after login. Before the password env is configured,
  // nobody is authenticated, so only the login form ever shows.
  const needsLogin = !state?.authenticated;

  return (
    <main>
      <div className="stripe" aria-hidden="true" />
      <section>
        <div className="wrap">
          <h1>관리자 페이지</h1>

          {state && (
            <p className={`mode-banner ${state.mode}`}>
              {state.mode === "supabase"
                ? "저장 방식: 서버 저장 (Supabase). 저장하면 다른 컴퓨터에서도 바로 보입니다."
                : "저장 방식: 이 브라우저에만 저장 (localStorage). SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD를 설정하면 서버 저장으로 바뀝니다."}
            </p>
          )}

          {!state ? (
            <p className="lead">확인 중…</p>
          ) : needsLogin ? (
            <div className="admin-form">
              <p className="lead">관리자 비밀번호를 입력하세요.</p>
              {state && !state.authRequired && (
                <p className="form-status error">
                  ADMIN_PASSWORD가 아직 설정되지 않아 로그인할 수 없습니다.
                  설정 전까지 편집 화면은 열리지 않습니다.
                </p>
              )}
              <label>
                비밀번호
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && void login()}
                />
              </label>
              <div className="admin-actions">
                <button type="button" className="btn dark" onClick={() => void login()}>
                  로그인
                </button>
                <a className="btn plain" href="/">
                  홈으로
                </a>
              </div>
              {error && <p className="form-status error" role="alert">{error}</p>}
            </div>
          ) : (
            <div className="admin-form">
              {field("이름", "name")}
              {field("하는 일 (검색에 뜨는 말)", "role")}
              {field("첫 문장", "headline")}
              {area("첫 문장 아래 글", "subheadline")}
              {area("생각", "philosophy")}
              {area("소개", "about")}
              {area("직접 만든 것 (한 줄에 하나)", "built")}
              {area("대표 프로젝트 · 문제", "featuredProblem")}
              {area("만든 것 · 생각", "featuredDesign")}
              {area("만든 것 · 만든 방법", "featuredBuild")}
              {area("만든 것 · 확인", "featuredVerify")}

              <h2>프로젝트 목록</h2>
              {content.projects.map((p, i) => (
                <fieldset
                  key={i}
                  style={{ border: "1px solid var(--line)", borderRadius: 6 }}
                >
                  <legend>프로젝트 {i + 1}</legend>
                  <div className="admin-form">
                    <label>
                      제목
                      <input
                        value={p.title}
                        onChange={(e) => setProject(i, "title", e.target.value)}
                      />
                    </label>
                    <label>
                      설명
                      <textarea
                        value={p.description}
                        onChange={(e) =>
                          setProject(i, "description", e.target.value)
                        }
                      />
                    </label>
                    <label>
                      태그
                      <input
                        value={p.tags}
                        onChange={(e) => setProject(i, "tags", e.target.value)}
                      />
                    </label>
                  </div>
                </fieldset>
              ))}

              <div className="admin-actions">
                <button
                  type="button"
                  className="btn dark"
                  onClick={() => void save(content)}
                >
                  저장하기
                </button>
                <button
                  type="button"
                  className="btn plain"
                  onClick={() => {
                    setContent(defaultContent);
                    if (state?.mode !== "supabase") resetContent();
                    void save(defaultContent);
                  }}
                >
                  기본값으로 되돌리기
                </button>
                <a className="btn plain" href="/">
                  홈에서 확인하기
                </a>
                {state?.authenticated && (
                  <button
                    type="button"
                    className="btn plain"
                    onClick={() => void logout()}
                  >
                    로그아웃
                  </button>
                )}
              </div>
              {status && <p className="form-status" role="status">{status}</p>}
              {error && <p className="form-status error" role="alert">{error}</p>}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
