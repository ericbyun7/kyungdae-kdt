import { defaultContent, mergeContent, type SiteContent } from "./content";

/**
 * Server-side content storage via Supabase REST (PostgREST).
 *
 * Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
 * Table: site_content(id text primary key, data jsonb) — SQL in README.
 * The service-role key is only ever used here, on the server.
 * Without the env vars the site falls back to defaults (+ localStorage
 * edits in the owner's browser only).
 */

export type StorageMode = "supabase" | "local";

const ROW_ID = "landing";

function supabaseEnv(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return { url, key };
}

export function storageMode(): StorageMode {
  return supabaseEnv() ? "supabase" : "local";
}

function headers(key: string): HeadersInit {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export async function getServerContent(): Promise<{
  content: SiteContent;
  mode: StorageMode;
}> {
  const env = supabaseEnv();
  if (!env) return { content: defaultContent, mode: "local" };
  try {
    const res = await fetch(
      `${env.url}/rest/v1/site_content?id=eq.${ROW_ID}&select=data`,
      { headers: headers(env.key), cache: "no-store" },
    );
    if (!res.ok) return { content: defaultContent, mode: "supabase" };
    const rows = (await res.json()) as { data?: unknown }[];
    if (!rows.length) return { content: defaultContent, mode: "supabase" };
    return { content: mergeContent(rows[0].data), mode: "supabase" };
  } catch {
    return { content: defaultContent, mode: "supabase" };
  }
}

export async function saveServerContent(
  content: SiteContent,
): Promise<{ ok: boolean; mode: StorageMode; error?: string }> {
  const env = supabaseEnv();
  if (!env) return { ok: false, mode: "local", error: "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 환경 변수가 없습니다." };
  try {
    const res = await fetch(`${env.url}/rest/v1/site_content`, {
      method: "POST",
      headers: {
        ...headers(env.key),
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify({ id: ROW_ID, data: content }),
      cache: "no-store",
    });
    if (!res.ok) {
      return {
        ok: false,
        mode: "supabase",
        error: `Supabase 저장 실패 (HTTP ${res.status}). site_content 테이블이 있는지 확인하세요.`,
      };
    }
    return { ok: true, mode: "supabase" };
  } catch {
    return { ok: false, mode: "supabase", error: "Supabase에 연결하지 못했습니다." };
  }
}
