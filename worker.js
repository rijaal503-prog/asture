// =====================================================================
//  ASTURE — server-ka lacag-bixinta (Cloudflare Worker: asture-pay)
//  Lacagta waxaa had iyo jeer lagu xaqiijiyaa server-ka (Sifalo verify / webhook).
//  Ballan looma calaamadiyo "la bixiyay" sababtoo ah qofku wuxuu ku soo noqday bog guul.
//
//  POST /charge  {apptId, method: evc|zaad|sahal|card, phone, idToken}
//  POST /status  {apptId, idToken}
//  POST /hook/<apptId>      Sifalo webhook (had iyo jeer verify)
//  GET  /return/<apptId>    kaarka kadib (verify) → app-ka
//
//  Sirta (Cloudflare → Settings → Variables and Secrets) — HA KU QORIN KOODHKAN:
//    SIFALO_USER, SIFALO_KEY (secret), SIFALO_MODE (live|sandbox)
//    FB_API_KEY, FB_PROJECT (asture-4ca21)
//    PAY_EMAIL, PAY_PASSWORD (secret)  ← akoon Firebase oo admins/{uid}.role = "finance"
//    APP_URL  (tusaale https://asture.com/)
// =====================================================================
const SIFALO = {
  live: { gateway: "https://api.sifalopay.com/gateway/", verify: "https://api.sifalopay.com/gateway/verify.php", checkout: "https://pay.sifalo.com/checkout/" },
  sandbox: { gateway: "https://spay-api.sifalo.net/gateway/", verify: "https://spay-api.sifalo.net/gateway/verify.php", checkout: "https://pay.sifalo.net/checkout/" },
};
const ID_RE = /^[A-Za-z0-9]{10,40}$/;

export default {
  async fetch(req, env, ctx) {
    const p = main(req, env);
    try { if (new URL(req.url).pathname === "/charge") ctx.waitUntil(p.catch(() => {})); } catch (e) {}
    return p;
  },
};

