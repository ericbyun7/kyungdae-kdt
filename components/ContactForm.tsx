"use client";

import { useState } from "react";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending", message: "보내는 중이에요." });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "못 보냈어요.");
      setStatus({ kind: "ok", message: "잘 받았어요. 써주신 메일로 답할게요." });
      form.reset();
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "못 보냈어요. 잠시 뒤에 다시 해보세요.",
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
        답 받을 메일 주소
        <input name="email" type="email" inputMode="email" required maxLength={100} autoComplete="email" />
      </label>
      <label>
        어떤 문의인가요?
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
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>
          개인정보 수집·이용에 동의해요. (필수)
          <small>
            이름과 메일 주소를 문의 답변 목적으로만 써요. 동의 안 하면
            보낼 수 없어요.
          </small>
        </span>
      </label>
      {/* Honeypot: humans never see or fill this; bots that do are dropped. */}
      <div aria-hidden="true" className="honeypot">
        <label>
          회사
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" className="btn primary" disabled={status.kind === "sending"}>
        문의 보내기
      </button>
      {status.message && (
        <p className={`form-status ${status.kind === "error" ? "error" : ""}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}
    </form>
  );
}
