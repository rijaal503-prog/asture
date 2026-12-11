// ASTURE · app-ka (router + bogagga). Qoraalka oo dhan wuxuu ka yimaadaa i18n.js
import { t, tx, lang, setLang } from "./i18n.js";
import { SPECS, SPEC, PRICES, TYPES, TYPE_IC, COUNTRIES, LANGS, PAY_METHODS, FAQ, DEMO_DOCTORS, ARTICLE_DRAFTS } from "./data.js";
import { makeApi, DEMO, HOLD_MIN, PAY_SERVER } from "./api.js";

let api = null, ME = null;
const S = { f: {}, bk: {}, dt: {}, menu: false };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => "$" + (Math.round(Number(n || 0) * 100) / 100).toString();
const ini = (n) => String(n || "?").replace(/^(Dr\.?|Prof\.?)\s+/i, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const toast = (m) => { const d = document.createElement("div"); d.className = "toast"; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); };
const go = (h) => { location.hash = h; };

// ---------- ikoonno ----------
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', shield: '<path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', check: '<path d="M5 12.5 10 17 19 7"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  couple: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0"/>',
  men: '<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5 20 4M15 4h5v5"/>', women: '<circle cx="12" cy="9" r="6"/><path d="M12 15v6M9 18h6"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>', repro: '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  seed: '<path d="M12 21c-4-2-7-6-7-11a7 7 0 0 1 14 0c0 5-3 9-7 11z"/><path d="M12 21V11"/>', drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C12 5 9 3 9 3s-3 3 0 6.5M12 14.5c0 4.5 3 6.5 3 6.5s3-3 0-6.5M9.5 12C5 12 3 15 3 15s3 3 6.5 0M14.5 12c4.5 0 6.5-3 6.5-3s-3-3-6.5 0"/>',
  mind: '<path d="M9 4a4 4 0 0 0-4 4 3 3 0 0 0-1 5 3 3 0 0 0 3 4h2V4zM15 4a4 4 0 0 1 4 4 3 3 0 0 1 1 5 3 3 0 0 1-3 4h-2V4z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', pin: '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', out: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  home: '<path d="M3 11 12 4l9 7v9H5v-9"/>', book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6"/>', q: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
};
const I = (k, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || P.star}</svg>`;

// ---------- waqtiga (time zones) ----------
const UTZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Mogadishu"; } catch (e) { return "Africa/Mogadishu"; } })();
const parts = (ms, tz) => { const o = {}; new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short" }).formatToParts(ms).forEach((p) => (o[p.type] = p.value)); return o; };
const tzOff = (tz, ms) => { const o = parts(ms, tz); return Date.UTC(+o.year, +o.month - 1, +o.day, +o.hour, +o.minute) - Math.floor(ms / 6e4) * 6e4; };
const zToUtc = (y, m, d, hh, mm, tz) => { const g = Date.UTC(y, m - 1, d, hh, mm); const o1 = tzOff(tz, g); let u = g - o1; const o2 = tzOff(tz, u); if (o2 !== o1) u = g - o2; return u; };
const WD = { so: ["Axad", "Isniin", "Talaado", "Arbaco", "Khamiis", "Jimco", "Sabti"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
const MO = { so: ["Jan", "Feb", "Mar", "Abr", "May", "Jun", "Lul", "Ogs", "Seb", "Okt", "Nof", "Dis"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
const WDI = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const ymdOf = (ms, tz = UTZ) => { const o = parts(ms, tz); return `${o.year}-${o.month}-${o.day}`; };
const hm = (ms, tz = UTZ) => { const o = parts(ms, tz); return `${o.hour}:${o.minute}`; };
const dayLbl = (ms, tz = UTZ) => { const o = parts(ms, tz); return `${WD[lang()][WDI[o.weekday]]}, ${+o.day} ${MO[lang()][+o.month - 1]}`; };
const when = (ms, tz = UTZ) => `${dayLbl(ms, tz)} · ${hm(ms, tz)}`;
// Waqtiyada dhakhtarka: saacadaha shaqada (waqtiga dhakhtarka) → UTC
function genSlots(d, days = 14) {
  const h = d.hours || { tz: "Africa/Mogadishu", days: [0, 1, 2, 3, 4, 6], start: "09:00", end: "21:00", slot: 30 };
  const out = [], step = Math.max(15, Number(h.slot) || 30), lead = Date.now() + 30 * 6e4;
  const [sh, sm] = String(h.start || "09:00").split(":").map(Number), [eh, em] = String(h.end || "21:00").split(":").map(Number);
  for (let k = 0; k <= days; k++) {
    const o = parts(Date.now() + k * 864e5, h.tz); const wd = WDI[o.weekday];
    if (!(h.days || []).includes(wd)) continue;
    for (let mins = sh * 60 + sm; mins + step <= eh * 60 + em; mins += step) {
      const u = zToUtc(+o.year, +o.month, +o.day, Math.floor(mins / 60), mins % 60, h.tz);
      if (u > lead) out.push(u);
    }
  }
  return [...new Set(out)].sort((a, b) => a - b);
}

// ---------- caawiyeyaal ----------
const specName = (id) => { const s = SPEC(id); return s ? tx(s.name) : id; };
const typeName = (k) => t("t_" + k);
const stCls = (s) => ({ verified: "ok", confirmed: "ok", completed: "ok", paid: "ok", pending: "warn", review: "info", awaiting_payment: "warn", requested: "warn", rejected: "bad", suspended: "bad", cancelled: "bad", no_show: "bad", refunded: "info", rescheduled: "info" }[s] || "");
const stTxt = (s) => t("st_" + s) !== "st_" + s ? t("st_" + s) : t("ap_" + s) !== "ap_" + s ? t("ap_" + s) : s;
const badge = (s) => `<span class="stt ${stCls(s)}">${esc(stTxt(s))}</span>`;
const avatar = (d, cls = "") => `<span class="av ${cls}" style="${d.photo ? `background-image:url(${d.photo})` : ""}">${d.photo ? "" : esc(ini(d.name))}</span>`;
const minPrice = (d) => { const ps = (d.types || ["text"]).map((k) => Number((d.prices || {})[k] ?? PRICES[k])).filter((x) => x >= 0); return ps.length ? Math.min(...ps) : 0; };
const age = (dob) => { const b = new Date(dob); if (isNaN(b)) return 0; const n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--; return a; };
const errMsg = (e) => { const c = String((e && (e.code || e.message)) || e); const so = lang() === "so";
  if (/email-already-in-use/.test(c)) return so ? "Emailkan horay ayaa loo diwaangeliyay. Gal." : "This email is already registered. Log in.";
  if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return so ? "Email ama furaha sirta ah waa khalad." : "Wrong email or password.";
  if (/weak-password/.test(c)) return so ? "Furaha sirta ah waa inuu ahaadaa ugu yaraan 8 xaraf." : "Password must be at least 8 characters.";
  if (/slot-taken/.test(c)) return so ? "Waqtigan qof kale ayaa hadda qabsaday. Dooro mid kale." : "Someone just took this slot. Please choose another.";
  if (/too-many/.test(c)) return so ? "Isku day badan. Sug wax yar." : "Too many attempts. Please wait.";
  if (/network|offline|Failed to fetch/i.test(c)) return so ? "Internetka ayaa go'an." : "You appear to be offline.";
  return t("error_generic"); };
// Sawir → JPEG yar (EXIF/GPS waa laga saaraa)
const shrink = (file, mx = 900, q = .82) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, mx / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", q)); }; im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
const readPdf = (file) => new Promise((res, rej) => { if (file.size > 650e3) return rej(new Error("too-big")); const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });

// ---------- Ogeysiisyada (gudaha app-ka) ----------
// Qoraalka ogeysiisku waa dhexdhexaad: weligiis ma sheego dhibaatada caafimaad.
let NOTIFS = [], unNotif = null, notifReady = false;
const NTXT = { new_booking: ["Ballan cusub ayaa kuu timid", "You have a new booking"], cancelled: ["Ballan waa la joojiyay", "A booking was cancelled"], declined: ["Dhakhtarku wuu joojiyay ballantaada · lacagta waa laguu celinayaa", "Your doctor cancelled · you will be refunded"],
  rescheduled: ["Waqtiga ballanta waa la beddelay", "A booking was rescheduled"], message: ["Fariin cusub", "New message"], followup: ["Dhakhtarku tilmaamo ayuu kuu qoray", "Your doctor added instructions"], completed: ["La-tashigu wuu dhammaaday", "Consultation completed"], doctor_status: ["Xaaladda codsigaaga waa la cusbooneysiiyay", "Your application status changed"] };
const ntxt = (k) => (NTXT[k] || ["ASTURE", "ASTURE"])[lang() === "so" ? 0 : 1];
const unread = () => NOTIFS.filter((n) => !n.read).length;
function watchNotifs() {
  if (unNotif) { unNotif(); unNotif = null; } NOTIFS = []; notifReady = false; if (!ME) return;
  unNotif = api.watchNotifs((list) => {
    const before = new Set(NOTIFS.map((n) => n.id)); const fresh = list.filter((n) => !n.read && !before.has(n.id));
    NOTIFS = list;
    if (notifReady && fresh.length) { try { if ("Notification" in window && Notification.permission === "granted" && document.hidden) new Notification("ASTURE", { body: ntxt(fresh[0].kind), icon: "icon-192.png", tag: "asture" }); } catch (e) {} toast("🔔 " + ntxt(fresh[0].kind)); }
    notifReady = true; const b = $("bellc"); if (b) { b.textContent = unread() || ""; b.classList.toggle("hide", !unread()); }
  });
}
const otherParty = (a) => (ME && a.doctorId === ME.uid ? a.patientUid : a.doctorId);

// ---------- Web app: rakibid (install) + bar hoose ----------
let instEvt = null; const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instEvt = e; const b = $("instbtn"); if (b) b.classList.remove("hide"); });
addEventListener("appinstalled", () => { instEvt = null; toast(lang() === "so" ? "✓ ASTURE waa la rakibay" : "✓ ASTURE installed"); render(); });
const canInstall = () => !isStandalone() && (instEvt || isIOS());
function installCard() { if (!canInstall()) return ""; return `<div class="inst"><img src="icon-192.png" alt=""><div><b>${lang() === "so" ? "Ku rakib ASTURE taleefankaaga" : "Install ASTURE on your phone"}</b><small>${lang() === "so" ? "Si degdeg ah u fur · qarsoodi · internet yar ku shaqeeya" : "Opens instantly · private · works on low bandwidth"}</small></div><button class="btn sm" data-act="install" id="instbtn">${lang() === "so" ? "Rakib" : "Install"}</button></div>`; }
function bottomNav(route) {
  const it = [["", "home", t("nav_home")], ["doctors", "search", lang() === "so" ? "Raadi" : "Find"], ["account?t=appts", "cal", t("appointments")], [ME ? "account" : "login", "user", ME ? (lang() === "so" ? "Akoonka" : "Account") : t("nav_login")]];
  const on = (h) => (h === "" ? route === "" : route.startsWith(h.split("?")[0]) && (h.includes("?") ? location.hash.includes(h.split("?")[1]) : !location.hash.includes("t=appts")));
  return `<nav class="bnav" aria-label="App">${it.map(([h, ic, l]) => `<a href="#/${h}" class="${on(h) ? "on" : ""}">${I(ic, 22)}<span>${esc(l)}</span></a>`).join("")}</nav>`;
}

// ---------- qolka sare iyo hoose ----------
function header(route) {
  const L = [["", "nav_home"], ["doctors", "nav_find"], ["s/men", "nav_men"], ["s/women", "nav_women"], ["s/sexual", "nav_sexual"], ["about", "nav_about"]];
  const on = (h) => (route === h || (h && route.startsWith(h))) ? "on" : "";
  return `${DEMO ? `<div class="demo-bar">${lang() === "so" ? "Nooca TUSAALAHA (demo): xogtu waxay ku jirtaa browser-kaaga oo keliya · dhakhaatiirtu ma aha kuwo dhab ah" : "DEMO mode: data stays in your browser only · doctors are not real"}</div>` : ""}
  <header class="hd"><div class="wrap">
    <a class="logo" href="#/" aria-label="ASTURE"><img src="logo.svg" alt="">ASTURE</a>
    <nav class="nav">${L.map(([h, k]) => `<a href="#/${h}" class="${h === "" ? (route === "" ? "on" : "") : on(h)}">${t(k)}</a>`).join("")}</nav>
    <div class="hact">
      <button class="lang" data-act="lang" aria-label="Language">${lang() === "so" ? "EN" : "SO"}</button>
      ${ME ? `<a class="bell" href="#/account?t=notif" aria-label="Notifications">${I("bell", 20)}<b id="bellc" class="${unread() ? "" : "hide"}">${unread() || ""}</b></a>` : ""}
      ${ME ? `<a class="btn sec sm hide-m" href="#/account">${I("user", 16)} ${t("nav_dashboard")}</a>` : `<a class="btn sec sm hide-m" href="#/login">${t("nav_login")}</a>`}
      <a class="btn sm hide-m" href="#/doctors">${t("nav_book")}</a>
      <button class="burger" data-act="menu" aria-label="Menu">${I("menu")}</button>
    </div></div></header>
  <div class="drawer ${S.menu ? "on" : ""}" id="drawer"><div class="bk" data-act="menu"></div><div class="pn">
    <div class="row" style="margin-bottom:8px"><span class="logo"><img src="logo.svg" alt="">ASTURE</span><button class="burger" style="display:grid" data-act="menu" aria-label="Close">${I("x")}</button></div>
    ${[["", "nav_home", "home"], ["doctors", "nav_find", "search"], ["specialties", "nav_specialties", "heart"], ["s/men", "nav_men", "men"], ["s/women", "nav_women", "women"], ["s/sexual", "nav_sexual", "heart"], ["how", "nav_how", "check"], ["pricing", "nav_pricing", "money"], ["learn", "nav_learn", "book"], ["questions", "nav_questions", "q"], ["faq", "nav_faq", "q"], ["about", "nav_about", "shield"], ["contact", "nav_contact", "chat"]].map(([h, k, ic]) => `<a href="#/${h}">${I(ic, 18)} ${t(k)}</a>`).join("")}
    <hr style="border:0;border-top:1px solid var(--line);margin:8px 0">
    ${ME ? `<a href="#/account">${I("user", 18)} ${t("nav_dashboard")}</a><a href="#" data-act="logout">${I("out", 18)} ${t("nav_logout")}</a>` : `<a href="#/login">${I("user", 18)} ${t("nav_login")}</a><a href="#/register">${I("check", 18)} ${t("register_title")}</a><a href="#/join">${I("shield", 18)} ${t("i_am_doctor")}</a>`}
    <a class="btn" style="margin-top:10px" href="#/doctors">${t("nav_book")}</a>
    ${canInstall() ? `<button class="btn sec" style="margin-top:8px" data-act="install">📲 ${lang() === "so" ? "Ku rakib app-ka" : "Install the app"}</button>` : ""}
  </div></div>`;
}
function footer() {
  return `<footer class="ft"><div class="wrap">
    <div class="emerg">⚠️ ${t("emergency")}</div>
    <div class="cols">
      <div><div class="logo" style="color:#fff"><img src="logo.svg" alt="">ASTURE</div><p style="margin:10px 0 0">${t("brand_slogan")}</p><p style="font-size:12.5px;margin-top:10px">${lang() === "so" ? "ASTURE ma aha isbitaal. Waa suuq la-tashi caafimaad oo online ah." : "ASTURE is not a hospital. It is an online healthcare consultation marketplace."}</p></div>
      <div><h4>ASTURE</h4><ul><li><a href="#/about">${t("nav_about")}</a></li><li><a href="#/how">${t("nav_how")}</a></li><li><a href="#/pricing">${t("nav_pricing")}</a></li><li><a href="#/contact">${t("nav_contact")}</a></li></ul></div>
      <div><h4>${t("nav_specialties")}</h4><ul>${SPECS.slice(0, 6).map((s) => `<li><a href="#/s/${s.id}">${esc(tx(s.name))}</a></li>`).join("")}</ul></div>
      <div><h4>${lang() === "so" ? "Sharciga" : "Legal"}</h4><ul><li><a href="#/privacy">${t("privacy")}</a></li><li><a href="#/terms">${t("terms")}</a></li><li><a href="#/disclaimer">${t("disclaimer")}</a></li><li><a href="#/join">${t("i_am_doctor")}</a></li></ul></div>
    </div>
    <p style="margin-top:28px;font-size:12.5px">© ${new Date().getFullYear()} ASTURE · asture.com · ${t("footer_rights")} · ${DEMO ? `<a href="?demo=0">${lang() === "so" ? "Ka bax tusaalaha" : "Exit demo"}</a>` : `<a href="?demo=1">${lang() === "so" ? "Eeg tusaalaha (demo)" : "View demo"}</a>`}</p>
  </div></footer>`;
}

// Website-ka dhabta ah: haddii aan weli dhakhaatiir xaqiijisan jirin, astaamaha TUSAALAHA ayaa la muujiyaa (lama ballansan karo)
async function publicDoctors() { const real = await api.listDoctors().catch(() => []); if (real.length || DEMO) return { list: real, sample: false }; return { list: DEMO_DOCTORS, sample: true }; }
const sampleNote = () => `<div class="warn" style="margin-bottom:14px">${lang() === "so" ? "Kuwani waa astaamo TUSAALE ah si aad u aragto sida ASTURE u shaqayn doono. Ma aha dhakhaatiir dhab ah, lamana ballansan karo. Dhakhaatiirta xaqiijisan dhowaan ayay ku soo biiri doonaan." : "These are DEMO profiles showing how ASTURE will work. They are not real doctors and cannot be booked. Verified doctors are joining soon."} <a href="?demo=1#/doctors">${lang() === "so" ? "Tijaabi nooca tusaalaha →" : "Try the demo →"}</a></div>`;

// ---------- kaarka dhakhtarka ----------
function docCard(d) {
  return `<article class="card dc">
    <div class="top">${avatar(d)}<div style="min-width:0"><b>${esc(d.name)} ${d.status === "verified" && !d.demo ? `<span class="vb">${I("check", 12)} ${t("verified")}</span>` : ""} ${d.demo ? `<span class="demo" title="${esc(t("demo_note"))}">${t("demo_badge")}</span>` : ""}</b>
      <div class="meta"><span>${esc(tx(d.degree) || "")}</span>${d.years ? `<span>· ${esc(d.years)} ${t("years_exp")}</span>` : ""}</div></div></div>
    <div class="tags">${(d.specs || []).slice(0, 3).map((s) => `<span class="tag">${esc(specName(s))}</span>`).join("")}</div>
    <div class="meta"><span>${I("globe", 14)} ${esc((d.langs || []).join(", "))}</span><span>${I("pin", 14)} ${esc(d.country || "")}</span></div>
    <div class="meta">${(d.types || []).map((k) => `<span>${I(TYPE_IC[k], 14)} ${typeName(k)}</span>`).join("")}</div>
    <div class="row"><div class="price"><small>${t("from")}</small> ${money(minPrice(d))}</div><a class="btn sm" href="#/doctor/${esc(d.id)}">${t("view_profile")}</a></div>
  </article>`;
}

// ---------- BOGAGGA ----------
async function vHome() {
  const pd = await publicDoctors(), docs = pd.list.slice(0, 6), st = await api.settings(), PR = st.prices || PRICES;
  return `<section class="hero"><div class="wrap">
    <div><h1>${t("hero_title")}</h1><p>${t("hero_desc")}</p>
      <div class="ctas"><a class="btn" href="#/doctors">${I("search", 18)} ${t("hero_cta")}</a><a class="btn sec" href="#/how">${t("hero_cta2")}</a></div>
      <div class="badges"><span>${I("shield", 16)} ${t("hero_b1")}</span><span>${I("lock", 16)} ${t("hero_b2")}</span><span>${I("globe", 16)} ${t("hero_b3")}</span></div></div>
    <div class="hvis" aria-hidden="true"><div class="ring"></div><div class="core"><img src="logo.svg" alt=""></div>
      <div class="chip" style="top:8%;left:0">${I("lock", 18)}<div>${lang() === "so" ? "Qol qarsoodi ah" : "Private room"}<small>${lang() === "so" ? "Lama duubo" : "Never recorded"}</small></div></div>
      <div class="chip" style="bottom:12%;right:-4%">${I("video", 18)}<div>${t("t_video")} · ${t("t_audio")} · ${t("t_text")}</div></div>
      <div class="chip" style="bottom:2%;left:6%">${I("shield", 18)}<div>${t("hero_b1")}</div></div></div>
  </div></section>
  <div class="wrap">${searchBox()}${installCard() ? `<div style="margin-top:14px">${installCard()}</div>` : ""}</div>
  <section class="s"><div class="wrap"><div class="sh"><div><h2>${t("specs_title")}</h2><p>${t("specs_sub")}</p></div><a href="#/specialties">${t("view_all")}</a></div>
    <div class="grid g5">${SPECS.map((s) => `<a class="card spec" href="#/s/${s.id}" style="--c:${s.c}"><span class="ic">${I(s.ic)}</span><b>${esc(tx(s.name))}</b><small>${esc(tx(s.desc))}</small></a>`).join("")}</div></div></section>
  <section class="s" style="padding-top:10px"><div class="wrap"><div class="sh"><h2>${t("how_title")}</h2></div>${howGrid()}</div></section>
  <section class="s" style="padding-top:10px"><div class="wrap"><div class="sh"><div><h2>${t("featured")}</h2></div><a href="#/doctors">${t("view_all")}</a></div>
    ${pd.sample ? sampleNote() : ""}${docs.length ? `<div class="grid g3">${docs.map(docCard).join("")}</div>` : empty("user", lang() === "so" ? "Dhakhaatiirta la xaqiijiyay dhowaan ayay ku soo biiri doonaan." : "Verified doctors are joining soon.")}</div></section>
  <section class="s" style="padding-top:10px"><div class="wrap">${privacyBand()}</div></section>
  <section class="s" style="padding-top:10px"><div class="wrap"><div class="sh"><div><h2>${t("pricing_title")}</h2><p>${t("pricing_sub")}</p></div><a href="#/pricing">${t("view_all")}</a></div>${priceGrid(PR)}</div></section>
  <section class="s" style="padding-top:10px"><div class="wrap"><div class="sh"><div><h2>${t("learn_title")}</h2><p>${t("learn_sub")}</p></div><a href="#/learn">${t("view_all")}</a></div>${await articleGrid(3)}</div></section>
  <section class="s" style="padding-top:10px"><div class="wrap"><div class="sh"><h2>${t("faq_title")}</h2></div>${faqList()}</div></section>`;
}
function searchBox() {
  const f = S.f;
  return `<form class="search" id="sform"><h3>${I("search", 18)} ${t("search_title")}</h3><div class="sgrid">
    <label class="f">${t("search_spec")}<select class="in" name="spec"><option value="">${t("any")}</option>${SPECS.map((s) => `<option value="${s.id}" ${f.spec === s.id ? "selected" : ""}>${esc(tx(s.name))}</option>`).join("")}</select></label>
    <label class="f">${t("search_gender")}<select class="in" name="gender"><option value="">${t("any_gender")}</option><option value="female" ${f.gender === "female" ? "selected" : ""}>${t("female")}</option><option value="male" ${f.gender === "male" ? "selected" : ""}>${t("male")}</option></select></label>
    <label class="f">${t("search_method")}<select class="in" name="type"><option value="">${t("any")}</option>${["text", "audio", "video", "couples"].map((k) => `<option value="${k}" ${f.type === k ? "selected" : ""}>${typeName(k)}</option>`).join("")}</select></label>
    <label class="f">${t("search_lang")}<select class="in" name="lng"><option value="">${t("any")}</option>${LANGS.map((l) => `<option ${f.lng === l ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    <button class="btn" type="submit">${I("search", 18)} ${t("search_btn")}</button></div></form>`;
}
const howGrid = () => `<div class="grid g3" style="row-gap:26px">${[1, 2, 3, 4, 5, 6].map((n) => `<div class="card step"><span class="n">${n}</span><b>${t("how" + n)}</b><p>${t("how" + n + "d")}</p></div>`).join("")}</div>`;
const privacyBand = () => `<div class="band"><div class="sh"><h2>${I("lock", 26)} ${t("privacy_title")}</h2></div><div class="grid g4">${[1, 2, 3, 4].map((n) => `<div class="card"><b>${t("privacy_" + n)}</b><p style="margin:6px 0 0;font-size:14px">${t("privacy_" + n + "d")}</p></div>`).join("")}</div></div>`;
const priceGrid = (PR) => `<div class="grid g5">${TYPES.map((k) => `<div class="card pc"><span class="ic">${I(TYPE_IC[k])}</span><b style="display:block;margin-top:10px;color:var(--navy)">${typeName(k)}</b><div class="amt">${money(PR[k])}</div><small style="color:var(--mut)">${t("t_" + k + "d")}</small></div>`).join("")}</div>`;
const faqList = () => FAQ.map((f) => `<details class="fq"><summary>${esc(tx(f.q))}</summary><p>${esc(tx(f.a))}</p></details>`).join("");
const empty = (ic, msg) => `<div class="card empty">${I(ic, 40)}<div>${esc(msg)}</div></div>`;
async function articleGrid(n) {
  const a = (await api.articles()).slice(0, n || 99);
  if (!a.length) return empty("book", lang() === "so" ? "Maqaallada waxaa la daabacaa kaliya marka khabiir caafimaad dib u eego. Dhowaan ayay imanayaan." : "Articles are published only after medical review. Coming soon.");
  return `<div class="grid g3">${a.map((x) => `<a class="card" href="#/article/${esc(x.id)}" style="display:flex;flex-direction:column;gap:8px">${x.cover ? `<img src="${esc(x.cover)}" alt="" style="border-radius:12px;aspect-ratio:16/9;object-fit:cover">` : ""}<span class="tag" style="align-self:flex-start">${esc(specName(x.cat))}</span><b style="color:var(--navy)">${esc(tx(x.title))}</b><small style="color:var(--mut)">${esc(x.author || "")} · ${lang() === "so" ? "Dib-u-eegis" : "Reviewed by"}: ${esc(x.reviewer || "")}</small></a>`).join("")}</div>`;
}

async function vDoctors(q) {
  const f = S.f = { spec: q.get("spec") || "", gender: q.get("gender") || "", type: q.get("type") || "", lng: q.get("lng") || "", country: q.get("country") || "", max: q.get("max") || "" };
  const pd = await publicDoctors(); let ds = pd.list;
  ds = ds.filter((d) => (!f.spec || (d.specs || []).includes(f.spec)) && (!f.gender || d.gender === f.gender) && (!f.type || (d.types || []).includes(f.type)) && (!f.lng || (d.langs || []).includes(f.lng)) && (!f.country || d.country === f.country) && (!f.max || minPrice(d) <= Number(f.max)));
  ds.sort((a, b) => (a.demo ? 1 : 0) - (b.demo ? 1 : 0) || minPrice(a) - minPrice(b));
  return `<div class="wrap page"><div class="crumb"><a href="#/">${t("nav_home")}</a> › ${t("nav_find")}</div><h1>${t("nav_find")}</h1>
    ${searchBox()}
    <div class="row" style="margin:16px 0 10px;flex-wrap:wrap"><div class="tags">
      <select class="in" style="width:auto;min-height:38px" data-fsel="country"><option value="">${t("search_country")}: ${t("any")}</option>${COUNTRIES.map((c) => `<option ${f.country === c ? "selected" : ""}>${c}</option>`).join("")}</select>
      <select class="in" style="width:auto;min-height:38px" data-fsel="max"><option value="">${t("search_price")}: ${t("any")}</option>${[5, 7, 10, 15, 20].map((p) => `<option value="${p}" ${String(f.max) === String(p) ? "selected" : ""}>≤ $${p}</option>`).join("")}</select></div>
      <small style="color:var(--mut)">${ds.length} ${lang() === "so" ? "dhakhtar" : "doctors"}</small></div>
    ${pd.sample ? sampleNote() : ""}${ds.length ? `<div class="grid g3">${ds.map(docCard).join("")}</div>` : empty("search", t("no_results"))}</div>`;
}

async function vDoctor(id) {
  const sample = !DEMO && /^demo_/.test(id);
  const d = sample ? DEMO_DOCTORS.find((x) => x.id === id) : await api.getDoctor(id);
  if (!d || d.status !== "verified") return `<div class="wrap page">${empty("user", lang() === "so" ? "Dhakhtarkan lama helin ama weli lama xaqiijin." : "Doctor not found or not yet verified.")}</div>`;
  const slots = genSlots(d, 7), taken = new Set(sample ? [] : await api.takenSlots(d.id, Date.now(), Date.now() + 8 * 864e5).catch(() => []));
  const nxt = slots.find((s) => !taken.has(s));
  return `<div class="wrap page"><div class="crumb"><a href="#/doctors">${t("nav_find")}</a> › ${esc(d.name)}</div>
  <div class="two"><div>
    <div class="card" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">${avatar(d, "lg")}<div style="flex:1;min-width:220px">
      <h1 style="font-size:26px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${esc(d.name)} ${d.demo ? "" : `<span class="vb">${I("check", 12)} ${t("verified")}</span>`} ${d.demo ? `<span class="demo">${t("demo_badge")}</span>` : ""}</h1>
      <div class="meta"><span>${esc(tx(d.degree) || "")}</span>${d.years ? `<span>· ${esc(d.years)} ${t("years_exp")}</span>` : ""}<span>${I("pin", 14)} ${esc(d.country || "")}</span><span>${I("globe", 14)} ${esc((d.langs || []).join(", "))}</span></div>
      ${d.demo ? `<div class="warn" style="margin-top:10px">${t("demo_note")}</div>` : ""}</div></div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0;color:var(--navy)">${t("about")}</h3><p style="margin:0;color:#3a4d5d;white-space:pre-wrap">${esc(tx(d.bio))}</p></div>
    <div class="grid g2" style="margin-top:14px">
      <div class="card"><h3 style="margin-top:0;color:var(--navy)">${t("education")}</h3><p style="margin:0">${esc(tx(d.degree) || "")}<br><small style="color:var(--mut)">${esc(d.university || "")}${d.gradYear ? ` · ${esc(d.gradYear)}` : ""}</small></p>
        ${d.demo ? "" : `<p style="margin:10px 0 0" class="okbox">${I("shield", 14)} ${lang() === "so" ? "Shahaadada iyo shatiga waxaa hubiyay sarkaal xaqiijin ASTURE." : "Degree and license reviewed by an ASTURE verification officer."}</p>`}</div>
      <div class="card"><h3 style="margin-top:0;color:var(--navy)">${t("expertise")}</h3><div class="tags">${(d.specs || []).map((s) => `<a class="tag" href="#/s/${s}">${esc(specName(s))}</a>`).join("")}</div></div></div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0;color:var(--navy)">${t("methods")} & ${t("nav_pricing").toLowerCase()}</h3>
      <div class="grid g3">${(d.types || []).map((k) => `<div style="border:1px solid var(--line);border-radius:14px;padding:12px"><span class="ic" style="width:38px;height:38px">${I(TYPE_IC[k], 20)}</span><b style="display:block;margin-top:6px;color:var(--navy)">${typeName(k)}</b><span class="price">${money((d.prices || {})[k] ?? PRICES[k])}</span></div>`).join("")}</div></div>
  </div>
  <aside class="card sticky"><h3 style="margin-top:0;color:var(--navy)">${t("book_title")}</h3>
    <p style="margin:0 0 10px;color:var(--mut)">${t("next_available")}: <b style="color:var(--navy)">${nxt ? when(nxt) : "—"}</b></p>
    ${sample ? `<button class="btn w" disabled>${I("lock", 18)} ${lang() === "so" ? "Tusaale: lama ballansan karo" : "Demo: cannot be booked"}</button><a class="btn sec w" style="margin-top:8px" href="?demo=1#/doctor/${esc(d.id)}">${lang() === "so" ? "Ku tijaabi nooca tusaalaha" : "Try in demo mode"}</a>` : `<a class="btn w" href="#/book/${esc(d.id)}">${I("cal", 18)} ${t("nav_book")}</a>`}
    <p class="note" style="margin-top:12px">${I("lock", 14)} ${lang() === "so" ? "Dhakhtarku wuxuu arkaa magaca aad doorato oo keliya. Wicitaanka looma duubo." : "The doctor only sees your chosen display name. Calls are never recorded."}</p>
  </aside></div></div>`;
}

async function vBook(id) {
  const d = await api.getDoctor(id); if (!d || d.status !== "verified") return `<div class="wrap page">${empty("user", t("no_results"))}</div>`;
  const b = S.bk.doc === id ? S.bk : (S.bk = { doc: id, type: (d.types || ["video"]).includes("video") ? "video" : (d.types || ["text"])[0], day: null, slot: null });
  const all = genSlots(d, 14), taken = new Set(await api.takenSlots(d.id, Date.now(), Date.now() + 16 * 864e5).catch(() => []));
  const byDay = {}; all.forEach((s) => { const k = ymdOf(s); (byDay[k] = byDay[k] || []).push(s); });
  const days = Object.keys(byDay).slice(0, 14); if (!b.day || !byDay[b.day]) b.day = days.find((k) => byDay[k].some((s) => !taken.has(s))) || days[0];
  const price = Number((d.prices || {})[b.type] ?? PRICES[b.type]);
  return `<div class="wrap page"><div class="crumb"><a href="#/doctor/${esc(id)}">${esc(d.name)}</a> › ${t("book_title")}</div><h1>${t("book_title")}</h1>
  <div class="two"><div>
    <div class="card"><h3 style="margin-top:0">1. ${t("choose_type")}</h3><div class="types">${(d.types || []).map((k) => `<button data-act="btype" data-v="${k}" aria-pressed="${b.type === k}">${I(TYPE_IC[k], 18)}<b>${typeName(k)}</b><span>${money((d.prices || {})[k] ?? PRICES[k])}</span></button>`).join("")}</div></div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0">2. ${t("choose_day")}</h3>
      <div class="days">${days.map((k) => { const s0 = byDay[k][0], o = parts(s0, UTZ), free = byDay[k].filter((s) => !taken.has(s)).length; return `<button data-act="bday" data-v="${k}" aria-pressed="${b.day === k}" ${free ? "" : "disabled"}><small>${WD[lang()][WDI[o.weekday]]}</small><b>${+o.day}</b><small>${MO[lang()][+o.month - 1]}</small></button>`; }).join("")}</div>
      <h3>3. ${t("choose_time")} <small style="color:var(--mut);font-weight:600;font-size:12.5px">· ${t("your_tz")}: ${esc(UTZ)}</small></h3>
      ${b.day && byDay[b.day] ? `<div class="slots">${byDay[b.day].map((s) => `<button data-act="bslot" data-v="${s}" aria-pressed="${b.slot === s}" ${taken.has(s) ? "disabled" : ""}>${hm(s)}</button>`).join("")}</div>` : empty("cal", lang() === "so" ? "Waqti bannaan ma jiro." : "No available times.")}
    </div></div>
    <aside class="card sticky"><h3 style="margin-top:0">${t("review")}</h3>
      <div style="display:flex;gap:10px;align-items:center">${avatar(d)}<div><b style="color:var(--navy)">${esc(d.name)}</b><div class="meta">${typeName(b.type)}</div></div></div>
      <div style="margin:14px 0;display:flex;flex-direction:column;gap:6px;font-size:14px">
        <div class="row"><span>${lang() === "so" ? "Waqtiga" : "Time"}</span><b>${b.slot ? when(b.slot) : "—"}</b></div>
        ${b.slot && d.hours && d.hours.tz !== UTZ ? `<div class="row"><small style="color:var(--mut)">${lang() === "so" ? "Waqtiga dhakhtarka" : "Doctor's time"}</small><small>${hm(b.slot, d.hours.tz)} (${esc(d.hours.tz)})</small></div>` : ""}
        <div class="row"><span>${lang() === "so" ? "Wadarta" : "Total"}</span><b class="price">${money(price)}</b></div></div>
      <label class="f">${lang() === "so" ? "Sababta (ikhtiyaari · dhakhtarka oo keliya ayaa arka)" : "Reason (optional · only your doctor sees it)"}<textarea class="in" id="bnote" maxlength="300" style="min-height:70px">${esc(b.note || "")}</textarea></label>
      <label class="chk" style="margin-top:12px;font-size:13px"><input type="checkbox" id="bcons" ${b.cons ? "checked" : ""}><span>${lang() === "so" ? "Waan fahmay in la-tashigani online yahay, aanu ahayn gurmad degdeg ah, iyo in dhakhtarku ii soo jeedin karo baaritaan fool-ka-fool ah." : "I understand this is an online consultation, not emergency care, and the doctor may recommend an in-person examination."}</span></label>
      <button class="btn w" style="margin-top:12px" data-act="bconfirm" ${b.slot ? "" : "disabled"}>${I("lock", 18)} ${t("confirm_pay")}</button>
      <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("hold_note")}</p></aside></div></div>`;
}

async function vPay(id) {
  if (!ME) return needLogin();
  const a = await api.getAppt(id); if (!a || a.patientUid !== ME.uid) return `<div class="wrap page">${empty("doc", t("no_results"))}</div>`;
  if (a.paid || a.status === "confirmed") { api.notify(a.doctorId, "new_booking", a.id, "nb_" + a.id); }
  if (a.paid || a.status === "confirmed") return `<div class="wrap page" style="max-width:640px"><div class="card" style="text-align:center;padding:32px"><div class="ic" style="margin:0 auto;width:64px;height:64px;--c:#1f8f5f">${I("check", 34)}</div><h1 style="margin-top:14px">${t("booked_ok")}</h1>
    <p class="lead" style="margin:0 auto">${esc(a.doctorName)} · ${typeName(a.type)}<br><b>${when(a.start)}</b></p>${a.payRef ? `<p style="color:var(--mut);font-size:13px">${lang() === "so" ? "Tixraaca lacagta" : "Payment ref"}: ${esc(a.payRef)}</p>` : ""}
    <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><a class="btn" href="#/appt/${esc(a.id)}">${I("lock", 18)} ${lang() === "so" ? "Fur qolka la-tashiga" : "Open consultation room"}</a><a class="btn sec" href="#/account">${t("nav_dashboard")}</a></div></div></div>`;
  if (a.status === "cancelled") return `<div class="wrap page" style="max-width:640px"><div class="errbox">${lang() === "so" ? "Waqtiga lacag-bixintu wuu dhammaaday, ballantana waa la sii daayay. Fadlan mar kale ballanso." : "The payment window expired and the slot was released. Please book again."}</div><a class="btn" style="margin-top:12px" href="#/book/${esc(a.doctorId)}">${t("book_title")}</a></div>`;
  const left = Math.max(0, a.expiresAt - Date.now()), m = S.pm || "evc", fail = new URLSearchParams(location.hash.split("?")[1] || "").get("fail");
  return `<div class="wrap page" style="max-width:720px"><h1>${t("pay_title")}</h1>
    <div class="card"><div class="row"><div><b style="color:var(--navy)">${esc(a.doctorName)}</b><div class="meta">${typeName(a.type)} · ${when(a.start)}</div></div><span class="price">${money(a.price)}</span></div>
      <div class="warn" style="margin-top:12px">${I("clock", 14)} ${lang() === "so" ? "Waqtiga laguu hayo" : "Slot held for"}: <b id="holdc">${Math.floor(left / 6e4)}:${String(Math.floor(left / 1e3) % 60).padStart(2, "0")}</b></div></div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0">${t("pay_method")}</h3>
      <div class="types">${PAY_METHODS.map((p) => `<button data-act="pm" data-v="${p.id}" aria-pressed="${m === p.id}" ${p.live ? "" : "disabled"}><b>${esc(p.name)}</b><span>${p.live ? esc(p.hint) : (lang() === "so" ? "Dhowaan" : "Soon")}</span></button>`).join("")}</div>
      ${m !== "card" ? `<label class="f" style="margin-top:12px">${t("pay_phone")}<input class="in" id="pphone" inputmode="tel" placeholder="61xxxxxxx" value="${esc(S.pphone || "")}"></label>` : `<p class="note" style="margin-top:12px">${lang() === "so" ? "Waxaa laguu wareejinayaa bog ammaan ah oo kaarka lagu bixiyo. Xogta kaarka ASTURE ma kaydiso." : "You will be redirected to a secure card page. ASTURE never stores card details."}</p>`}
      ${!PAY_SERVER && !DEMO ? `<div class="warn" style="margin-top:12px">${t("pay_setup")}</div>` : ""}
      <button class="btn w" style="margin-top:14px" data-act="paygo" data-id="${esc(a.id)}" ${!PAY_SERVER && !DEMO ? "disabled" : ""}>${I("lock", 18)} ${t("pay_now")} · ${money(a.price)}</button>
      ${DEMO ? `<p class="warn" style="margin-top:12px">${lang() === "so" ? "Nooca TUSAALAHA: lacag dhab ah lama jarayo. Badhanka wuxuu ballanta u calaamadinayaa \"la bixiyay (demo)\"." : "DEMO mode: no real money is charged. The button marks the booking \"paid (demo)\"."}</p>` : ""}
      <div id="paymsg">${fail ? `<div class="errbox" style="margin-top:12px">${lang() === "so" ? "Lacag-bixinta kaarka lama dhammaystirin." : "Card payment was not completed."}</div>` : ""}</div></div></div>`;
}

function needLogin() { return `<div class="wrap page" style="max-width:520px"><div class="card" style="text-align:center;padding:30px">${I("lock", 34)}<h2>${lang() === "so" ? "Fadlan gal akoonkaaga" : "Please log in"}</h2><a class="btn" href="#/login?next=${encodeURIComponent(location.hash.slice(2))}">${t("nav_login")}</a></div></div>`; }

// ---------- gelitaanka ----------
function vLogin(q) {
  const nx = q.get("next") || "account";
  return `<div class="wrap page" style="max-width:460px"><div class="card" style="padding:24px"><h1 style="font-size:26px">${t("login_title")}</h1>
    <form id="flogin" style="display:flex;flex-direction:column;gap:12px;margin-top:12px" data-next="${esc(nx)}">
      <label class="f">${t("email")}<input class="in" name="email" type="email" autocomplete="email" required></label>
      <label class="f">${t("password")}<input class="in" name="password" type="password" autocomplete="current-password" required minlength="6"></label>
      <div id="lerr"></div><button class="btn w" type="submit">${t("nav_login")}</button>
      <div class="row"><a href="#" data-act="forgot">${t("forgot")}</a><a href="#/register?next=${encodeURIComponent(nx)}">${t("no_account")}</a></div></form>
    ${DEMO ? `<div class="warn" style="margin-top:16px"><b>${lang() === "so" ? "Nooca tusaalaha · gal adigoo ah:" : "Demo mode · log in as:"}</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn sm sec" data-act="demologin" data-v="patient">${lang() === "so" ? "Bukaan" : "Patient"}</button><button class="btn sm sec" data-act="demologin" data-v="doctor">${lang() === "so" ? "Dhakhtar" : "Doctor"}</button><button class="btn sm sec" data-act="demologin" data-v="admin">Admin</button></div></div>` : ""}
    <p style="text-align:center;margin:16px 0 0"><a href="#/join">${t("i_am_doctor")} →</a></p></div></div>`;
}
function vRegister(q, doctor) {
  const nx = q.get("next") || (doctor ? "join" : "account");
  return `<div class="wrap page" style="max-width:560px"><div class="card" style="padding:24px"><h1 style="font-size:26px">${doctor ? t("doc_join_title") : t("register_title")}</h1>
    ${doctor ? `<p class="lead">${lang() === "so" ? "Tallaabada 1aad: samee akoon. Tallaabada 2aad: soo gudbi shahaadooyinkaaga." : "Step 1: create an account. Step 2: submit your credentials."}</p>` : ""}
    <form id="freg" style="display:flex;flex-direction:column;gap:12px;margin-top:12px" data-next="${esc(nx)}" novalidate>
      <label class="f">${t("full_name")} *<input class="in" name="name" required minlength="3" autocomplete="name"></label>
      ${doctor ? "" : `<label class="f">${t("display_name")}<input class="in" name="display" maxlength="30" placeholder="${lang() === "so" ? "Tusaale: Hodan" : "e.g. Sam"}"></label>`}
      <label class="f">${t("email")} *<input class="in" name="email" type="email" required autocomplete="email"></label>
      <label class="f">${t("password")} *<input class="in" name="password" type="password" required minlength="8" autocomplete="new-password"><small style="color:var(--mut);font-weight:500">${lang() === "so" ? "Ugu yaraan 8 xaraf" : "At least 8 characters"}</small></label>
      <div class="grid g2"><label class="f">${t("dob")} *<input class="in" name="dob" type="date" required max="${new Date().toISOString().slice(0, 10)}"></label>
      <label class="f">${t("country")} *<select class="in" name="country" required><option value=""></option>${COUNTRIES.map((c) => `<option>${c}</option>`).join("")}</select></label></div>
      <label class="f">${t("pref_lang")}<select class="in" name="lang"><option value="so">Soomaali</option><option value="en" ${lang() === "en" ? "selected" : ""}>English</option></select></label>
      <label class="chk"><input type="checkbox" name="terms" required><span>${t("agree_terms")} (<a href="#/terms" target="_blank">${t("terms")}</a>, <a href="#/privacy" target="_blank">${t("privacy")}</a>)</span></label>
      <label class="chk"><input type="checkbox" name="privacy" required><span>${t("agree_privacy")}</span></label>
      <p style="font-size:12.5px;color:var(--mut);margin:0">${t("under18")}</p>
      <div id="rerr"></div><button class="btn w" type="submit">${t("register_title")}</button>
      <a href="#/login?next=${encodeURIComponent(nx)}" style="text-align:center">${t("have_account")}</a></form></div></div>`;
}

// ---------- codsiga dhakhtarka ----------
async function vJoin() {
  if (!ME) return vRegister(new URLSearchParams(), true);
  if (!ME.verified && !DEMO) return `<div class="wrap page" style="max-width:560px"><div class="card" style="padding:24px"><h1 style="font-size:24px">${t("doc_join_title")}</h1><div class="warn">${t("verify_email")}</div><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn sec" data-act="resend">${t("resend")}</button><button class="btn" data-act="reloaduser">${lang() === "so" ? "Waan xaqiijiyay" : "I've verified"}</button></div></div></div>`;
  const my = await api.myDoctor().catch(() => null), d = my || {}, pv = (my && my.priv) || {};
  const j = S.join = S.join || { files: [], photo: d.photo || "" };
  if (my && !S.joinEdit) return `<div class="wrap page" style="max-width:640px"><div class="card" style="padding:24px"><h1 style="font-size:26px">${t("doc_join_title")}</h1>
    <p>${lang() === "so" ? "Xaaladda codsigaaga:" : "Application status:"} ${badge(d.status)}</p>${d.statusNote ? `<p class="note">${esc(d.statusNote)}</p>` : ""}
    ${d.status === "verified" ? `<div class="okbox">${lang() === "so" ? "Waa lagu xaqiijiyay! Astaantaadu hadda dadweynaha ayay u muuqataa." : "You are verified! Your profile is now public."}</div><a class="btn" style="margin-top:12px" href="#/account">${t("nav_dashboard")}</a>` : `<p class="lead">${t("doc_join_sub")}</p><button class="btn sec" data-act="joinedit">${lang() === "so" ? "Wax ka beddel / ku dar dukumentiyo" : "Edit / add documents"}</button>`}</div></div>`;
  const ck = (arr, v) => (arr || []).includes(v) ? "checked" : "";
  return `<div class="wrap page" style="max-width:820px"><h1>${t("doc_join_title")}</h1><p class="lead">${t("doc_join_sub")}</p>
  <form id="fjoin" class="card" style="display:flex;flex-direction:column;gap:14px;padding:22px;margin-top:14px" novalidate>
    <h3 style="margin:0">${lang() === "so" ? "1. Macluumaadka shakhsiga" : "1. Personal details"}</h3>
    <div style="display:flex;gap:14px;align-items:center">${avatar({ name: d.name || ME.name, photo: j.photo }, "lg")}<label class="btn sec sm" for="jphoto">${I("user", 16)} ${lang() === "so" ? "Sawir xirfadeed" : "Professional photo"}</label><input type="file" id="jphoto" accept="image/*" hidden></div>
    <div class="grid g2"><label class="f">${t("full_name")} *<input class="in" name="name" required value="${esc(d.name || ME.name || "")}" placeholder="Dr. …"></label>
      <label class="f">${lang() === "so" ? "Taleefan" : "Phone"} *<input class="in" name="phone" required inputmode="tel" value="${esc(pv.phone || "")}"></label>
      <label class="f">${t("country")} *<select class="in" name="country" required><option value=""></option>${COUNTRIES.map((c) => `<option ${d.country === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
      <label class="f">${lang() === "so" ? "Jinsiga" : "Gender"} *<select class="in" name="gender" required><option value=""></option><option value="female" ${d.gender === "female" ? "selected" : ""}>${t("female")}</option><option value="male" ${d.gender === "male" ? "selected" : ""}>${t("male")}</option></select></label></div>
    <h3 style="margin:6px 0 0">${lang() === "so" ? "2. Takhasuska & waxbarashada" : "2. Specialty & education"}</h3>
    <div><span class="f">${t("search_spec")} *</span><div class="tags" style="margin-top:6px">${SPECS.map((s) => `<label class="pill"><input type="checkbox" name="specs" value="${s.id}" ${ck(d.specs, s.id)} style="accent-color:var(--p)"> ${esc(tx(s.name))}</label>`).join("")}</div></div>
    <div class="grid g3"><label class="f">${lang() === "so" ? "Shahaadada caafimaad" : "Medical degree"} *<input class="in" name="degree" required value="${esc(tx(d.degree) || "")}" placeholder="MBBS, MD…"></label>
      <label class="f">${lang() === "so" ? "Jaamacadda" : "University"} *<input class="in" name="university" required value="${esc(d.university || "")}"></label>
      <label class="f">${lang() === "so" ? "Sannadka qalinjabinta" : "Graduation year"} *<input class="in" name="gradYear" type="number" min="1960" max="${new Date().getFullYear()}" required value="${esc(d.gradYear || "")}"></label></div>
    <div class="grid g3"><label class="f">${lang() === "so" ? "Lambarka shatiga" : "License number"} *<input class="in" name="license" required value="${esc(pv.license || "")}"><small style="color:var(--mut);font-weight:500">${lang() === "so" ? "Dadweynaha looma muujiyo" : "Never shown publicly"}</small></label>
      <label class="f">${lang() === "so" ? "Hay'adda shatiga bixisay" : "Licensing authority"} *<input class="in" name="authority" required value="${esc(pv.authority || "")}"></label>
      <label class="f">${lang() === "so" ? "Sannadaha khibradda" : "Years of experience"} *<input class="in" name="years" type="number" min="0" max="60" required value="${esc(d.years ?? "")}"></label></div>
    <div><span class="f">${t("languages")} *</span><div class="tags" style="margin-top:6px">${LANGS.map((l) => `<label class="pill"><input type="checkbox" name="langs" value="${l}" ${ck(d.langs, l)} style="accent-color:var(--p)"> ${l}</label>`).join("")}</div></div>
    <label class="f">${lang() === "so" ? "Taariikh nololeed (bukaannada ayaa arka)" : "Biography (shown to patients)"} *<textarea class="in" name="bio" required minlength="40" maxlength="1500">${esc(tx(d.bio))}</textarea></label>
    <h3 style="margin:6px 0 0">${lang() === "so" ? "3. Dukumentiyada (qarsoodi · sarkaalka xaqiijinta oo keliya)" : "3. Documents (private · verification officer only)"}</h3>
    <div class="grid g2"><div><label class="upl" for="jlic">${I("doc", 22)}<br>${lang() === "so" ? "Shatiga (sawir ama PDF)" : "License (image or PDF)"}</label><input type="file" id="jlic" data-kind="license" accept="image/*,application/pdf" multiple hidden></div>
      <div><label class="upl" for="jcert">${I("doc", 22)}<br>${lang() === "so" ? "Shahaadooyinka (sawir ama PDF)" : "Certificates (image or PDF)"}</label><input type="file" id="jcert" data-kind="degree" accept="image/*,application/pdf" multiple hidden></div></div>
    <div class="files">${j.files.map((f, i) => `<span>${I("doc", 14)} ${esc(f.kind)} · ${esc(f.name)} <button type="button" data-act="jdel" data-i="${i}" aria-label="x">✕</button></span>`).join("")}</div>
    <small style="color:var(--mut)">${lang() === "so" ? "PDF: ugu badnaan 650KB. Sawirrada si toos ah ayaa loo yareeyaa." : "PDF: max 650KB. Images are compressed automatically."}</small>
    <label class="chk"><input type="checkbox" name="truth" required><span>${lang() === "so" ? "Waxaan caddaynayaa in xogtaani run tahay, iyo inaan adeeg ka bixin doono oo keliya takhasuska shatigaygu ii oggolaado." : "I confirm this information is true and I will only practice within my licensed scope."}</span></label>
    <label class="chk"><input type="checkbox" name="conf" required><span>${lang() === "so" ? "Waxaan ballan qaadayaa inaan xogta bukaannada si qarsoodi ah u hayo, aanan duubin la-tashiyada, cidnana la wadaagin." : "I agree to keep patient information confidential, never record consultations, and never share data."}</span></label>
    <div id="jerr"></div><button class="btn" type="submit">${I("shield", 18)} ${t("submit")}</button></form></div>`;
}

// ---------- qolka la-tashiga ----------
let unMsgs = null;
async function vAppt(id) {
  if (!ME) return needLogin();
  const a = await api.getAppt(id); if (!a) return `<div class="wrap page">${empty("doc", t("no_results"))}</div>`;
  const isDoc = a.doctorId === ME.uid, isPat = a.patientUid === ME.uid;
  if (!isDoc && !isPat) return `<div class="wrap page"><div class="errbox">${lang() === "so" ? "Ma lihid oggolaansho aad ku gasho qolkan." : "You are not authorised to access this room."}</div></div>`;
  if (a.status === "awaiting_payment" && isPat) { go("/pay/" + id); return ""; }
  const open = a.start - 10 * 6e4, close = a.start + (a.dur || 20) * 6e4 + 60 * 6e4, now = Date.now();
  const live = a.status === "confirmed" && now >= open && now <= close;
  const VD = ((await api.settings().catch(() => ({}))).video || "meet.jit.si").replace(/[^a-z0-9.\-]/gi, "");
  const room = "ASTURE-" + id + "-" + (a.patientUid || "").slice(0, 6) + (a.doctorId || "").slice(-6);
  const call = a.type !== "text" ? (S.inCall === id && live ? `<div class="call"><iframe allow="camera;microphone;fullscreen;display-capture" src="https://${VD}/${encodeURIComponent(room)}#config.prejoinPageEnabled=false&config.startWithVideoMuted=${a.type === "audio"}&config.disableDeepLinking=true&userInfo.displayName=%22${encodeURIComponent(isDoc ? a.doctorName : (a.patientAlias || "Bukaan"))}%22"></iframe></div>`
    : `<div class="call"><div style="padding:20px">${I(a.type === "audio" ? "phone" : "video", 42)}<h3 style="color:#fff">${typeName(a.type)} · ${when(a.start)}</h3>${live ? `<button class="btn" data-act="joincall" data-id="${esc(id)}">${t("join")}</button><p style="font-size:12.5px;opacity:.8;margin-top:10px">${lang() === "so" ? "Qolka waa gaar. Lama duubo." : "Private room. Not recorded."}</p>` : `<p>${a.status === "confirmed" ? t("consult_not_open") : badge(a.status)}</p>`}</div></div>`) : "";
  const cl = isDoc ? await api.getClinical(id).catch(() => ({ notes: "" })) : null;
  setTimeout(() => { if (unMsgs) unMsgs(); unMsgs = api.watchMsgs(id, (ms) => { const box = $("msgs"); if (!box) return; box.innerHTML = ms.length ? ms.map((m) => `<div class="msg ${m.uid === ME.uid ? "me" : "th"}">${esc(m.text)}<small>${hm(m.at)}</small></div>`).join("") : `<div class="empty" style="padding:20px">${I("chat", 30)}<div>${lang() === "so" ? "Fariimo weli ma jiraan." : "No messages yet."}</div></div>`; box.scrollTop = box.scrollHeight; }); }, 0);
  return `<div class="wrap page"><div class="crumb"><a href="#/account">${t("nav_dashboard")}</a> › ${t("chat")}</div>
    <div class="row" style="flex-wrap:wrap"><h1 style="font-size:24px">${isDoc ? esc(a.patientAlias || "Bukaan") : esc(a.doctorName)} · ${typeName(a.type)}</h1>${badge(a.status)}</div>
    <p style="color:var(--mut);margin-top:0">${when(a.start)} · ${t("your_tz")}: ${esc(UTZ)}</p>
    <div class="room"><div>${call}
      ${a.note && isDoc ? `<div class="card" style="margin-top:14px"><b>${lang() === "so" ? "Sababta bukaanka" : "Patient's reason"}</b><p style="margin:6px 0 0;white-space:pre-wrap">${esc(a.note)}</p></div>` : ""}
      ${a.followup ? `<div class="okbox" style="margin-top:14px"><b>${t("followup")}</b><p style="margin:6px 0 0;white-space:pre-wrap">${esc(a.followup)}</p>${isPat ? `<a class="btn sm" style="margin-top:10px" href="#/book/${esc(a.doctorId)}">${lang() === "so" ? "Ballanso la-socod" : "Book follow-up"}</a>` : ""}</div>` : ""}
      ${isDoc ? `<div class="card" style="margin-top:14px"><h3 style="margin-top:0">${I("lock", 16)} ${t("notes")}</h3><textarea class="in" id="cnotes" placeholder="${lang() === "so" ? "Bukaanku ma arko" : "Not visible to the patient"}">${esc(cl.notes || "")}</textarea>
        <h3>${t("followup")}</h3><textarea class="in" id="cfollow" placeholder="${lang() === "so" ? "Bukaanku wuu arkaa" : "Visible to the patient"}">${esc(a.followup || "")}</textarea>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn" data-act="csave" data-id="${esc(id)}">${t("save")}</button>${a.status === "confirmed" ? `<button class="btn sec" data-act="apst" data-v="completed" data-id="${esc(id)}">${t("end_consult")}</button><button class="btn danger" data-act="apst" data-v="no_show" data-id="${esc(id)}">${t("ap_no_show")}</button>` : ""}</div></div>` : ""}
    </div>
    <div class="card"><h3 style="margin-top:0">${I("chat", 18)} ${t("chat")}</h3><div class="msgs" id="msgs"><div class="empty">${t("loading")}</div></div>
      ${a.status === "confirmed" || a.status === "completed" ? `<form id="fmsg" data-id="${esc(id)}" style="display:flex;gap:8px;margin-top:8px"><input class="in" name="m" maxlength="2000" placeholder="${t("type_msg")}" autocomplete="off"><button class="btn" type="submit">${t("send")}</button></form>` : `<p class="note">${lang() === "so" ? "Fariimaha waxay furmaan marka ballanta la xaqiijiyo." : "Messaging opens once the booking is confirmed."}</p>`}
      <p style="font-size:12px;color:var(--mut);margin:8px 0 0">${I("lock", 12)} ${lang() === "so" ? "Fariimahan waxaa arka adiga iyo " + (isDoc ? "bukaanka" : "dhakhtarkaaga") + " oo keliya." : "Only you and your " + (isDoc ? "patient" : "doctor") + " can see these messages."}</p></div></div></div>`;
}

// ---------- AKOONKA (bukaan / dhakhtar / admin) ----------
async function vAccount(q) {
  if (!ME) return needLogin();
  const role = ME.isAdmin && q.get("as") !== "me" ? "admin" : ME.role === "doctor" ? "doctor" : "patient";
  const tab = q.get("t") || "overview";
  const M = role === "admin" ? [["overview", "chart", t("overview")], ["notif", "bell", lang() === "so" ? "Ogeysiisyada" : "Notifications"], ["verify", "shield", t("verification")], ["doctors", "user", t("doctors")], ["appts", "cal", t("appointments")], ["money", "money", t("payments")], ["payouts", "money", t("payouts")], ["questions", "q", t("nav_questions")], ["articles", "book", t("nav_learn")], ["support", "chat", lang() === "so" ? "Taageero" : "Support"], ["users", "user", lang() === "so" ? "Isticmaalayaasha" : "Users & roles"], ["privacy", "lock", lang() === "so" ? "Codsiyada qarsoodiga" : "Privacy requests"], ["logs", "doc", lang() === "so" ? "Diiwaanka amniga" : "Security logs"], ["settings", "gear", t("settings")]]
    : role === "doctor" ? [["overview", "chart", t("overview")], ["notif", "bell", lang() === "so" ? "Ogeysiisyada" : "Notifications"], ["appts", "cal", t("appointments")], ["hours", "clock", lang() === "so" ? "Waqtiyada" : "Availability"], ["profile", "user", t("profile")], ["earn", "money", t("earnings")], ["settings", "gear", t("settings")]]
    : [["overview", "home", t("overview")], ["notif", "bell", lang() === "so" ? "Ogeysiisyada" : "Notifications"], ["appts", "cal", t("appointments")], ["pays", "money", lang() === "so" ? "Lacag-bixinnada" : "Payment history"], ["profile", "user", t("profile")], ["privacy", "lock", lang() === "so" ? "Qarsoodiga" : "Privacy settings"]];
  let body = "";
  try { body = tab === "notif" ? notifTab() : role === "admin" ? await adminTab(tab) : role === "doctor" ? await doctorTab(tab) : await patientTab(tab); if (!ME.isAdmin && tab === "overview") { const bi = await api.bootstrapInfo(); if (bi.can) body = `<div class="okbox" style="margin-bottom:14px"><b>${lang() === "so" ? "Dejinta ugu horreysa" : "First-time setup"}</b><p style="margin:6px 0 10px">${lang() === "so" ? "Emailkaaga ayaa loo diyaariyay inuu noqdo Super Admin-ka ASTURE. Tani hal mar oo keliya ayay dhacaysaa." : "Your email is authorised to become the ASTURE Super Admin. This works only once."}</p><button class="btn sm" data-act="claimsuper">${lang() === "so" ? "Noqo Super Admin" : "Become Super Admin"}</button></div>` + body; } } catch (e) { console.error(e); body = `<div class="errbox">${errMsg(e)}</div>`; }
  return `<div class="wrap dash"><nav class="side"><div class="who"><b>${esc(ME.display || ME.name || "")}</b><small>${esc(role === "admin" ? "Admin · " + (ME.adminRole || "") : role === "doctor" ? (lang() === "so" ? "Dhakhtar" : "Doctor") : (lang() === "so" ? "Bukaan" : "Patient"))}</small></div>
    ${M.map(([k, ic, l]) => `<a href="#/account?t=${k}${q.get("as") ? "&as=" + q.get("as") : ""}" class="${tab === k ? "on" : ""}">${I(ic, 18)} ${esc(l)}</a>`).join("")}
    ${ME.isAdmin ? `<a href="#/account?${role === "admin" ? "as=me" : ""}">${I("user", 18)} ${role === "admin" ? (lang() === "so" ? "Akoonkayga shakhsiga" : "My personal account") : "Admin"}</a>` : ""}
    <a href="#" data-act="logout">${I("out", 18)} ${t("nav_logout")}</a></nav>
    <main>${!ME.verified && !DEMO ? `<div class="warn" style="margin-bottom:14px">${t("verify_email")} <button class="btn ghost" data-act="resend">${t("resend")}</button> <button class="btn ghost" data-act="reloaduser">${lang() === "so" ? "Waan xaqiijiyay" : "I've verified"}</button></div>` : ""}${body}</main></div>`;
}
const apItem = (a, who) => { const o = parts(a.start, UTZ); return `<div class="card ap" style="margin-top:10px"><div class="dt"><small>${MO[lang()][+o.month - 1]}</small><b>${+o.day}</b><small>${hm(a.start)}</small></div><div class="bd"><b>${esc(who === "doc" ? (a.patientAlias || "Bukaan") : a.doctorName)}</b><small>${typeName(a.type)} · ${money(a.price)} ${a.paid ? "✓" : ""}</small></div>${badge(a.status)}<a class="btn sm ${a.status === "awaiting_payment" && who !== "doc" ? "" : "sec"}" href="#/${a.status === "awaiting_payment" && who !== "doc" ? "pay" : "appt"}/${esc(a.id)}">${a.status === "awaiting_payment" && who !== "doc" ? t("pay_now") : (lang() === "so" ? "Fur" : "Open")}</a></div>`; };

function notifTab() {
  const can = "Notification" in window, perm = can ? Notification.permission : "denied";
  return `<div class="row"><h1>${lang() === "so" ? "Ogeysiisyada" : "Notifications"}</h1>${unread() ? `<button class="btn sm sec" data-act="readall">${lang() === "so" ? "Dhammaan akhriyay" : "Mark all read"}</button>` : ""}</div>
    ${can && perm !== "granted" ? `<div class="note" style="margin-bottom:12px">${I("bell", 14)} ${lang() === "so" ? "Daar ogeysiisyada browser-ka si aad u ogaato inta app-ku furan yahay." : "Enable browser notifications while the app is open."} <button class="btn sm" data-act="notifperm">${lang() === "so" ? "Daar" : "Enable"}</button></div>` : ""}
    <p style="color:var(--mut);font-size:13px">${I("lock", 12)} ${lang() === "so" ? "Ogeysiisyadu weligood ma sheegaan dhibaatadaada caafimaad." : "Notifications never mention your medical condition."}</p>
    ${NOTIFS.length ? NOTIFS.map((n) => `<a class="card ap" style="margin-top:8px;${n.read ? "opacity:.65" : ""}" href="#/${n.apptId ? "appt/" + esc(n.apptId) : "account"}" data-act="nopen" data-id="${esc(n.id)}"><span class="ic" style="width:40px;height:40px">${I(n.kind === "message" ? "chat" : n.kind === "doctor_status" ? "shield" : "cal", 18)}</span><div class="bd"><b>${esc(ntxt(n.kind))}</b><small>${when(n.at)}</small></div>${n.read ? "" : `<span class="stt info">${lang() === "so" ? "Cusub" : "New"}</span>`}</a>`).join("") : empty("bell", lang() === "so" ? "Ogeysiis ma jiro." : "No notifications.")}`;
}
// Xusuusin: ballanta xigta 24 saacadood gudahood
const reminder = (L, who) => { const n = Date.now(), x = L.filter((a) => a.status === "confirmed" && a.start > n - 15 * 6e4 && a.start - n < 864e5).sort((a, b) => a.start - b.start)[0]; return x ? `<div class="okbox" style="margin-bottom:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">${I("clock", 20)}<div style="flex:1"><b>${lang() === "so" ? "Xusuusin: ballantaada xigta" : "Reminder: your next appointment"}</b><div>${esc(who === "doc" ? (x.patientAlias || "Bukaan") : x.doctorName)} · ${typeName(x.type)} · <b>${when(x.start)}</b></div></div><a class="btn sm" href="#/appt/${esc(x.id)}">${lang() === "so" ? "Fur qolka" : "Open room"}</a></div>` : ""; };

async function patientTab(tab) {
  const L = await api.myAppts(), now = Date.now();
  const up = L.filter((a) => ["confirmed", "awaiting_payment", "rescheduled"].includes(a.status) && a.start + 36e5 > now).sort((a, b) => a.start - b.start), past = L.filter((a) => !up.includes(a));
  if (tab === "overview") return `${reminder(L)}<h1>${lang() === "so" ? "Salaan" : "Hello"}, ${esc(ME.display || (ME.name || "").split(" ")[0])} 👋</h1>
    <div class="stats"><div class="stat"><small>${t("upcoming")}</small><b>${up.length}</b></div><div class="stat"><small>${lang() === "so" ? "Dhammaaday" : "Completed"}</small><b>${L.filter((a) => a.status === "completed").length}</b></div><div class="stat"><small>${lang() === "so" ? "Lacag sugaysa" : "Pending payments"}</small><b>${L.filter((a) => a.status === "awaiting_payment").length}</b></div><div class="stat"><small>${lang() === "so" ? "Ballamo dhan" : "All bookings"}</small><b>${L.length}</b></div></div>
    <div class="row" style="margin-top:22px"><h3 style="margin:0">${t("upcoming")}</h3><a class="btn sm" href="#/doctors">${t("nav_book")}</a></div>
    ${up.length ? up.map((a) => apItem(a)).join("") : empty("cal", lang() === "so" ? "Ballan soo socda ma jiro." : "No upcoming appointments.")}`;
  if (tab === "appts") return `<h1>${t("appointments")}</h1><h3>${t("upcoming")}</h3>${up.length ? up.map((a) => apItem(a) + (a.status === "confirmed" ? `<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px"><button class="btn sm sec" data-act="presch" data-id="${esc(a.id)}">${lang() === "so" ? "Beddel waqtiga" : "Reschedule"}</button><button class="btn sm danger" data-act="pcancel" data-id="${esc(a.id)}">${t("cancel")}</button></div>` : "")).join("") : empty("cal", lang() === "so" ? "Ballan soo socda ma jiro." : "No upcoming appointments.")}
    <h3 style="margin-top:26px">${t("history")}</h3>${past.length ? past.map((a) => apItem(a)).join("") : empty("clock", lang() === "so" ? "Taariikh ma jirto." : "No history yet.")}`;
  if (tab === "pays") { const P2 = L.filter((a) => a.paid); return `<h1>${lang() === "so" ? "Lacag-bixinnada" : "Payment history"}</h1>${P2.length ? `<div class="card tbl"><table class="t"><tr><th>${lang() === "so" ? "Taariikh" : "Date"}</th><th>${t("doctors")}</th><th>${lang() === "so" ? "Nooca" : "Type"}</th><th>${lang() === "so" ? "Lacag" : "Amount"}</th><th>Ref</th><th></th></tr>${P2.map((a) => `<tr><td>${dayLbl(a.start)}</td><td>${esc(a.doctorName)}</td><td>${typeName(a.type)}</td><td>${money(a.price)}</td><td><small>${esc(a.payRef || "")}</small></td><td>${badge(a.status)}</td></tr>`).join("")}</table></div>` : empty("money", lang() === "so" ? "Lacag-bixin weli ma jirto." : "No payments yet.")}`; }
  if (tab === "profile") return profileForm();
  if (tab === "privacy") return `<h1>${lang() === "so" ? "Qarsoodiga" : "Privacy settings"}</h1><div class="card"><p>${lang() === "so" ? "Xogtaada caafimaad waxaa arka adiga iyo dhakhtarkaaga oo keliya. Waxaad codsan kartaa nuqul xogtaada ah ama in la tirtiro akoonkaaga." : "Only you and your treating doctor see your health information. You can request a copy of your data or account deletion."}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sec" data-act="preq" data-v="export">${lang() === "so" ? "Codso nuqul xogtayda" : "Request my data"}</button><button class="btn danger" data-act="preq" data-v="delete">${lang() === "so" ? "Codso in akoonka la tirtiro" : "Request account deletion"}</button></div></div>`;
  return "";
}
function profileForm() {
  return `<h1>${t("profile")}</h1><form id="fme" class="card" style="display:flex;flex-direction:column;gap:12px;max-width:560px">
    <label class="f">${t("full_name")}<input class="in" name="name" value="${esc(ME.name || "")}" required></label>
    <label class="f">${t("display_name")}<input class="in" name="display" value="${esc(ME.display || "")}" maxlength="30"></label>
    <label class="f">${t("country")}<select class="in" name="country">${COUNTRIES.map((c) => `<option ${ME.country === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
    <label class="f">${t("pref_lang")}<select class="in" name="lang"><option value="so">Soomaali</option><option value="en" ${ME.lang === "en" ? "selected" : ""}>English</option></select></label>
    <p style="color:var(--mut);font-size:13px;margin:0">${t("email")}: ${esc(ME.email || "")}</p><button class="btn" type="submit">${t("save")}</button></form>`;
}

async function doctorTab(tab) {
  const d = await api.myDoctor().catch(() => null);
  if (!d) return `<div class="card"><h2>${t("doc_join_title")}</h2><p>${t("doc_join_sub")}</p><a class="btn" href="#/join">${t("submit")}</a></div>`;
  const banner = d.status !== "verified" ? `<div class="${d.status === "rejected" || d.status === "suspended" ? "errbox" : "warn"}" style="margin-bottom:14px">${lang() === "so" ? "Xaaladda astaantaada" : "Profile status"}: ${badge(d.status)} ${d.statusNote ? "· " + esc(d.statusNote) : ""} · ${lang() === "so" ? "Ballamo ma heli kartid inta lagu xaqiijinayo." : "You can't receive bookings until verified."} <a href="#/join" data-act="joinedit">${lang() === "so" ? "Eeg codsiga" : "View application"}</a></div>` : "";
  const L = await api.doctorAppts(), now = Date.now();
  const paid = L.filter((a) => a.paid && ["confirmed", "completed"].includes(a.status));
  const earned = paid.filter((a) => a.status === "completed").reduce((s, a) => s + a.price * (100 - (a.commission ?? 30)) / 100, 0);
  const pend = paid.filter((a) => a.status === "confirmed").reduce((s, a) => s + a.price * (100 - (a.commission ?? 30)) / 100, 0);
  const pos = await api.myPayouts(); const paidOut = pos.filter((p) => p.status !== "rejected").reduce((s, p) => s + Number(p.amount || 0), 0), avail = Math.max(0, Math.round((earned - paidOut) * 100) / 100);
  if (tab === "overview") { const today = L.filter((a) => ymdOf(a.start) === ymdOf(now) && a.status === "confirmed"); return `${banner}${reminder(L, "doc")}<h1>${esc(d.name)}</h1>
    <div class="stats"><div class="stat"><small>${lang() === "so" ? "Maanta" : "Today"}</small><b>${today.length}</b></div><div class="stat"><small>${t("upcoming")}</small><b>${L.filter((a) => a.status === "confirmed" && a.start > now - 36e5).length}</b></div><div class="stat"><small>${lang() === "so" ? "Dakhli la heli karo" : "Available"}</small><b>${money(avail)}</b></div><div class="stat"><small>${lang() === "so" ? "Sugaya (ballamo xaqiijisan)" : "Pending"}</small><b>${money(pend)}</b></div></div>
    <h3 style="margin-top:22px">${lang() === "so" ? "Ballamaha maanta" : "Today's appointments"}</h3>${today.length ? today.map((a) => apItem(a, "doc")).join("") : empty("cal", lang() === "so" ? "Maanta ballan ma jirto." : "No appointments today.")}`; }
  if (tab === "appts") { const up = L.filter((a) => a.status === "confirmed" && a.start > now - 36e5), past = L.filter((a) => !up.includes(a)).reverse(); return `${banner}<h1>${t("appointments")}</h1><h3>${t("upcoming")}</h3>${up.length ? up.map((a) => apItem(a, "doc") + `<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px"><button class="btn sm danger" data-act="dcancel" data-id="${esc(a.id)}">${lang() === "so" ? "Diid / jooji (lacagta waa la celinayaa)" : "Decline (patient refunded)"}</button></div>`).join("") : empty("cal", lang() === "so" ? "Ballan soo socda ma jiro." : "No upcoming appointments.")}<h3 style="margin-top:24px">${t("history")}</h3>${past.length ? past.map((a) => apItem(a, "doc")).join("") : empty("clock", "—")}`; }
  if (tab === "hours") { const h = d.hours || { tz: "Africa/Mogadishu", days: [0, 1, 2, 3, 4, 6], start: "09:00", end: "21:00", slot: 30 }; return `${banner}<h1>${lang() === "so" ? "Waqtiyada shaqada" : "Availability"}</h1><form id="fhours" class="card" style="display:flex;flex-direction:column;gap:12px;max-width:620px">
    <label class="f">${lang() === "so" ? "Aagga waqtiga (time zone)" : "Time zone"}<select class="in" name="tz">${["Africa/Mogadishu", "Africa/Nairobi", "Africa/Addis_Ababa", "Africa/Djibouti", "Asia/Dubai", "Asia/Riyadh", "Europe/London", "Europe/Stockholm", "Europe/Oslo", "Europe/Amsterdam", "America/New_York", "America/Chicago", "America/Toronto", "America/Los_Angeles"].map((z) => `<option ${h.tz === z ? "selected" : ""}>${z}</option>`).join("")}</select></label>
    <div><span class="f">${lang() === "so" ? "Maalmaha" : "Days"}</span><div class="tags" style="margin-top:6px">${[6, 0, 1, 2, 3, 4, 5].map((w) => `<label class="pill"><input type="checkbox" name="days" value="${w}" ${(h.days || []).includes(w) ? "checked" : ""}> ${WD[lang()][w]}</label>`).join("")}</div></div>
    <div class="grid g3"><label class="f">${lang() === "so" ? "Bilow" : "Start"}<input class="in" name="start" type="time" value="${esc(h.start)}"></label><label class="f">${lang() === "so" ? "Dhammaad" : "End"}<input class="in" name="end" type="time" value="${esc(h.end)}"></label><label class="f">${lang() === "so" ? "Muddada (daqiiqo)" : "Slot (min)"}<select class="in" name="slot">${[15, 20, 30, 45, 60].map((m) => `<option ${Number(h.slot) === m ? "selected" : ""}>${m}</option>`).join("")}</select></label></div>
    <button class="btn" type="submit">${t("save")}</button></form>`; }
  if (tab === "profile") return `${banner}<h1>${t("profile")}</h1><form id="fdprof" class="card" style="display:flex;flex-direction:column;gap:12px;max-width:720px">
    <div><span class="f">${t("methods")} & ${t("nav_pricing").toLowerCase()} (USD)</span><div class="grid g5" style="margin-top:6px">${TYPES.map((k) => `<label class="pill" style="flex-direction:column;align-items:flex-start;border-radius:14px"><span><input type="checkbox" name="types" value="${k}" ${(d.types || []).includes(k) ? "checked" : ""}> ${typeName(k)}</span><input class="in" name="price_${k}" type="number" min="0" step="0.5" value="${esc((d.prices || {})[k] ?? PRICES[k])}" style="min-height:36px;padding:6px 8px"></label>`).join("")}</div></div>
    <label class="f">${lang() === "so" ? "Taariikh nololeed" : "Biography"}<textarea class="in" name="bio" maxlength="1500">${esc(tx(d.bio))}</textarea></label>
    <p style="color:var(--mut);font-size:13px;margin:0">${lang() === "so" ? "Magaca, shahaadada iyo takhasuska waxaa lagu beddelaa codsiga (dib-u-eegis cusub)." : "Name, degree and specialty changes go through re-verification."} <a href="#/join" data-act="joinedit">${lang() === "so" ? "Codsiga" : "Application"}</a></p>
    <button class="btn" type="submit">${t("save")}</button></form>`;
  if (tab === "earn") return `${banner}<h1>${t("earnings")}</h1><div class="stats"><div class="stat"><small>${lang() === "so" ? "La kasbaday (dhammaaday)" : "Earned (completed)"}</small><b>${money(earned)}</b></div><div class="stat"><small>${lang() === "so" ? "La heli karo" : "Available"}</small><b>${money(avail)}</b></div><div class="stat"><small>${lang() === "so" ? "Sugaya" : "Pending"}</small><b>${money(pend)}</b></div><div class="stat"><small>${lang() === "so" ? "Qaybtaada" : "Your share"}</small><b>${100 - (paid[0] ? paid[0].commission ?? 30 : 30)}%</b></div></div>
    <form id="fpayout" class="card" style="margin-top:16px;display:flex;flex-direction:column;gap:10px;max-width:520px"><h3 style="margin:0">${t("request_payout")}</h3>
      <div class="grid g3"><label class="f">${lang() === "so" ? "Lacag" : "Amount"}<input class="in" name="amount" type="number" min="1" max="${avail}" step="0.01" value="${avail}" required></label><label class="f">${lang() === "so" ? "Habka" : "Method"}<select class="in" name="method"><option>EVC Plus</option><option>Zaad</option><option>Sahal</option><option>Bank</option></select></label><label class="f">${lang() === "so" ? "Lambarka" : "Number"}<input class="in" name="number" required></label></div>
      <button class="btn" type="submit" ${avail < 1 ? "disabled" : ""}>${t("request_payout")}</button></form>
    <h3 style="margin-top:20px">${t("payouts")}</h3>${pos.length ? `<div class="card tbl"><table class="t"><tr><th>${lang() === "so" ? "Taariikh" : "Date"}</th><th>${lang() === "so" ? "Lacag" : "Amount"}</th><th></th></tr>${pos.map((p) => `<tr><td>${dayLbl(p.at)}</td><td>${money(p.amount)}</td><td>${badge(p.status)}</td></tr>`).join("")}</table></div>` : empty("money", "—")}`;
  if (tab === "settings") return profileForm();
  return "";
}

async function adminTab(tab) {
  const role = ME.adminRole || "admin", can = (r) => role === "super" || role === "admin" || role === r;
  if (tab === "overview") {
    const [ds, ap, us, st] = await Promise.all([api.adminDoctors(), api.adminAppts(), api.adminUsers().catch(() => []), api.settings()]);
    const paid = ap.filter((a) => a.paid), now = Date.now(), mo = (ms) => ymdOf(ms).slice(0, 7);
    const months = [...Array(6)].map((_, i) => { const d = new Date(); d.setMonth(d.getMonth() - 5 + i); return d.toISOString().slice(0, 7); });
    const rev = months.map((m) => paid.filter((a) => mo(a.createdAt) === m).reduce((s, a) => s + a.price, 0)), mx = Math.max(1, ...rev);
    const bySpec = {}; ap.forEach((a) => { const d = ds.find((x) => x.id === a.doctorId); ((d && d.specs) || ["?"]).slice(0, 1).forEach((s) => (bySpec[s] = (bySpec[s] || 0) + 1)); });
    const gross = paid.reduce((s, a) => s + a.price, 0), comm = paid.reduce((s, a) => s + a.price * (a.commission ?? st.commission) / 100, 0);
    return `<h1>${t("overview")}</h1><div class="stats">
      <div class="stat"><small>${t("patients")}</small><b>${us.filter((u) => u.role !== "doctor").length}</b></div><div class="stat"><small>${t("doctors")} (${t("verified").toLowerCase()})</small><b>${ds.filter((d) => d.status === "verified").length}/${ds.length}</b></div>
      <div class="stat"><small>${lang() === "so" ? "Codsiyo sugaya" : "Pending applications"}</small><b>${ds.filter((d) => ["pending", "review"].includes(d.status)).length}</b></div><div class="stat"><small>${lang() === "so" ? "Ballamaha maanta" : "Today's bookings"}</small><b>${ap.filter((a) => ymdOf(a.start) === ymdOf(now) && a.status !== "cancelled").length}</b></div>
      <div class="stat"><small>${lang() === "so" ? "Dhammaaday" : "Completed"}</small><b>${ap.filter((a) => a.status === "completed").length}</b></div><div class="stat"><small>${lang() === "so" ? "Dakhliga guud" : "Gross volume"}</small><b>${money(gross)}</b></div>
      <div class="stat"><small>${t("commission")}</small><b>${money(comm)}</b></div><div class="stat"><small>${lang() === "so" ? "Lacag celin sugaysa" : "Pending refunds"}</small><b>${ap.filter((a) => a.refundReq && !a.refunded).length}</b></div></div>
      <div class="grid g2" style="margin-top:16px"><div class="card"><h3 style="margin-top:0">${lang() === "so" ? "Dakhliga bishii" : "Monthly revenue"}</h3><div class="bars">${rev.map((v, i) => `<div style="height:${(v / mx) * 100}%" title="${money(v)}"><span>${months[i].slice(5)}</span></div>`).join("")}</div><div style="height:22px"></div></div>
      <div class="card"><h3 style="margin-top:0">${lang() === "so" ? "Baahida takhasusyada" : "Specialty demand"}</h3>${Object.keys(bySpec).length ? Object.entries(bySpec).sort((a, b) => b[1] - a[1]).map(([s, n]) => `<div class="row" style="margin-top:6px"><span>${esc(specName(s))}</span><b>${n}</b></div>`).join("") : empty("chart", "—")}</div></div>`;
  }
  if (tab === "verify" || tab === "doctors") {
    if (!can("verifier")) return `<div class="errbox">${lang() === "so" ? "Oggolaansho ma lihid." : "Not permitted."}</div>`;
    const ds = (await api.adminDoctors()).filter((d) => tab === "doctors" || ["pending", "review"].includes(d.status));
    const open = S.dv && ds.find((d) => d.id === S.dv); const docs = open ? await api.doctorDocs(open.id).catch(() => []) : [];
    return `<h1>${tab === "verify" ? t("verification") : t("doctors")}</h1>${ds.length ? ds.map((d) => `<div class="card" style="margin-top:10px"><div class="row" style="flex-wrap:wrap"><div style="display:flex;gap:10px;align-items:center">${avatar(d)}<div><b style="color:var(--navy)">${esc(d.name)} ${d.demo ? `<span class="demo">${t("demo_badge")}</span>` : ""}</b><div class="meta">${esc(tx(d.degree) || "")} · ${esc(d.university || "")} ${esc(d.gradYear || "")} · ${esc(d.country || "")}</div></div></div>${badge(d.status)}</div>
      ${S.dv === d.id ? `<div style="margin-top:12px;display:grid;gap:10px"><div class="grid g3"><div><small style="color:var(--mut)">${lang() === "so" ? "Shatiga" : "License"}</small><div><b>${esc(d.priv.license || "—")}</b></div></div><div><small style="color:var(--mut)">${lang() === "so" ? "Hay'adda" : "Authority"}</small><div><b>${esc(d.priv.authority || "—")}</b></div></div><div><small style="color:var(--mut)">${lang() === "so" ? "Taleefan / email" : "Phone / email"}</small><div>${esc(d.priv.phone || "—")} · ${esc(d.email || "")}</div></div></div>
        <div><small style="color:var(--mut)">${t("expertise")}</small><div class="tags">${(d.specs || []).map((s) => `<span class="tag">${esc(specName(s))}</span>`).join("")}</div></div>
        <div><small style="color:var(--mut)">${lang() === "so" ? "Dukumentiyada" : "Documents"} (${docs.length})</small><div class="files">${docs.map((f, i) => `<span>${I("doc", 14)} ${esc(f.kind)} · <a href="#" data-act="docview" data-i="${i}">${esc(f.name || "file")}</a></span>`).join("") || "—"}</div></div>
        <div class="note">${lang() === "so" ? "Hubi shatiga iyadoo lala xiriirayo hay'adda bixisay ka hor ansixinta." : "Verify the license directly with the issuing authority before approving."}</div>
        <label class="f">${lang() === "so" ? "Fariin dhakhtarka loo dirayo (ikhtiyaari)" : "Note to doctor (optional)"}<input class="in" id="dvnote" value="${esc(d.statusNote || "")}"></label>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="dvst" data-v="verified" data-id="${esc(d.id)}">${t("approve")}</button><button class="btn sm sec" data-act="dvst" data-v="review" data-id="${esc(d.id)}">${t("st_review")}</button><button class="btn sm danger" data-act="dvst" data-v="rejected" data-id="${esc(d.id)}">${t("reject")}</button>${d.status === "verified" ? `<button class="btn sm danger" data-act="dvst" data-v="suspended" data-id="${esc(d.id)}">${t("suspend")}</button>` : ""}</div></div>` : `<button class="btn sm sec" style="margin-top:10px" data-act="dvopen" data-id="${esc(d.id)}">${t("review_docs")}</button>`}</div>`).join("") : empty("shield", lang() === "so" ? "Codsi sugaya ma jiro." : "No pending applications.")}`;
  }
  if (tab === "appts") { const ap = await api.adminAppts(); return `<h1>${t("appointments")}</h1>${ap.length ? `<div class="card tbl"><table class="t"><tr><th>${lang() === "so" ? "Waqtiga" : "Time"}</th><th>${t("doctors")}</th><th>${lang() === "so" ? "Nooca" : "Type"}</th><th>${lang() === "so" ? "Lacag" : "Amount"}</th><th></th><th></th></tr>${ap.map((a) => `<tr><td>${when(a.start)}</td><td>${esc(a.doctorName)}</td><td>${typeName(a.type)}</td><td>${money(a.price)} ${a.paid ? "✓" : ""}</td><td>${badge(a.status)}${a.refundReq && !a.refunded ? ` <span class="stt warn">refund</span>` : ""}</td><td>${a.refundReq && !a.refunded && can("finance") ? `<button class="btn sm sec" data-act="refund" data-id="${esc(a.id)}">${lang() === "so" ? "Lacag celi" : "Mark refunded"}</button>` : ""}</td></tr>`).join("")}</table></div>` : empty("cal", "—")}`; }
  if (tab === "money") {
    if (!can("finance")) return `<div class="errbox">${lang() === "so" ? "Oggolaansho ma lihid." : "Not permitted."}</div>`;
    const ap = await api.adminAppts(), st = await api.settings(), pd = ap.filter((a) => a.paid), done = pd.filter((a) => a.status === "completed");
    const gross = pd.reduce((s, a) => s + a.price, 0), refunds = ap.filter((a) => a.refunded).reduce((s, a) => s + a.price, 0), docShare = done.reduce((s, a) => s + a.price * (100 - (a.commission ?? st.commission)) / 100, 0), comm = done.reduce((s, a) => s + a.price * (a.commission ?? st.commission) / 100, 0);
    const pos = await api.adminPayouts(), paidOut = pos.filter((p) => p.status === "paid").reduce((s, p) => s + Number(p.amount), 0);
    return `<h1>${t("payments")}</h1><div class="stats"><div class="stat"><small>${lang() === "so" ? "Wadarta lacag-bixinnada" : "Total transactions"}</small><b>${pd.length}</b></div><div class="stat"><small>${lang() === "so" ? "Mugga guud" : "Gross volume"}</small><b>${money(gross)}</b></div><div class="stat"><small>${lang() === "so" ? "Qaybta dhakhaatiirta" : "Doctor share"}</small><b>${money(docShare)}</b></div><div class="stat"><small>${t("commission")}</small><b>${money(comm)}</b></div><div class="stat"><small>${lang() === "so" ? "Lacag celin" : "Refunds"}</small><b>${money(refunds)}</b></div><div class="stat"><small>${lang() === "so" ? "La bixiyay dhakhaatiirta" : "Paid out"}</small><b>${money(paidOut)}</b></div><div class="stat"><small>${lang() === "so" ? "Lacag sugaysa" : "Pending payments"}</small><b>${ap.filter((a) => a.status === "awaiting_payment").length}</b></div><div class="stat"><small>${lang() === "so" ? "Dakhliga saafiga ah" : "Net platform revenue"}</small><b>${money(comm - 0)}</b></div></div>
      <p class="note" style="margin-top:14px">${lang() === "so" ? `Khidmadda hadda: ASTURE ${st.commission}% · dhakhtarka ${100 - st.commission}%. Dakhliga dhakhtarka waxaa la xisaabiyaa oo keliya ballamaha dhammaaday ee lacagtooda server-ka lagu xaqiijiyay.` : `Current commission: ASTURE ${st.commission}% · doctor ${100 - st.commission}%. Doctor earnings count only completed consultations with server-verified payments.`}</p>`;
  }
  if (tab === "payouts") { const pos = await api.adminPayouts(), ds = await api.adminDoctors(); return `<h1>${t("payouts")}</h1>${pos.length ? `<div class="card tbl"><table class="t"><tr><th>${t("doctors")}</th><th>${lang() === "so" ? "Lacag" : "Amount"}</th><th>${lang() === "so" ? "Habka" : "Method"}</th><th></th><th></th></tr>${pos.map((p) => `<tr><td>${esc((ds.find((d) => d.id === p.doctorId) || {}).name || p.doctorId)}</td><td>${money(p.amount)}</td><td>${esc(p.method)} · ${esc(p.number)}</td><td>${badge(p.status)}</td><td>${p.status === "requested" && can("finance") ? `<button class="btn sm" data-act="poset" data-v="paid" data-id="${esc(p.id)}">${lang() === "so" ? "La bixiyay" : "Mark paid"}</button> <button class="btn sm danger" data-act="poset" data-v="rejected" data-id="${esc(p.id)}">${t("reject")}</button>` : ""}</td></tr>`).join("")}</table></div>` : empty("money", "—")}`; }
  if (tab === "questions") { const qs = await api.adminQuestions(); return `<h1>${t("nav_questions")}</h1>${qs.length ? qs.map((q) => `<div class="card" style="margin-top:10px"><div class="row"><b>${esc(q.alias)} · ${esc(specName(q.spec))}</b>${badge(q.status)}</div><p style="white-space:pre-wrap">${esc(q.text)}</p><small style="color:var(--mut)">${q.publicOk ? (lang() === "so" ? "✓ Wuxuu oggol yahay in jawaabta la daabaco" : "✓ Consented to publication") : (lang() === "so" ? "✗ Lama daabici karo" : "✗ Not for publication")}</small>
    <textarea class="in" id="qa_${esc(q.id)}" style="margin-top:8px" placeholder="${lang() === "so" ? "Jawaab khabiir" : "Expert answer"}">${esc(q.answer || "")}</textarea><div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm" data-act="qans" data-id="${esc(q.id)}" data-pub="0">${lang() === "so" ? "Jawaab (gaar)" : "Answer (private)"}</button>${q.publicOk ? `<button class="btn sm sec" data-act="qans" data-id="${esc(q.id)}" data-pub="1">${lang() === "so" ? "Jawaab & daabac" : "Answer & publish"}</button>` : ""}</div></div>`).join("") : empty("q", "—")}`; }
  if (tab === "articles") { if (!can("content")) return `<div class="errbox">${lang() === "so" ? "Oggolaansho ma lihid." : "Not permitted."}</div>`; const as = await api.adminArticles(); const e = S.art || {}; return `<h1>${t("nav_learn")}</h1>
    <form id="fart" class="card" style="display:flex;flex-direction:column;gap:10px"><h3 style="margin:0">${e.id ? (lang() === "so" ? "Wax ka beddel" : "Edit") : (lang() === "so" ? "Maqaal cusub" : "New article")}</h3>
      <div class="grid g2"><label class="f">Title (SO)<input class="in" name="tso" required value="${esc((e.title || {}).so || "")}"></label><label class="f">Title (EN)<input class="in" name="ten" value="${esc((e.title || {}).en || "")}"></label></div>
      <label class="f">${t("search_spec")}<select class="in" name="cat">${SPECS.map((s) => `<option value="${s.id}" ${e.cat === s.id ? "selected" : ""}>${esc(tx(s.name))}</option>`).join("")}</select></label>
      <div class="grid g2"><label class="f">Content (SO)<textarea class="in" name="bso" required style="min-height:180px">${esc((e.body || {}).so || "")}</textarea></label><label class="f">Content (EN)<textarea class="in" name="ben" style="min-height:180px">${esc((e.body || {}).en || "")}</textarea></label></div>
      <div class="grid g3"><label class="f">${lang() === "so" ? "Qoraaga" : "Author"}<input class="in" name="author" required value="${esc(e.author || "")}"></label><label class="f">${lang() === "so" ? "Shahaadada qoraaga" : "Author credentials"}<input class="in" name="creds" value="${esc(e.creds || "")}"></label><label class="f">${lang() === "so" ? "Dhakhtarka dib u eegay" : "Medical reviewer"}<input class="in" name="reviewer" value="${esc(e.reviewer || "")}"></label></div>
      <label class="chk"><input type="checkbox" name="published" ${e.published ? "checked" : ""}><span>${lang() === "so" ? "Daabac (kaliya haddii dhakhtar dib u eegay)" : "Publish (only if medically reviewed)"}</span></label>
      <div style="display:flex;gap:8px"><button class="btn" type="submit">${t("save")}</button>${e.id ? `<button type="button" class="btn sec" data-act="artnew">${lang() === "so" ? "Mid cusub" : "New"}</button>` : ""}</div></form>
    <h3 style="margin-top:22px">${lang() === "so" ? "Qoraallo diyaar ah (draft · u baahan dib-u-eegis dhakhtar)" : "Ready drafts (need medical review)"}</h3>${ARTICLE_DRAFTS.map((d, i) => `<div class="card row" style="margin-top:8px"><div><b>${esc(tx(d.title))}</b><div class="meta">${esc(specName(d.cat))}</div></div><button class="btn sm sec" data-act="artdraft" data-i="${i}">${lang() === "so" ? "Ku shub editor-ka" : "Load into editor"}</button></div>`).join("")}
    <h3 style="margin-top:22px">${lang() === "so" ? "Maqaallada" : "Articles"}</h3>${as.map((a) => `<div class="card row" style="margin-top:10px"><div><b>${esc(tx(a.title))}</b><div class="meta">${esc(specName(a.cat))} · ${esc(a.reviewer || "—")}</div></div><div style="display:flex;gap:8px;align-items:center">${a.published ? badge("verified") : badge("pending")}<button class="btn sm sec" data-act="artedit" data-id="${esc(a.id)}">${lang() === "so" ? "Beddel" : "Edit"}</button></div></div>`).join("")}`; }
  if (tab === "support") { const ts = await api.adminTickets(); return `<h1>${lang() === "so" ? "Taageero" : "Support tickets"}</h1><p class="note">${lang() === "so" ? "Shaqaalaha taageeradu ma arkaan xogta caafimaadka bukaannada." : "Support staff have no access to medical records."}</p>${ts.length ? ts.map((x) => `<div class="card" style="margin-top:10px"><div class="row"><b>${esc(x.name)} · ${esc(x.email)}</b><small>${dayLbl(x.at)}</small></div><p style="white-space:pre-wrap;margin:6px 0 0">${esc(x.msg)}</p></div>`).join("") : empty("chat", "—")}`; }
  if (tab === "users") { const us = await api.adminUsers(); return `<h1>${lang() === "so" ? "Isticmaalayaasha" : "Users & roles"}</h1><div class="card tbl"><table class="t"><tr><th>${t("full_name")}</th><th>${t("email")}</th><th>Role</th><th>Admin</th></tr>${us.map((u) => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td>${esc(u.role)}</td><td>${esc(u.adminRole || "")}</td></tr>`).join("")}</table></div><p class="note" style="margin-top:12px">${lang() === "so" ? "Doorarka admin-ka (super, admin, verifier, finance, support, content) waxaa lagu daraa Firebase console-ka (admins/{uid}). Furaha sirta ah lama qoro meelna." : "Admin roles (super, admin, verifier, finance, support, content) are assigned in the Firebase console (admins/{uid}). No passwords are hardcoded."}</p>`; }
  if (tab === "privacy") { const ps = await api.adminPrivacy(); return `<h1>${lang() === "so" ? "Codsiyada qarsoodiga" : "Privacy requests"}</h1>${ps.length ? `<div class="card tbl"><table class="t"><tr><th>UID</th><th>${lang() === "so" ? "Nooca" : "Type"}</th><th>${lang() === "so" ? "Taariikh" : "Date"}</th><th></th></tr>${ps.map((p) => `<tr><td><small>${esc(p.uid)}</small></td><td>${esc(p.kind)}</td><td>${dayLbl(p.at)}</td><td>${badge(p.status === "open" ? "pending" : "completed")}</td></tr>`).join("")}</table></div>` : empty("lock", "—")}`; }
  if (tab === "logs") { const ls = await api.audit(); return `<h1>${lang() === "so" ? "Diiwaanka amniga" : "Security logs"}</h1>${ls.length ? `<div class="card tbl"><table class="t"><tr><th>${lang() === "so" ? "Waqtiga" : "Time"}</th><th>${lang() === "so" ? "Ficil" : "Action"}</th><th>Target</th></tr>${ls.map((l) => `<tr><td>${when(l.at)}</td><td>${esc(l.action)}</td><td><small>${esc(l.target)}</small></td></tr>`).join("")}</table></div>` : empty("doc", "—")}`; }
  if (tab === "settings") { if (role !== "super" && role !== "admin") return `<div class="errbox">${lang() === "so" ? "Super Admin oo keliya." : "Super Admin only."}</div>`; const st = await api.settings(); return `<h1>${t("settings")}</h1><form id="fset" class="card" style="display:flex;flex-direction:column;gap:12px;max-width:620px">
    <label class="f">${lang() === "so" ? "Server-ka fiidiyowga (Jitsi)" : "Video server (Jitsi)"}<input class="in" name="video" value="${esc(st.video || "meet.jit.si")}" placeholder="meet.jit.si"><small style="color:var(--mut);font-weight:500">${lang() === "so" ? "Tusaale: meet.jit.si ama server Jitsi gaar ah" : "e.g. meet.jit.si or your own Jitsi server"}</small></label>
    <label class="f">${t("commission")} (%)<input class="in" name="commission" type="number" min="0" max="60" value="${esc(st.commission)}" required></label>
    <div><span class="f">${lang() === "so" ? "Qiimaha caadiga ah (USD)" : "Default prices (USD)"}</span><div class="grid g5" style="margin-top:6px">${TYPES.map((k) => `<label class="f">${typeName(k)}<input class="in" name="p_${k}" type="number" min="0" step="0.5" value="${esc((st.prices || PRICES)[k])}"></label>`).join("")}</div></div>
    <div class="note">${lang() === "so" ? "Xiriirka adeegyada dibadda:" : "External integrations:"}<br>• ${lang() === "so" ? "Lacag-bixin" : "Payments"}: ${PAY_SERVER ? esc(PAY_SERVER) + " (" + (lang() === "so" ? "hubi in sirta la geliyay" : "check secrets are set") + ")" : "✗ setup required"}<br>• Database: ${DEMO ? "✗ DEMO (setup required)" : "✓ Firebase"}<br>• Video/Audio: ✓ Jitsi Meet<br>• Email: ${DEMO ? "✗" : "✓ Firebase Auth"}</div>
    <button class="btn" type="submit">${t("save")}</button></form>`; }
  return "";
}

// ---------- bogag fudud ----------
function vSpec(id) { const s = SPEC(id); if (!s) return vSpecs(); return `<div class="wrap page"><div class="crumb"><a href="#/specialties">${t("nav_specialties")}</a> › ${esc(tx(s.name))}</div>
  <div class="card" style="display:flex;gap:16px;align-items:center;--c:${s.c}"><span class="ic" style="width:64px;height:64px">${I(s.ic, 32)}</span><div><h1>${esc(tx(s.name))}</h1><p class="lead" style="margin:0">${esc(tx(s.desc))}</p></div></div>
  <div class="grid g3" style="margin-top:16px">${tx(s.items).map((x) => `<div class="card" style="display:flex;gap:10px;align-items:center">${I("check", 18)}<b style="color:var(--navy)">${esc(x)}</b></div>`).join("")}</div>
  <p class="note" style="margin-top:16px">${lang() === "so" ? "Khubaradu waxay adeeg ka bixiyaan oo keliya takhasuska shatigoodu u oggol yahay." : "Professionals only provide services within their licensed scope of practice."}</p>
  <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><a class="btn" href="#/doctors?spec=${s.id}">${I("search", 18)} ${t("nav_find")}</a><a class="btn sec" href="#/questions">${t("nav_questions")}</a></div></div>`; }
const vSpecs = () => `<div class="wrap page"><h1>${t("specs_title")}</h1><p class="lead">${t("specs_sub")}</p><div class="grid g4" style="margin-top:16px">${SPECS.map((s) => `<a class="card spec" href="#/s/${s.id}" style="--c:${s.c}"><span class="ic">${I(s.ic)}</span><b>${esc(tx(s.name))}</b><small>${esc(tx(s.desc))}</small></a>`).join("")}</div></div>`;
const vHow = () => `<div class="wrap page"><h1>${t("how_title")}</h1><div style="margin-top:20px">${howGrid()}</div><div style="margin-top:24px">${privacyBand()}</div></div>`;
const vPricing = async () => { const st = await api.settings(); return `<div class="wrap page"><h1>${t("pricing_title")}</h1><p class="lead">${t("pricing_sub")}</p><div style="margin-top:16px">${priceGrid(st.prices || PRICES)}</div><p class="note" style="margin-top:16px">${lang() === "so" ? "Dhakhtar kasta wuxuu dejin karaa qiimihiisa. Qiimaha saxda ah waxaa lagu muujiyaa bogga dhakhtarka ka hor intaadan bixin." : "Each doctor may set their own fee. The exact price is shown on the doctor's page before you pay."}</p></div>`; };
const vFaq = () => `<div class="wrap page" style="max-width:820px"><h1>${t("faq_title")}</h1><div style="margin-top:16px">${faqList()}</div></div>`;
const vAbout = () => `<div class="wrap page prose"><h1>${t("nav_about")}</h1><p class="lead">${lang() === "so" ? "ASTURE waa suuq la-tashi caafimaad oo online ah oo isku xira bulshada Soomaaliga ku hadasha iyo khubaro caafimaad oo xaqiijisan, si qarsoodi ah, xirfad leh oo la heli karo." : "ASTURE is an online healthcare consultation marketplace connecting Somali-speaking communities with verified healthcare professionals: confidential, professional and accessible."}</p>
  <h2>${lang() === "so" ? "Hadafkayaga" : "Our mission"}</h2><p>${lang() === "so" ? "In qof kasta oo Soomaali ah, meel kasta oo uu joogo, uu helo daryeel caafimaad oo xirfad leh isagoo aan ka xishoon. Waxaan ku bilownay caafimaadka galmada iyo taranka, waxaana ku ballaarin doonnaa takhasusyo kale." : "Every Somali-speaking person, wherever they live, should access professional care without embarrassment. We start with sexual and reproductive health and will expand into other specialties."}</p>
  <h2>${lang() === "so" ? "Waxa aanan ahayn" : "What we are not"}</h2><p>${lang() === "so" ? "ASTURE ma aha isbitaal, mana bixiso gurmad degdeg ah." : "ASTURE is not a hospital and does not provide emergency care."}</p>${privacyBand()}</div>`;
const vContact = () => `<div class="wrap page" style="max-width:640px"><h1>${t("contact_title")}</h1><p class="lead">${t("contact_sub")}</p><form id="fcontact" class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:14px">
  <label class="f">${t("full_name")}<input class="in" name="name" required value="${esc(ME ? ME.display || ME.name : "")}"></label><label class="f">${t("email")}<input class="in" name="email" type="email" required value="${esc(ME ? ME.email : "")}"></label>
  <label class="f">${lang() === "so" ? "Fariintaada" : "Message"}<textarea class="in" name="msg" required minlength="10" maxlength="2000"></textarea></label><p style="font-size:12.5px;color:var(--mut);margin:0">${lang() === "so" ? "Halkan ha ku qorin faahfaahin caafimaad. Su'aalaha caafimaadka, ballanso dhakhtar." : "Please don't include medical details here. For medical questions, book a doctor."}</p>
  <button class="btn" type="submit">${t("send")}</button></form></div>`;
async function vLearn() { return `<div class="wrap page"><h1>${t("learn_title")}</h1><p class="lead">${t("learn_sub")}</p><div style="margin-top:16px">${await articleGrid()}</div></div>`; }
async function vArticle(id) { const a = (await api.articles()).find((x) => x.id === id); if (!a) return `<div class="wrap page">${empty("book", t("no_results"))}</div>`; return `<div class="wrap page prose"><div class="crumb"><a href="#/learn">${t("nav_learn")}</a></div><h1>${esc(tx(a.title))}</h1><p style="color:var(--mut)">${esc(a.author)}${a.creds ? `, ${esc(a.creds)}` : ""} · ${lang() === "so" ? "Dib-u-eegis" : "Reviewed by"}: ${esc(a.reviewer || "")} · ${dayLbl(a.at)}</p><div style="white-space:pre-wrap">${esc(tx(a.body))}</div><p class="warn" style="margin-top:20px">${lang() === "so" ? "Maqaalkani waa waxbarasho guud, ma beddelo la-tashi dhakhtar." : "This article is general education and does not replace a doctor's consultation."}</p></div>`; }
async function vQuestions() { const qs = await api.publicQuestions(); return `<div class="wrap page" style="max-width:860px"><h1>${t("q_title")}</h1><p class="lead">${t("q_sub")}</p><p class="warn">${t("q_note")}</p>
  <form id="fask" class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:14px"><div class="grid g2"><label class="f">${lang() === "so" ? "Magac qarsoodi ah" : "Anonymous name"}<input class="in" name="alias" maxlength="30" placeholder="${lang() === "so" ? "Tusaale: Qof Muqdisho" : "e.g. Anonymous"}"></label><label class="f">${t("search_spec")}<select class="in" name="spec">${SPECS.map((s) => `<option value="${s.id}">${esc(tx(s.name))}</option>`).join("")}</select></label></div>
  <label class="f">${lang() === "so" ? "Su'aashaada" : "Your question"}<textarea class="in" name="text" required minlength="15" maxlength="1500"></textarea></label><small style="color:var(--mut)">${lang() === "so" ? "Ha qorin magacaaga, taleefankaaga ama meesha aad joogto." : "Don't include your name, phone or location."}</small>
  <label class="chk"><input type="checkbox" name="publicOk"><span>${lang() === "so" ? "Waan oggolahay in su'aashayda iyo jawaabta si qarsoodi ah loo daabaco si dadka kale wax uga bartaan." : "I agree my question and the answer may be published anonymously for education."}</span></label>
  <button class="btn" type="submit">${t("send")}</button></form>
  <h2 style="margin-top:30px;color:var(--navy)">${lang() === "so" ? "Jawaabaha la daabacay" : "Published answers"}</h2>${qs.length ? qs.map((q) => `<details class="fq"><summary>${esc(q.text.slice(0, 120))}${q.text.length > 120 ? "…" : ""}</summary><p><b>${esc(specName(q.spec))}</b> · ${esc(q.alias)}</p><p style="white-space:pre-wrap;color:var(--ink)">${esc(q.answer)}</p></details>`).join("") : empty("q", lang() === "so" ? "Weli ma jiraan." : "None yet.")}</div>`; }
function vLegal(k) {
  const so = lang() === "so";
  const C = {
    privacy: [t("privacy"), so ? [["Xogta aan uruurinno", "Magaca, emailka, taariikhda dhalashada, waddanka, ballamaha, fariimaha iyo xaaladda lacag-bixinta. Dhakhaatiirta: shahaadooyinka iyo shatiga (qarsoodi)."], ["Cidda arki karta", "Xogta caafimaadka waxaa arka adiga iyo dhakhtarka ku daaweeya oo keliya. Shaqaalaha taageeradu ma arkaan xogta caafimaadka. Dhakhtarku wuxuu arkaa magaca aad doorato."], ["La-tashiga", "Wicitaanada iyo fariimaha si toos ah looma duubo. Qolalku waa gaar, waxaana geli kara labada qof ee ballanta leh."], ["Ogeysiisyada", "Fariimaha taleefanka iyo emailka kuma qorna dhibaatadaada caafimaad."], ["Xuquuqdaada", "Waxaad codsan kartaa nuqul xogtaada ah ama in la tirtiro: Akoonkayga → Qarsoodiga."], ["Xog lama iibiyo", "ASTURE ma iibiso xogtaada, xogta caafimaadkana kama isticmaasho xayeysiis."]] : [["Data we collect", "Name, email, date of birth, country, bookings, messages and payment status. Doctors: credentials and license (private)."], ["Who can see it", "Health information is visible only to you and your treating doctor. Support staff cannot access medical records. Your doctor sees your chosen display name."], ["Consultations", "Calls and messages are not recorded by default. Rooms are private to the two participants."], ["Notifications", "Notification previews never mention your condition."], ["Your rights", "Request a copy or deletion of your data: My account → Privacy."], ["No selling", "We never sell your data or use medical data for marketing."]]],
    terms: [t("terms"), so ? [["Adeegga", "ASTURE waa suuq isku xira bukaannada iyo khubaro caafimaad oo xaqiijisan. ASTURE ma aha isbitaal."], ["Da'da", "Waa inaad 18 jir ama ka weyn tahay."], ["Lacag-bixinta", "Ballantu waxay xaqiijisantaa marka lacagta server-ka lagu xaqiijiyo. Joojinta 12 saacadood ka hor waxay xaq u leedahay lacag celin."], ["Dhakhaatiirta", "Dhakhtar kasta wuxuu adeeg ka bixiyaa takhasuska shatigiisa. Dhakhaatiirtu waxay helaan 70% lacagta la-tashiyada dhammaaday."], ["Degdeg", "Ha u isticmaalin xaalad degdeg ah."]] : [["Service", "ASTURE is a marketplace connecting patients with verified professionals. ASTURE is not a hospital."], ["Age", "You must be 18 or older."], ["Payments", "Bookings are confirmed only after server-side payment verification. Cancellations 12h+ before are refundable."], ["Doctors", "Doctors practise within their licensed scope and receive 70% of completed consultation fees."], ["Emergencies", "Do not use ASTURE in an emergency."]]],
    disclaimer: [t("disclaimer"), [[so ? "Digniin" : "Disclaimer", t("emergency")], [so ? "Macluumaad guud" : "General information", so ? "Maqaallada, jawaabaha guud iyo ASTURE AI waa waxbarasho guud, mana beddelaan baaritaan dhakhtar." : "Articles, general answers and ASTURE AI are general education and do not replace medical assessment."]]],
  }[k];
  return `<div class="wrap page prose"><h1>${esc(C[0])}</h1>${C[1].map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join("")}<p style="color:var(--mut);font-size:13px">${so ? "La cusbooneysiiyay" : "Updated"}: 2026-12-11 · ${so ? "Su'aalo" : "Questions"}: <a href="#/contact">${t("nav_contact")}</a></p></div>`;
}

// ---------- ROUTER ----------
async function render() {
  const raw = location.hash.replace(/^#\/?/, ""), [path, qs] = raw.split("?"), q = new URLSearchParams(qs || ""), seg = path.split("/");
  if (unMsgs && seg[0] !== "appt") { unMsgs(); unMsgs = null; }
  const app = $("app"); let html = "";
  try {
    switch (seg[0]) {
      case "": html = await vHome(); break;
      case "doctors": html = await vDoctors(q); break;
      case "doctor": html = await vDoctor(seg[1]); break;
      case "book": html = await vBook(seg[1]); break;
      case "pay": html = await vPay(seg[1]); break;
      case "appt": html = await vAppt(seg[1]); break;
      case "specialties": html = vSpecs(); break;
      case "s": html = vSpec(seg[1]); break;
      case "how": html = vHow(); break;
      case "pricing": html = await vPricing(); break;
      case "faq": html = vFaq(); break;
      case "about": html = vAbout(); break;
      case "contact": html = vContact(); break;
      case "learn": html = await vLearn(); break;
      case "article": html = await vArticle(seg[1]); break;
      case "questions": html = await vQuestions(); break;
      case "privacy": case "terms": case "disclaimer": html = vLegal(seg[0]); break;
      case "login": html = ME ? (go("/" + (q.get("next") || "account")), "") : vLogin(q); break;
      case "register": html = ME ? (go("/" + (q.get("next") || "account")), "") : vRegister(q, false); break;
      case "join": html = await vJoin(); break;
      case "account": html = await vAccount(q); break;
      default: html = `<div class="wrap page">${empty("search", "404")}</div>`;
    }
  } catch (e) { console.error(e); html = `<div class="wrap page"><div class="errbox">${errMsg(e)}</div></div>`; }
  if (!html && seg[0] !== "") return;
  app.innerHTML = header(path) + `<main id="main">${html}</main>` + footer() + bottomNav(path);
  document.title = "ASTURE | " + ({ "": "Private Online Healthcare Consultations", doctors: t("nav_find"), learn: t("nav_learn") }[seg[0]] ?? t("brand_slogan"));
  bindForms();
  if (seg[0] === "pay") holdTimer();
}
let rT = 0; const rerender = () => { cancelAnimationFrame(rT); rT = requestAnimationFrame(() => { const y = scrollY; render().then(() => scrollTo(0, y)); }); };
let hT = null; function holdTimer() { clearInterval(hT); hT = setInterval(async () => { const el = $("holdc"); if (!el) return clearInterval(hT); const id = location.hash.split("/")[2]; const a = await api.getAppt(id); if (!a) return; if (a.paid) { clearInterval(hT); return render(); } const l = Math.max(0, a.expiresAt - Date.now()); el.textContent = `${Math.floor(l / 6e4)}:${String(Math.floor(l / 1e3) % 60).padStart(2, "0")}`; if (l <= 0) { clearInterval(hT); render(); } }, 1000); }

// ---------- foomamka ----------
const fd = (f) => Object.fromEntries(new FormData(f));
const busy = (b, on) => { if (!b) return; if (on) { b.dataset.t = b.innerHTML; b.disabled = true; b.innerHTML = `<span class="sp"></span> ${t("saving")}`; } else { b.disabled = false; if (b.dataset.t) b.innerHTML = b.dataset.t; } };
function bindForms() {
  const on = (id, fn) => { const f = $(id); if (f) f.onsubmit = async (e) => { e.preventDefault(); const b = f.querySelector('[type=submit]'); if (b && b.disabled) return; busy(b, true); try { await fn(f, fd(f)); } catch (er) { console.error(er); toast(errMsg(er)); } finally { if (document.body.contains(b)) busy(b, false); } }; };
  on("sform", async (f, v) => { const p = new URLSearchParams(location.hash.split("?")[1] || ""); ["spec", "gender", "type", "lng"].forEach((k) => v[k] ? p.set(k, v[k]) : p.delete(k)); go("/doctors?" + p); });
  document.querySelectorAll("[data-fsel]").forEach((s) => (s.onchange = () => { const p = new URLSearchParams(location.hash.split("?")[1] || ""); s.value ? p.set(s.dataset.fsel, s.value) : p.delete(s.dataset.fsel); go("/doctors?" + p); }));
  on("flogin", async (f, v) => { try { await api.login(v.email, v.password); go("/" + f.dataset.next); } catch (e) { $("lerr").innerHTML = `<div class="errbox">${errMsg(e)}</div>`; } });
  on("freg", async (f, v) => {
    const er = [];
    if (String(v.name || "").trim().length < 3) er.push(t("full_name"));
    if (!/^\S+@\S+\.\S+$/.test(v.email || "")) er.push(t("email"));
    if (String(v.password || "").length < 8) er.push(lang() === "so" ? "Furaha sirta ah (8+)" : "Password (8+)");
    if (!v.dob) er.push(t("dob")); else if (age(v.dob) < 18) { $("rerr").innerHTML = `<div class="errbox">${t("under18")}</div>`; return; }
    if (!v.country) er.push(t("country")); if (!v.terms || !v.privacy) er.push(lang() === "so" ? "Oggolaanshaha" : "Consents");
    if (er.length) { $("rerr").innerHTML = `<div class="errbox">${t("required")}: ${er.map(esc).join(", ")}</div>`; return; }
    try { await api.register(v); setLang(v.lang); toast(DEMO ? "✓" : t("verify_email")); go("/" + f.dataset.next); } catch (e) { $("rerr").innerHTML = `<div class="errbox">${errMsg(e)}</div>`; }
  });
  ["jphoto", "jlic", "jcert"].forEach((id) => { const i = $(id); if (!i) return; i.onchange = async () => { const fs = [...i.files]; for (const x of fs) { try { if (id === "jphoto") { S.join.photo = await shrink(x, 400, .85); } else if (/pdf$/i.test(x.type)) { S.join.files.push({ kind: i.dataset.kind, name: x.name, d: await readPdf(x) }); } else { S.join.files.push({ kind: i.dataset.kind, name: x.name, d: await shrink(x, 1400, .8) }); } } catch (e) { toast(/too-big/.test(e.message) ? (lang() === "so" ? "PDF-ku waa ka weyn yahay 650KB." : "PDF larger than 650KB.") : t("error_generic")); } } S.joinKeep = grabJoin(); render().then(() => restoreJoin()); }; });
  on("fjoin", async (f, v) => {
    const specs = [...f.querySelectorAll("[name=specs]:checked")].map((x) => x.value), langs = [...f.querySelectorAll("[name=langs]:checked")].map((x) => x.value);
    const miss = ["name", "phone", "country", "gender", "degree", "university", "gradYear", "license", "authority", "years", "bio"].filter((k) => !String(v[k] || "").trim());
    if (!specs.length) miss.push(t("search_spec")); if (!langs.length) miss.push(t("languages")); if (!v.truth || !v.conf) miss.push(lang() === "so" ? "Ballan-qaadka" : "Declarations");
    const my = await api.myDoctor().catch(() => null); if (!my && !S.join.files.some((x) => x.kind === "license")) miss.push(lang() === "so" ? "Dukumentiga shatiga" : "License document");
    if (String(v.bio || "").trim().length < 40) miss.push(lang() === "so" ? "Taariikh nololeed (40+ xaraf)" : "Biography (40+ chars)");
    if (miss.length) { $("jerr").innerHTML = `<div class="errbox">${t("required")}: ${miss.map(esc).join(", ")}</div>`; return; }
    await api.applyDoctor({ name: v.name.trim(), gender: v.gender, country: v.country, specs, langs, degree: v.degree.trim(), university: v.university.trim(), gradYear: Number(v.gradYear), years: Number(v.years), bio: { so: v.bio.trim(), en: v.bio.trim() }, photo: S.join.photo || "", types: (my && my.types) || ["text", "audio", "video"], prices: (my && my.prices) || { ...PRICES }, hours: (my && my.hours) || { tz: UTZ, days: [0, 1, 2, 3, 4, 6], start: "09:00", end: "17:00", slot: 30 } },
      { phone: v.phone.trim(), license: v.license.trim(), authority: v.authority.trim() }, S.join.files);
    S.join = null; S.joinEdit = false; toast(lang() === "so" ? "✓ Codsiga waa la gudbiyay" : "✓ Application submitted"); render();
  });
  on("fmsg", async (f, v) => { const m = String(v.m || "").trim(); if (!m) return; await api.sendMsg(f.dataset.id, m); f.reset(); const ap = await api.getAppt(f.dataset.id); if (ap) api.notify(otherParty(ap), "message", ap.id, `msg_${ap.id}_${Math.floor(Date.now() / 36e5)}_${ME.uid.slice(0, 8)}`); });
  on("fme", async (f, v) => { await api.updateMe(v); setLang(v.lang); toast("✓"); render(); });
  on("fhours", async (f, v) => { const days = [...f.querySelectorAll("[name=days]:checked")].map((x) => Number(x.value)); if (!days.length || v.start >= v.end) return toast(lang() === "so" ? "Hubi maalmaha iyo saacadaha." : "Check days and hours."); await api.updateDoctor({ hours: { tz: v.tz, days, start: v.start, end: v.end, slot: Number(v.slot) } }); toast("✓"); });
  on("fdprof", async (f, v) => { const types = [...f.querySelectorAll("[name=types]:checked")].map((x) => x.value); if (!types.length) return toast(t("required")); const prices = {}; TYPES.forEach((k) => (prices[k] = Math.max(0, Number(v["price_" + k]) || 0))); await api.updateDoctor({ types, prices, bio: { so: String(v.bio || "").trim(), en: String(v.bio || "").trim() } }); toast("✓"); });
  on("fpayout", async (f, v) => { const a = Number(v.amount); if (!(a >= 1)) return; await api.requestPayout(a, v.method, v.number); toast("✓"); render(); });
  on("fset", async (f, v) => { const prices = {}; TYPES.forEach((k) => (prices[k] = Math.max(0, Number(v["p_" + k]) || 0))); await api.saveSettings({ commission: Math.min(60, Math.max(0, Number(v.commission) || 0)), prices, video: String(v.video || "meet.jit.si").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "") || "meet.jit.si" }); toast("✓"); });
  on("fart", async (f, v) => { await api.saveArticle({ ...(S.art && S.art.id ? { id: S.art.id, at: S.art.at } : {}), title: { so: v.tso, en: v.ten || v.tso }, body: { so: v.bso, en: v.ben || v.bso }, cat: v.cat, author: v.author, creds: v.creds, reviewer: v.reviewer, published: !!v.published && !!String(v.reviewer || "").trim() }); if (v.published && !String(v.reviewer || "").trim()) toast(lang() === "so" ? "Lama daabicin: dhakhtar dib-u-eegay waa qasab." : "Not published: a medical reviewer is required."); S.art = null; render(); });
  on("fcontact", async (f, v) => { await api.contact({ name: v.name, email: v.email, msg: v.msg }); f.reset(); toast(lang() === "so" ? "✓ Waa la diray. Waan kaaga jawaabi doonnaa." : "✓ Sent. We'll get back to you."); });
  on("fask", async (f, v) => { await api.ask({ alias: v.alias, spec: v.spec, text: v.text, publicOk: !!v.publicOk }); f.reset(); toast(lang() === "so" ? "✓ Su'aashaada waa la helay. Khabiir ayaa ka jawaabi doona." : "✓ Received. An expert will answer."); });
}
function grabJoin() { const f = $("fjoin"); if (!f) return null; return { v: fd(f), c: [...f.querySelectorAll("input[type=checkbox]")].filter((x) => x.checked).map((x) => x.name + "=" + x.value) }; }
function restoreJoin() { const f = $("fjoin"), k = S.joinKeep; if (!f || !k) return; Object.entries(k.v || {}).forEach(([n, val]) => { const el = f.querySelector(`[name="${n}"]:not([type=checkbox])`); if (el) el.value = val; }); f.querySelectorAll("input[type=checkbox]").forEach((x) => { x.checked = (k.c || []).includes(x.name + "=" + x.value); }); }

// ---------- falalka (clicks) ----------
document.addEventListener("click", async (e) => {
  const a = e.target.closest("[data-act]"); if (!a) return; const act = a.dataset.act;
  if (a.tagName === "A" && a.getAttribute("href") === "#") e.preventDefault();
  try {
    if (act === "install") {
      if (instEvt) { instEvt.prompt(); const r = await instEvt.userChoice.catch(() => ({})); instEvt = null; if (r && r.outcome === "accepted") toast("✓"); render(); }
      else if (isIOS()) { const so = lang() === "so"; const d = document.createElement("div"); d.className = "drawer on"; d.innerHTML = `<div class="bk"></div><div class="pn" style="left:0;right:0;top:auto;bottom:0;width:auto;border-radius:22px 22px 0 0;padding:22px"><h3 style="margin:0 0 10px">📲 ${so ? "Ku rakib iPhone-ka" : "Install on iPhone"}</h3><p style="margin:0">1. ${so ? "Riix" : "Tap"} <b>Share</b> (□↑) ${so ? "xagga hoose ee Safari" : "at the bottom of Safari"}</p><p>2. ${so ? "Dooro" : "Choose"} <b>Add to Home Screen</b></p><p>3. ${so ? "Riix" : "Tap"} <b>Add</b></p><button class="btn w">OK</button></div>`; d.onclick = (ev) => { if (ev.target.classList.contains("bk") || ev.target.tagName === "BUTTON") d.remove(); }; document.body.appendChild(d); }
    }
    else if (act === "readall") { await api.markRead(NOTIFS.filter((n) => !n.read).map((n) => n.id)); render(); }
    else if (act === "nopen") { api.markRead([a.dataset.id]); }
    else if (act === "notifperm") { try { const r = await Notification.requestPermission(); toast(r === "granted" ? "✓" : "✗"); } catch (e) {} render(); }
    else if (act === "claimsuper") { busy(a, true); try { await api.claimSuper(); toast("✓ Super Admin"); go("/account?t=overview"); render(); } catch (er) { busy(a, false); toast(errMsg(er)); } }
    else if (act === "artdraft") { const d = ARTICLE_DRAFTS[Number(a.dataset.i)]; S.art = { ...d, published: false, author: "", reviewer: "" }; render(); scrollTo(0, 0); }
    else if (act === "menu") { S.menu = !S.menu; $("drawer").classList.toggle("on", S.menu); }
    else if (act === "lang") { setLang(lang() === "so" ? "en" : "so"); render(); }
    else if (act === "logout") { await api.logout(); S.menu = false; go("/"); toast(lang() === "so" ? "Waad ka baxday" : "Logged out"); }
    else if (act === "demologin") { await api.demoLogin(a.dataset.v); go("/account"); }
    else if (act === "forgot") { const em = (document.querySelector("#flogin [name=email]") || {}).value; if (!em) return toast(t("email") + " ?"); await api.resetPassword(em); toast(t("reset_sent")); }
    else if (act === "resend") { await api.resendVerify(); toast("✓"); }
    else if (act === "reloaduser") { await api.reloadUser(); render(); }
    else if (act === "btype") { S.bk.type = a.dataset.v; rerender(); }
    else if (act === "bday") { S.bk.day = a.dataset.v; S.bk.slot = null; rerender(); }
    else if (act === "bslot") { S.bk.slot = Number(a.dataset.v); S.bk.note = ($("bnote") || {}).value || S.bk.note; S.bk.cons = !!($("bcons") || {}).checked || S.bk.cons; rerender(); }
    else if (act === "bconfirm") {
      S.bk.note = ($("bnote") || {}).value || ""; S.bk.cons = !!($("bcons") || {}).checked;
      if (!S.bk.cons) return toast(lang() === "so" ? "Fadlan calaamadee oggolaanshaha la-tashiga online-ka." : "Please accept the telemedicine consent.");
      if (!ME) { toast(lang() === "so" ? "Fadlan gal ama samee akoon" : "Please log in or sign up"); return go("/login?next=" + encodeURIComponent("book/" + S.bk.doc)); }
      if (ME.role === "doctor" && ME.uid === S.bk.doc) return toast("✗");
      if (!ME.verified && !DEMO) { await api.reloadUser(); if (!api.user().verified) { toast(t("verify_email")); return; } }
      busy(a, true);
      try { const d = await api.getDoctor(S.bk.doc); const id = await api.hold({ doctorId: S.bk.doc, type: S.bk.type, start: S.bk.slot, dur: S.bk.type === "extended" ? 45 : 20, note: S.bk.note }); S.bk = {}; go("/pay/" + id); }
      catch (er) { busy(a, false); toast(errMsg(er)); S.bk.slot = null; rerender(); }
    }
    else if (act === "pm") { S.pphone = ($("pphone") || {}).value || S.pphone; S.pm = a.dataset.v; rerender(); }
    else if (act === "paygo") {
      const id = a.dataset.id, m = S.pm || "evc", ph = String(($("pphone") || {}).value || "").replace(/\D/g, ""); S.pphone = ph;
      if (m !== "card" && ph.length < 7) return toast(t("pay_phone") + " ?");
      busy(a, true); const box = $("paymsg");
      if (DEMO) { await api.demoMarkPaid(id); return render(); }
      const r = await api.pay(id, m, ph);
      if (r && r.url) { location.href = r.url; return; }
      if (r && r.setup) { busy(a, false); box.innerHTML = `<div class="warn" style="margin-top:12px">${t("pay_setup")}</div>`; return; }
      if (r && r.ok === false && r.msg) { busy(a, false); box.innerHTML = `<div class="errbox" style="margin-top:12px">${esc(r.msg)}</div>`; return; }
      box.innerHTML = `<div class="note" style="margin-top:12px"><span class="sp"></span> ${t("paying")}</div>`;
      for (let i = 0; i < 60; i++) { await new Promise((z) => setTimeout(z, 3000)); if (i % 2 && api.payStatus) { const st = await api.payStatus(id).catch(() => ({})); if (st && st.paid) return render(); if (st && st.ok === false && st.msg) { busy(a, false); box.innerHTML = `<div class="errbox" style="margin-top:12px">${esc(st.msg)}</div>`; return; } } const ap = await api.getAppt(id); if (ap && ap.paid) return render(); }
      busy(a, false); box.innerHTML = `<div class="warn" style="margin-top:12px">${lang() === "so" ? "Weli lama xaqiijin. Haddii lacag lagaa jaray, ballantu si toos ah ayay u xaqiijisanaysaa." : "Not confirmed yet. If you were charged, the booking will confirm automatically."}</div>`;
    }
    else if (act === "joincall") { S.inCall = a.dataset.id; render(); }
    else if (act === "csave") { busy(a, true); await api.setClinical(a.dataset.id, ($("cnotes") || {}).value || ""); const fu = ($("cfollow") || {}).value || ""; await api.setFollowup(a.dataset.id, fu); const ap = await api.getAppt(a.dataset.id); if (ap && fu.trim()) api.notify(ap.patientUid, "followup", ap.id, "fu_" + ap.id + "_" + fu.length); busy(a, false); toast("✓"); }
    else if (act === "apst") { await api.setApptStatus(a.dataset.id, a.dataset.v); const ap = await api.getAppt(a.dataset.id); if (ap && a.dataset.v === "completed") api.notify(ap.patientUid, "completed", ap.id, "cp_" + ap.id); toast("✓"); render(); }
    else if (act === "pcancel") { const ap = await api.getAppt(a.dataset.id); const refund = ap.paid && ap.start - Date.now() > 12 * 36e5; if (!confirm(lang() === "so" ? `Ma hubtaa inaad joojinayso? ${refund ? "Lacagta waa laguu celinayaa." : ap.paid ? "Lacag celin ma jirto (wax ka yar 12 saacadood)." : ""}` : `Cancel this booking? ${refund ? "You will be refunded." : ap.paid ? "No refund (under 12 hours)." : ""}`)) return; await api.setApptStatus(a.dataset.id, "cancelled", { refundReq: refund, cancelledBy: "patient" }); if (ap.status === "confirmed") api.notify(ap.doctorId, "cancelled", ap.id, "cx_" + ap.id); toast("✓"); render(); }
    else if (act === "dcancel") { if (!confirm(lang() === "so" ? "Ma diidaysaa ballantan? Bukaanka lacagta waa loo celinayaa." : "Decline this booking? The patient will be refunded.")) return; await api.setApptStatus(a.dataset.id, "cancelled", { refundReq: true, cancelledBy: "doctor" }); const ap = await api.getAppt(a.dataset.id); if (ap) api.notify(ap.patientUid, "declined", ap.id, "dc_" + ap.id); toast("✓"); render(); }
    else if (act === "presch") { const ap = await api.getAppt(a.dataset.id); S.bk = { doc: ap.doctorId, type: ap.type, resch: ap.id }; go("/book/" + ap.doctorId); }
    else if (act === "preq") { if (!confirm(a.dataset.v === "delete" ? (lang() === "so" ? "Ma hubtaa?" : "Are you sure?") : "OK?")) return; await api.privacyRequest(a.dataset.v); toast(lang() === "so" ? "✓ Codsigaaga waa la helay (30 maalmood gudahood)." : "✓ Request received (within 30 days)."); }
    else if (act === "joinedit") { e.preventDefault(); S.joinEdit = true; const my = await api.myDoctor().catch(() => null); S.join = { files: [], photo: (my && my.photo) || "" }; go("/join"); render(); }
    else if (act === "jdel") { S.join.files.splice(Number(a.dataset.i), 1); S.joinKeep = grabJoin(); render().then(restoreJoin); }
    else if (act === "dvopen") { S.dv = a.dataset.id; render(); }
    else if (act === "dvst") { const st = a.dataset.v; if ((st === "rejected" || st === "suspended") && !confirm("OK?")) return; await api.setDoctorStatus(a.dataset.id, st, ($("dvnote") || {}).value || ""); api.notify(a.dataset.id, "doctor_status", ""); S.dv = null; toast("✓"); render(); }
    else if (act === "docview") { e.preventDefault(); const docs = await api.doctorDocs(S.dv); const f = docs[Number(a.dataset.i)]; if (!f) return; const w = window.open("", "_blank"); if (!w) return toast("Pop-up?"); w.document.write(/^data:application\/pdf/.test(f.d) ? `<iframe src="${f.d}" style="border:0;width:100%;height:100vh"></iframe>` : `<img src="${f.d}" style="max-width:100%">`); }
    else if (act === "refund") { await api.setApptStatus(a.dataset.id, "refunded", { refunded: true }); toast("✓"); render(); }
    else if (act === "poset") { await api.setPayout(a.dataset.id, a.dataset.v); toast("✓"); render(); }
    else if (act === "qans") { const v = ($("qa_" + a.dataset.id) || {}).value || ""; if (v.trim().length < 5) return toast(t("required")); await api.answerQuestion(a.dataset.id, v.trim(), a.dataset.pub === "1"); toast("✓"); render(); }
    else if (act === "artedit") { S.art = (await api.adminArticles()).find((x) => x.id === a.dataset.id); render(); scrollTo(0, 0); }
    else if (act === "artnew") { S.art = null; render(); }
  } catch (er) { console.error(er); toast(errMsg(er)); }
});

// ---------- bilowga ----------
(async () => {
  setLang(lang());
  api = await makeApi();
  // Dib-u-ballansasho: badhanka xaqiijinta wuxuu beddelaa waqtiga ballanta jirta
  document.addEventListener("click", async (e) => {
    const a = e.target.closest('[data-act="bconfirm"]'); if (!a || !S.bk.resch) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (!S.bk.slot) return; busy(a, true);
    try { await api.reschedule(S.bk.resch, S.bk.slot); const id = S.bk.resch; S.bk = {}; const ap = await api.getAppt(id); if (ap) api.notify(ap.doctorId, "rescheduled", ap.id); toast(lang() === "so" ? "✓ Waqtiga waa la beddelay" : "✓ Rescheduled"); go("/appt/" + id); }
    catch (er) { busy(a, false); toast(errMsg(er)); }
  }, true);
  let first = true;
  api.onAuth((u) => { const ch = (ME && ME.uid) !== (u && u.uid); ME = u; if (ch) watchNotifs(); if (first) { first = false; } render().then(() => { $("boot").classList.add("off"); }); });
  if (api.onChange) api.onChange(() => { if (/^#\/(account|appt|pay)/.test(location.hash)) rerender(); });
  addEventListener("hashchange", () => { S.menu = false; render().then(() => scrollTo(0, 0)); });
  setTimeout(() => $("boot").classList.add("off"), 4000);
})();