async function main(req, env) {
  const url = new URL(req.url);
  const app = env.APP_URL || "https://rijaal503-prog.github.io/asture/";
  const ORIGINS = [new URL(app).origin, "https://asture.com", "https://www.asture.com", "https://rijaal503-prog.github.io"];
  const o = req.headers.get("Origin") || "";
  const cors = { "Access-Control-Allow-Origin": ORIGINS.includes(o) ? o : new URL(app).origin, Vary: "Origin", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
  const reply = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (!env.FB_API_KEY) env = { ...env, FB_API_KEY: await webKey(app) };
  const ready = env.SIFALO_USER && env.SIFALO_KEY && env.FB_API_KEY && env.PAY_EMAIL && env.PAY_PASSWORD;
  const sf = SIFALO[env.SIFALO_MODE === "sandbox" ? "sandbox" : "live"];

  if (req.method === "POST" && (url.pathname === "/charge" || url.pathname === "/status")) {
    if (!ready) return reply({ ok: false, setup: true });
    let body; try { body = await req.json(); } catch (e) { return reply({ ok: false, msg: "Bad request" }, 400); }
    const id = String(body.apptId || "");
    if (!ID_RE.test(id)) return reply({ ok: false, msg: "Ballan lama helin." }, 400);
    const uid = await whoIs(env, String(body.idToken || ""));
    if (!uid) return reply({ ok: false, msg: "Fadlan mar kale gal." }, 401);
    try {
      const token = await fbSignIn(env);
      const a = await fsGet(env, token, `appointments/${id}`);
      if (!a || a.patientUid !== uid) return reply({ ok: false, msg: "Ballan lama helin." }, 404);
      if (a.paid === true) return reply({ ok: true, paid: true });
      if (a.status !== "awaiting_payment") return reply({ ok: false, msg: "Ballantan lacag uma baahna ama waa la joojiyay." }, 400);
      const amount = Number(a.price);
      if (!(amount > 0)) return reply({ ok: false, msg: "Qiimaha lama garanayo." }, 400);

      if (url.pathname === "/status") {
        if (!a.paySid) return reply({ ok: true, pending: true });
        const v = await sifaloVerify(sf, a.paySid);
        if (v.success && okAmt(v, amount)) { await markPaid(env, token, id, a, a.paySid, v.method); return reply({ ok: true, paid: true }); }
        if (v.code === "603" || v.code == null) return reply({ ok: true, pending: true });
        return reply({ ok: false, msg: codeMsg(v.code, v.response) });
      }
      if (Number(a.expiresAt) < Date.now()) return reply({ ok: false, msg: "Waqtiga lacag-bixintu wuu dhammaaday. Fadlan mar kale ballanso." }, 400);

      const orderId = `${id}_${Date.now().toString(36)}`;
      if (body.method === "card") {
        const s = await sifaloCheckout(env, sf, { amount, orderId, returnUrl: `${url.origin}/return/${id}`, webhookUrl: `${url.origin}/hook/${id}` });
        return s.ok ? reply({ ok: true, url: s.url }) : reply({ ok: false, msg: s.msg || "Bogga kaarka lama furi karo hadda." }, 502);
      }
      const acc = walletAccount(body.phone);
      if (!acc) return reply({ ok: false, msg: "Lambarka lacagta sax ma aha (tusaale 615123456, 634123456, 907123456)." }, 400);
      const r = await fetch(sf.gateway, { method: "POST", headers: { Authorization: basicAuth(env), "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ account: acc.account, gateway: acc.gateway, amount: amount.toFixed(2), currency: "USD", order_id: orderId, webhook_url: `${url.origin}/hook/${id}` }) });
      let j = {}; try { j = JSON.parse(await r.text()); } catch (e) {}
      const code = String(j.code ?? ""), sid = String(j.sid || "");
      if (sid) await fsPatch(env, token, `appointments/${id}`, { paySid: sid.slice(0, 80), payFrom: acc.account });
      if (code === "601") { await markPaid(env, token, id, a, sid, acc.gateway); return reply({ ok: true, paid: true }); }
      if (code === "603") return reply({ ok: true, pending: true });
      return reply({ ok: false, msg: codeMsg(code, j.response) });
    } catch (e) { return reply({ ok: false, msg: "Khalad ayaa dhacay. Isku day mar kale.", err: String(e && e.message || e).slice(0, 160) }, 500); }
  }

  if (req.method === "POST" && url.pathname.startsWith("/hook/")) {
    const id = url.pathname.slice(6);
    if (!ready || !ID_RE.test(id)) return new Response("bad", { status: 400 });
    try {
      let sid = ""; try { const tx = await req.text(); try { sid = JSON.parse(tx).sid || ""; } catch (e) { sid = new URLSearchParams(tx).get("sid") || ""; } } catch (e) {}
      const token = await fbSignIn(env); const a = await fsGet(env, token, `appointments/${id}`);
      if (!a || a.paid === true) return new Response("ok");
      sid = sid || a.paySid || ""; if (!sid) return new Response("ok");
      const v = await sifaloVerify(sf, sid);
      if (v.success && okAmt(v, Number(a.price)) && okOrd(v, id)) await markPaid(env, token, id, a, sid, v.method);
      return new Response("ok");
    } catch (e) { return new Response("err", { status: 500 }); }
  }

  if (req.method === "GET" && url.pathname.startsWith("/return/")) {
    const id = decodeURIComponent(url.pathname.slice(8)).split(/[?&]/)[0], sid = String(url.searchParams.get("sid") || "");
    const back = (ok) => Response.redirect(`${app}#/pay/${ID_RE.test(id) ? id : ""}${ok ? "" : "?fail=1"}`, 302);
    if (!ready || !ID_RE.test(id)) return back(false);
    try {
      const token = await fbSignIn(env); let a = await fsGet(env, token, `appointments/${id}`);
      if (!a) return back(false);
      if (a.paid !== true && !sid) { await new Promise((r) => setTimeout(r, 2500)); a = (await fsGet(env, token, `appointments/${id}`)) || a; }
      if (a.paid === true) return back(true);
      if (!sid) return back(false);
      const v = await sifaloVerify(sf, sid);
      if (v.success && okAmt(v, Number(a.price)) && okOrd(v, id)) { await markPaid(env, token, id, a, sid, v.method); return back(true); }
      return back(false);
    } catch (e) { return back(false); }
  }
  return reply({ ok: true, service: "ASTURE payments", ready: !!ready });
}

const okAmt = (v, amount) => v.amount == null || Math.abs(Number(v.amount) - amount) < 0.01;
const okOrd = (v, id) => v.orderId == null || String(v.orderId) === id || String(v.orderId).startsWith(id + "_");
function basicAuth(env) { return "Basic " + btoa(`${env.SIFALO_USER}:${env.SIFALO_KEY}`); }
async function sifaloCheckout(env, sf, { amount, orderId, returnUrl, webhookUrl }) {
  const payload = { amount: amount.toFixed(2), gateway: "checkout", currency: "USD", return_url: returnUrl, order_id: orderId, webhook_url: webhookUrl };
  const r = await fetch(sf.gateway, { method: "POST", headers: { Authorization: basicAuth(env), "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
  let j = {}; try { j = JSON.parse(await r.text()); } catch (e) {}
  const d = j.data && typeof j.data === "object" ? j.data : j;
  if ((d.key || j.key) && (d.token || j.token)) return { ok: true, url: `${sf.checkout}?key=${encodeURIComponent(d.key || j.key)}&token=${encodeURIComponent(d.token || j.token)}` };
  const link = d.checkout_url || d.url || d.link; if (link && /^https:\/\//.test(link)) return { ok: true, url: link };
  return { ok: false, msg: String(j.message || j.msg || "").slice(0, 120) };
}
async function sifaloVerify(sf, sid) {
  const r = await fetch(sf.verify, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ sid }) });
  let j = {}; try { j = JSON.parse(await r.text()); } catch (e) { return { success: false }; }
  const d = j.data && typeof j.data === "object" ? { ...j, ...j.data } : j;
  return { success: String(d.status).toLowerCase() === "success" && String(d.code) === "601", amount: d.amount ?? null, orderId: d.order_id ?? null, method: d.payment_type || d.gateway || "", code: d.code == null ? null : String(d.code), response: d.response || "" };
}
function walletAccount(p) {
  let x = String(p || "").replace(/\D/g, "");
  if (x.startsWith("00")) x = x.slice(2); if (x.startsWith("252")) x = x.slice(3); if (x.startsWith("0")) x = x.slice(1);
  if (!/^\d{9}$/.test(x)) return null;
  const pre = x.slice(0, 2);
  if (pre === "62" || pre === "65") return { account: "252" + x, gateway: "edahab" };
  if (["61", "63", "90", "77", "68"].includes(pre)) return { account: "252" + x, gateway: "waafi" };
  return null;
}
function codeMsg(code, resp) {
  if (code === "604") return "Haraaga lacagta kuma filna.";
  if (code === "600") return "Lacag-bixinta waa la diiday. Isku day mar kale.";
  return "Lacag-bixinta lama dhammaystirin. Isku day mar kale.";
}

// ---------------- Firebase (REST) ----------------
// Furaha web-ka Firebase (dadweyne) waxaa laga akhriyaa config.js ee website-ka haddii aan la dejin
let KEY = "";
async function webKey(app) { if (KEY) return KEY; try { const t = await (await fetch(new URL("config.js", app).href, { cf: { cacheTtl: 3600 } })).text(); KEY = (t.match(/"apiKey":"([^"]+)"/) || [])[1] || ""; } catch (e) {} return KEY; }
async function whoIs(env, idToken) {
  if (idToken.split(".").length !== 3) return null;
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.FB_API_KEY}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken }) });
  if (!r.ok) return null; const j = await r.json(); return (j.users && j.users[0] && j.users[0].localId) || null;
}
async function fbSignIn(env) {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${env.FB_API_KEY}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: env.PAY_EMAIL, password: env.PAY_PASSWORD, returnSecureToken: true }) });
  const j = await r.json(); if (!j.idToken) throw new Error("firebase-signin"); return j.idToken;
}
const base = (env) => `https://firestore.googleapis.com/v1/projects/${env.FB_PROJECT || "asture-4ca21"}/databases/(default)/documents`;
function unwrap(f) { const o = {}; for (const [k, v] of Object.entries(f || {})) o[k] = v.stringValue ?? (v.integerValue != null ? Number(v.integerValue) : undefined) ?? v.doubleValue ?? v.booleanValue ?? v.timestampValue ?? null; return o; }
function wrap(obj) { const f = {}; for (const [k, v] of Object.entries(obj)) f[k] = typeof v === "boolean" ? { booleanValue: v } : typeof v === "number" ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : { stringValue: String(v) }; return f; }
async function fsGet(env, token, path) { const r = await fetch(`${base(env)}/${path}`, { headers: { Authorization: `Bearer ${token}` } }); return r.ok ? unwrap((await r.json()).fields) : null; }
async function fsPatch(env, token, path, obj) {
  const mask = Object.keys(obj).map((k) => `updateMask.fieldPaths=${k}`).join("&");
  const r = await fetch(`${base(env)}/${path}?${mask}`, { method: "PATCH", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ fields: wrap(obj) }) });
  if (!r.ok) throw new Error("firestore-update " + r.status);
}
async function markPaid(env, token, id, a, sid, method) {
  await fsPatch(env, token, `appointments/${id}`, { paid: true, status: "confirmed", payRef: String(sid || "").slice(0, 80), method: String(method || "sifalo").slice(0, 20), paidAt: Date.now() });
  try { await fsPatch(env, token, `slots/${a.doctorId}_${a.start}`, { hold: false, paid: true }); } catch (e) {}
}
