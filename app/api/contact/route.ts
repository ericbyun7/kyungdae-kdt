import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Contact me endpoint (Nodemailer).
 * Credentials come only from environment variables:
 * SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO.
 * When they are missing we return a clear 503 instead of failing silently.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 50);
  const email = String(body.email ?? "").trim().slice(0, 100);
  const topic = String(body.topic ?? "프로젝트 문의").trim().slice(0, 50);
  const message = String(body.message ?? "").trim().slice(0, 2000);

  if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json(
      { error: "이름, 올바른 이메일, 내용을 모두 입력해 주세요." },
      { status: 400 },
    );
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    return NextResponse.json(
      {
        error:
          "메일 서버가 아직 설정되지 않았습니다. 관리자에게 알려 주세요. (SMTP 환경 변수 필요)",
      },
      { status: 503 },
    );
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: SMTP_USER,
      to: CONTACT_TO,
      replyTo: email,
      subject: `[랜딩 문의 · ${topic}] ${name}님`,
      text: `이름: ${name}\n이메일: ${email}\n종류: ${topic}\n\n${message}`,
    });
  } catch {
    return NextResponse.json(
      { error: "메일 전송에 실패했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
