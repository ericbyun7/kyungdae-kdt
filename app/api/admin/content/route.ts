import { NextResponse } from "next/server";
import { mergeContent } from "@/lib/content";
import { getServerContent, saveServerContent } from "@/lib/server-content";
import { adminPasswordSet, isAdmin } from "@/lib/admin-auth";

/** Admin state: storage mode, whether login is required, current content. */
export async function GET() {
  const { content, mode } = await getServerContent();
  return NextResponse.json({
    content,
    mode,
    authRequired: adminPasswordSet(),
    authenticated: await isAdmin(),
  });
}

/** Save edited content to Supabase. Requires admin login when configured. */
export async function PUT(req: Request) {
  if (adminPasswordSet() && !(await isAdmin())) {
    return NextResponse.json({ error: "로그인이 필요합니다." }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  const result = await saveServerContent(mergeContent(body));
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, mode: result.mode },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, mode: result.mode });
}
