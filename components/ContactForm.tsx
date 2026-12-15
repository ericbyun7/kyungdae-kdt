"use client";

import { useState } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending", message: "보내는 중입니다." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "전송에 실패했습니다.");
      setStatus({ kind: "ok", message: "문의가 도착했습니다. 입력하신 이메일로 회신드리겠습니다." });
      form.reset();
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      });
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>
        이름
        <input name="name" required maxLength={50} autoComplete="name" />
      </label>
      <label>
        회신받을 이메일
        <input name="email" type="email" required maxLength={100} autoComplete="email" />
      </label>
      <label>
        문의 종류
        <select name="topic" defaultValue="프로젝트 문의">
          <option>프로젝트 문의</option>
          <option>스킬자판기 · 크래시테스트</option>
          <option>협업 제안</option>
          <option>기타</option>
        </select>
      </label>
      <label>
        내용
        <textarea name="message" required maxLength={2000} rows={6} />
      </label>
      {/* Honeypot: humans never see or fill this; bots that do are dropped. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          회사
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className="btn primary" disabled={status.kind === "sending"}>
        문의 보내기
      </button>
      {status.message && (
        <p className={`form-status ${status.kind === "error" ? "error" : ""}`} role="status">
          {status.message}
        </p>
      )}
    </form>
  );
}
