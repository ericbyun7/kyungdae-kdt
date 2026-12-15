import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  adminPasswordSet,
  checkPassword,
  sessionCookieOptions,
} from "@/lib/admin-auth";

export async function POST(req: Request) {
  if (!adminPasswordSet()) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD 환경 변수가 아직 설정되지 않았습니다." },
      { status: 503 },
    );
  }
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (!checkPassword(String(body.password ?? ""))) {
    return NextResponse.json({ error: "비밀번호가 틀렸습니다." }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(sessionCookieOptions());
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({ name: ADMIN_COOKIE, value: "", path: "/", maxAge: 0 });
  return res;
}
