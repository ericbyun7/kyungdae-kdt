"use client";

import { useEffect, useState } from "react";
import {
  defaultContent,
  loadContent,
  saveContent,
  resetContent,
  type SiteContent,
} from "@/lib/content";

/**
 * Admin page: edit landing copy and persist it.
 * Persistence is localStorage for now; lib/content.ts is the seam where
 * Supabase will replace it (see README). No auth yet — do not expose
 * real secrets here.
 */
export default function AdminPage() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [savedAt, setSavedAt] = useState<string>("");

  useEffect(() => {
    setContent(loadContent());
  }, []);

  const set = (key: keyof SiteContent, value: string) =>
    setContent((c) => ({ ...c, [key]: value }));

  const setProject = (index: number, key: "title" | "description" | "tags", value: string) =>
    setContent((c) => ({
      ...c,
      projects: c.projects.map((p, i) => (i === index ? { ...p, [key]: value } : p)),
    }));

  const onSave = () => {
    saveContent(content);
    setSavedAt(new Date().toLocaleTimeString("ko-KR"));
  };

  const onReset = () => {
    resetContent();
    setContent(defaultContent);
    setSavedAt("");
  };

  const field = (
    label: string,
    key: "name" | "role" | "headline",
  ) => (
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

  return (
    <main>
      <div className="stripe" aria-hidden="true" />
      <section>
        <div className="wrap">
          <h1>관리자 페이지</h1>
          <p className="lead">
            랜딩페이지 문구를 고치고 저장하면 홈 화면에 바로 반영됩니다. 지금은
            이 브라우저에 저장되며(localStorage), 이후 Supabase로 교체할 구조로
            만들어 두었습니다.
          </p>

          <div className="admin-form">
            {field("이름", "name")}
            {field("직함 (SEO 메인 키워드)", "role")}
            {field("헤드라인", "headline")}
            {area("보조 문장", "subheadline")}
            {area("철학", "philosophy")}
            {area("소개", "about")}
            {area("대표 프로젝트 · 문제", "featuredProblem")}
            {area("대표 프로젝트 · 설계", "featuredDesign")}
            {area("대표 프로젝트 · 구현", "featuredBuild")}
            {area("대표 프로젝트 · 검증", "featuredVerify")}

            <h2>프로젝트 목록</h2>
            {content.projects.map((p, i) => (
              <fieldset key={i} style={{ border: "1px solid var(--line)", borderRadius: 6 }}>
                <legend>프로젝트 {i + 1}</legend>
                <div className="admin-form">
                  <label>
                    제목
                    <input value={p.title} onChange={(e) => setProject(i, "title", e.target.value)} />
                  </label>
                  <label>
                    설명
                    <textarea
                      value={p.description}
                      onChange={(e) => setProject(i, "description", e.target.value)}
                    />
                  </label>
                  <label>
                    태그
                    <input value={p.tags} onChange={(e) => setProject(i, "tags", e.target.value)} />
                  </label>
                </div>
              </fieldset>
            ))}

            <div className="admin-actions">
              <button type="button" className="btn dark" onClick={onSave}>
                저장하기
              </button>
              <button type="button" className="btn plain" onClick={onReset}>
                기본값으로 되돌리기
              </button>
              <a className="btn plain" href="/">
                홈에서 확인하기
              </a>
            </div>
            {savedAt && <p className="form-status">{savedAt}에 저장했습니다. 홈 화면을 새로고침해 확인하세요.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
