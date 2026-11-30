import { EMAIL_RE, getSupabase } from "@/lib/supabase";

/** Newsletter sign-up ("E-posta listesine abone olun"). */
export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean; source?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ ok: false, error: "email" }, { status: 400 });
  }
  if (!body.consent) {
    return Response.json({ ok: false, error: "consent" }, { status: 400 });
  }
  const db = getSupabase();
  if (!db) {
    console.error("[subscribe] Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)");
    return Response.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
  const { error } = await db
    .from("subscribers")
    .upsert({ email, consent: true, source: String(body.source ?? "").slice(0, 40) || null }, { onConflict: "email" });
  if (error) {
    console.error("[subscribe] insert failed", error.message);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
  return Response.json({ ok: true });
}
