const allowedOrigins = new Set([
  "https://ewha-two.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin") ?? "";
  const corsOrigin = allowedOrigins.has(origin) ? origin : "https://ewha-two.vercel.app";
  const headers = {
    "Access-Control-Allow-Origin": corsOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json",
  };

  if (request.method === "OPTIONS") return new Response("ok", { headers });
  if (request.method !== "POST" || (origin && !allowedOrigins.has(origin))) {
    return Response.json({ error: "요청을 확인해주세요." }, { status: 405, headers });
  }

  const projectUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const apiKey = request.headers.get("apikey");
  // Supabase publishable keys are public client identifiers. Reuse the key
  // supplied by supabase-js so this also works on projects using the newer
  // sb_publishable_* format, where SUPABASE_ANON_KEY may not be injected.
  const anonKey = apiKey;
  if (!projectUrl || !serviceKey || !anonKey) {
    return Response.json({ error: "로그인 서비스를 사용할 수 없습니다." }, { status: 503, headers });
  }

  try {
    const body = await request.json();
    const studentNumber = String(body?.studentNumber ?? "").trim().toUpperCase();
    const password = String(body?.password ?? "");
    if (!/^[A-Z0-9]{4,20}$/.test(studentNumber) || password.length < 6 || password.length > 128) {
      return Response.json({ error: "학번 또는 비밀번호를 확인해주세요." }, { status: 400, headers });
    }

    // The profile lookup is performed with a server-only key. Never return the
    // email mapping; the password is verified by Supabase Auth itself.
    const profileUrl = new URL(`${projectUrl}/rest/v1/student_profiles`);
    profileUrl.searchParams.set("select", "user_id,full_name,student_number,email");
    profileUrl.searchParams.set("student_number", `eq.${studentNumber}`);
    profileUrl.searchParams.set("limit", "1");
    const profileResponse = await fetch(profileUrl, {
      headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
    });
    if (!profileResponse.ok) throw new Error("profile lookup failed");
    const profiles = await profileResponse.json();
    const profile = Array.isArray(profiles) ? profiles[0] : null;
    if (!profile?.email || !profile?.user_id) return Response.json({ error: "학번 또는 비밀번호를 확인해주세요." }, { status: 401, headers });

    const authResponse = await fetch(`${projectUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: profile.email, password }),
    });
    const authResult = await authResponse.json();
    if (!authResponse.ok || !authResult?.access_token || !authResult?.refresh_token || authResult?.user?.id !== profile.user_id) {
      return Response.json({ error: "학번 또는 비밀번호를 확인해주세요. 학교 이메일 인증이 필요할 수 있습니다." }, { status: 401, headers });
    }

    return Response.json({
      access_token: authResult.access_token,
      refresh_token: authResult.refresh_token,
      profile: { name: profile.full_name, studentNumber: profile.student_number, email: profile.email, userId: profile.user_id },
    }, { headers });
  } catch (_) {
    return Response.json({ error: "로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." }, { status: 500, headers });
  }
});
