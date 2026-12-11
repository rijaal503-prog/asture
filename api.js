// ASTURE · xogta (Firebase marka la xiro, haddii kale DEMO oo ku jira browser-ka oo keliya)
import { PRICES, COMMISSION, DEMO_DOCTORS } from "./data.js";

// Firebase config: waa la buuxinayaa marka mashruuca la abuuro (furayaashan waa kuwo dadweyne, sirta ma aha)
const WANT_DEMO = (() => { try { const q = new URLSearchParams(location.search); if (q.has("demo")) localStorage.setItem("asture_demo", q.get("demo") === "0" ? "0" : "1"); return localStorage.getItem("asture_demo") === "1"; } catch (e) { return false; } })();
export const FB = WANT_DEMO ? null : (window.ASTURE_FB || window.ASTURE_FB_CFG || null);
export const PAY_SERVER = window.ASTURE_PAY || ""; // Cloudflare Worker (asture-pay)
export const DEMO = !FB;
export const HOLD_MIN = 15;

const now = () => Date.now();
const rid = () => Math.random().toString(36).slice(2, 10) + now().toString(36);

// ============ DEMO (localStorage) ============
function demoApi() {
  const K = "asture_demo_v3";
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || null; } catch (e) { return null; } };
  let db = load();
  const save = () => { try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {} emit(); };
  const subs = new Set(); const emit = () => subs.forEach((f) => { try { f(); } catch (e) {} });
  if (!db) {
    const H = { tz: "Africa/Mogadishu", days: [0, 1, 2, 3, 4, 6], start: "09:00", end: "21:00", slot: 30 };
    const d = (id, o) => ({ id, status: "verified", demo: true, types: ["text", "audio", "video"], prices: { ...PRICES }, hours: H, years: 8, langs: ["Soomaali", "English"], country: "Somalia", createdAt: now(), verifiedAt: now(), ...o });
    db = {
      users: {
        u_pat: { role: "patient", name: "Bukaan Tusaale", display: "Hodan", email: "bukaan@demo.asture", country: "Somalia", lang: "so", dob: "1995-01-01", verified: true },
        u_doc: { role: "doctor", name: "Dr. Tusaale Cali", email: "dhakhtar@demo.asture", verified: true },
        u_adm: { role: "patient", name: "Admin Tusaale", email: "admin@demo.asture", verified: true },
      },
      admins: { u_adm: { role: "super" } },
      doctors: {
        u_doc: d("u_doc", { name: "Dr. Tusaale Cali", gender: "male", specs: ["men", "sexual", "andro"], degree: "MBBS", university: "Tusaale University", gradYear: 2014, bio: { so: "Astaan tusaale ah oo muujinaysa sida bogga dhakhtarku u ekaan doono.", en: "A demonstration profile showing how a doctor page will look." } }),
        ...Object.fromEntries(DEMO_DOCTORS.map((x) => [x.id, { ...x, createdAt: now(), verifiedAt: now() }])),
      },
      doctorPrivate: { u_doc: { license: "DEMO-000", authority: "Tusaale", phone: "" } },
      doctorDocs: {}, slots: {}, appts: {}, msgs: {}, clinical: {}, payouts: {}, questions: {}, articles: {}, tickets: {}, privacy: {}, audit: {}, notifs: {},
      settings: { prices: { ...PRICES }, commission: COMMISSION },
    };
    try { localStorage.setItem(K, JSON.stringify(db)); } catch (e) {}
  }
  let me = null; try { me = localStorage.getItem("asture_demo_me") || null; } catch (e) {}
  const authSubs = new Set();
  const user = () => (me && db.users[me]) ? { uid: me, email: db.users[me].email, verified: true, ...db.users[me], isAdmin: !!db.admins[me], adminRole: db.admins[me] && db.admins[me].role } : null;
  const setMe = (u) => { me = u; try { u ? localStorage.setItem("asture_demo_me", u) : localStorage.removeItem("asture_demo_me"); } catch (e) {} authSubs.forEach((f) => f(user())); };
  const need = () => { if (!me) throw new Error("auth"); return me; };
  const slotFree = (key) => { const s = db.slots[key]; return !s || (s.hold && !s.paid && s.exp < now()); };
  const expire = () => { let ch = false; Object.values(db.appts).forEach((a) => { if (a.status === "awaiting_payment" && a.expiresAt < now()) { a.status = "cancelled"; a.cancelReason = "expired"; const k = a.doctorId + "_" + a.start; if (db.slots[k] && db.slots[k].apptId === a.id) delete db.slots[k]; ch = true; } }); if (ch) save(); };
  return {
    demo: true,
    onChange: (f) => { subs.add(f); return () => subs.delete(f); },
    onAuth: (f) => { authSubs.add(f); setTimeout(() => f(user()), 0); return () => authSubs.delete(f); },
    user,
    async demoLogin(kind) { setMe(kind === "admin" ? "u_adm" : kind === "doctor" ? "u_doc" : "u_pat"); },
    async login(email, pw) { const id = Object.keys(db.users).find((k) => db.users[k].email === String(email).trim().toLowerCase()); if (!id || !pw) throw new Error("auth/invalid-credential"); setMe(id); },
    async register(p) { const em = String(p.email).trim().toLowerCase(); if (Object.values(db.users).some((u) => u.email === em)) throw new Error("auth/email-already-in-use"); const id = "u_" + rid(); db.users[id] = { role: p.role || "patient", name: p.name, display: p.display || "", email: em, country: p.country, lang: p.lang, dob: p.dob, verified: true, consent: { terms: now(), privacy: now() }, createdAt: now() }; save(); setMe(id); return id; },
    async logout() { setMe(null); },
    async resetPassword() {}, async resendVerify() {}, async reloadUser() { return user(); },
    async updateMe(p) { const u = need(); Object.assign(db.users[u], p); save(); authSubs.forEach((f) => f(user())); },
    // dhakhaatiirta
    async listDoctors() { return Object.values(db.doctors).filter((d) => d.status === "verified"); },
    async getDoctor(id) { return db.doctors[id] || null; },
    async myDoctor() { const u = need(); return db.doctors[u] ? { ...db.doctors[u], priv: db.doctorPrivate[u] || {} } : null; },
    async applyDoctor(pub, priv, files) { const u = need(); db.users[u].role = "doctor"; const was = db.doctors[u]; db.doctors[u] = { ...(was || {}), ...pub, id: u, status: was && was.status === "verified" ? "verified" : "pending", demo: u === "u_doc", createdAt: (was && was.createdAt) || now() }; db.doctorPrivate[u] = { ...(db.doctorPrivate[u] || {}), ...priv }; if (files && files.length) db.doctorDocs[u] = [...(db.doctorDocs[u] || []), ...files.map((f) => ({ ...f, at: now() }))]; save(); },
    async updateDoctor(pub, priv) { const u = need(); Object.assign(db.doctors[u], pub); if (priv) db.doctorPrivate[u] = { ...(db.doctorPrivate[u] || {}), ...priv }; save(); },
    async adminDoctors() { return Object.values(db.doctors).map((d) => ({ ...d, priv: db.doctorPrivate[d.id] || {}, email: (db.users[d.id] || {}).email })); },
    async doctorDocs(id) { return db.doctorDocs[id] || []; },
    async setDoctorStatus(id, st, note) { db.doctors[id].status = st; db.doctors[id].statusNote = note || ""; if (st === "verified") db.doctors[id].verifiedAt = now(); db.audit[rid()] = { uid: me, action: "doctor:" + st, target: id, at: now() }; save(); },
    // waqtiyada
    async takenSlots(docId, from, to) { expire(); return Object.values(db.slots).filter((s) => s.doctorId === docId && s.start >= from && s.start < to && !(s.hold && !s.paid && s.exp < now())).map((s) => s.start); },
    async hold({ doctorId, type, start, dur, note }) {
      const u = need(); expire(); const key = doctorId + "_" + start; if (!slotFree(key)) throw new Error("slot-taken");
      const d = db.doctors[doctorId]; if (!d || d.status !== "verified") throw new Error("doctor-unavailable");
      const price = Number((d.prices || {})[type] ?? db.settings.prices[type]) || 0; const id = "a" + rid();
      db.appts[id] = { id, patientUid: u, patientAlias: db.users[u].display || db.users[u].name, doctorId, doctorName: d.name, type, start, dur, price, commission: db.settings.commission, status: price > 0 ? "awaiting_payment" : "confirmed", paid: price <= 0, expiresAt: now() + HOLD_MIN * 6e4, note: note || "", createdAt: now() };
      db.slots[key] = { doctorId, start, hold: price > 0, paid: price <= 0, exp: now() + HOLD_MIN * 6e4, apptId: id }; save(); return id;
    },
    async pay(apptId) { const a = db.appts[apptId]; if (!a) throw new Error("nf"); return { ok: false, setup: true }; },
    async demoMarkPaid(apptId) { const a = db.appts[apptId]; a.paid = true; a.status = "confirmed"; a.payRef = "DEMO-" + rid().slice(0, 6).toUpperCase(); a.method = "demo"; const s = db.slots[a.doctorId + "_" + a.start]; if (s) { s.paid = true; s.hold = false; } save(); },
    async getAppt(id) { expire(); return db.appts[id] || null; },
    async myAppts() { const u = need(); expire(); return Object.values(db.appts).filter((a) => a.patientUid === u).sort((a, b) => b.start - a.start); },
    async doctorAppts() { const u = need(); expire(); return Object.values(db.appts).filter((a) => a.doctorId === u && a.status !== "awaiting_payment").sort((a, b) => a.start - b.start); },
    async adminAppts() { expire(); return Object.values(db.appts).sort((a, b) => b.createdAt - a.createdAt); },
    async setApptStatus(id, st, extra) { const a = db.appts[id]; Object.assign(a, { status: st, ...(extra || {}) }); if (st === "cancelled") { const k = a.doctorId + "_" + a.start; if (db.slots[k] && db.slots[k].apptId === id) delete db.slots[k]; } save(); },
    async reschedule(id, start) { const a = db.appts[id]; const key = a.doctorId + "_" + start; if (!slotFree(key)) throw new Error("slot-taken"); delete db.slots[a.doctorId + "_" + a.start]; db.slots[key] = { doctorId: a.doctorId, start, hold: false, paid: true, exp: 0, apptId: id }; a.start = start; a.rescheduled = (a.rescheduled || 0) + 1; save(); },
    async setFollowup(id, text) { db.appts[id].followup = text; save(); },
    async getClinical(id) { return db.clinical[id] || { notes: "" }; },
    async setClinical(id, notes) { db.clinical[id] = { notes, at: now() }; save(); },
    watchMsgs(id, f) { const h = () => f((db.msgs[id] || []).slice()); h(); const un = this.onChange(h); return un; },
    async sendMsg(id, text) { const u = need(); const a = db.appts[id]; (db.msgs[id] = db.msgs[id] || []).push({ uid: u, from: a.doctorId === u ? "d" : "p", text, at: now() }); save(); },
    // lacagta dhakhtarka
    async myPayouts() { const u = need(); return Object.values(db.payouts).filter((p) => p.doctorId === u); },
    async requestPayout(amount, method, number) { const u = need(); const id = "p" + rid(); db.payouts[id] = { id, doctorId: u, amount, method, number, status: "requested", at: now() }; save(); },
    async adminPayouts() { return Object.values(db.payouts); },
    async setPayout(id, st) { db.payouts[id].status = st; save(); },
    async settings() { return db.settings; },
    async saveSettings(s) { db.settings = { ...db.settings, ...s }; save(); },
    async adminUsers() { return Object.entries(db.users).map(([id, u]) => ({ id, ...u, adminRole: db.admins[id] && db.admins[id].role })); },
    // su'aalaha qarsoodiga
    async ask(q) { const id = "q" + rid(); db.questions[id] = { id, uid: me || null, alias: q.alias || "Qof", spec: q.spec, text: q.text, publicOk: !!q.publicOk, status: "pending", at: now() }; save(); },
    async publicQuestions() { return Object.values(db.questions).filter((q) => q.status === "published").sort((a, b) => b.at - a.at); },
    async adminQuestions() { return Object.values(db.questions).sort((a, b) => b.at - a.at); },
    async answerQuestion(id, answer, publish) { Object.assign(db.questions[id], { answer, status: publish && db.questions[id].publicOk ? "published" : "answered", answeredAt: now() }); save(); },
    // maqaallada
    async articles() { return Object.values(db.articles).filter((a) => a.published).sort((a, b) => b.at - a.at); },
    async adminArticles() { return Object.values(db.articles).sort((a, b) => b.at - a.at); },
    async saveArticle(a) { const id = a.id || "ar" + rid(); db.articles[id] = { ...a, id, at: a.at || now() }; save(); return id; },
    async contact(t) { db.tickets[rid()] = { ...t, uid: me, at: now(), status: "open" }; save(); },
    async adminTickets() { return Object.values(db.tickets).sort((a, b) => b.at - a.at); },
    async privacyRequest(kind) { const u = need(); db.privacy[rid()] = { uid: u, kind, at: now(), status: "open" }; save(); },
    async adminPrivacy() { return Object.values(db.privacy); },
    async audit() { return Object.values(db.audit).sort((a, b) => b.at - a.at); },
    async notify(to, kind, apptId, key) { if (!to) return; db.notifs = db.notifs || {}; const id = key || "n" + rid(); if (db.notifs[id]) return; db.notifs[id] = { id, to, from: me, kind, apptId: apptId || "", at: now(), read: false }; save(); },
    watchNotifs(f) { const h = () => f(Object.values(db.notifs || {}).filter((n) => n.to === me).sort((a, b) => b.at - a.at)); h(); return this.onChange(h); },
    async markRead(ids) { (ids || []).forEach((i) => { if (db.notifs[i]) db.notifs[i].read = true; }); save(); },
    async bootstrapInfo() { return { can: false }; }, async claimSuper() {},
    resetDemo() { localStorage.removeItem(K); localStorage.removeItem("asture_demo_me"); location.reload(); },
  };
}

// ============ FIREBASE ============
async function fbApi() {
  const v = "10.12.2", base = `https://www.gstatic.com/firebasejs/${v}/`;
  const [{ initializeApp }, A, F] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
  const app = initializeApp(FB);
  const auth = A.getAuth(app); const db = F.initializeFirestore(app, { ignoreUndefinedProperties: true });
  const D = (...p) => F.doc(db, ...p), C = (...p) => F.collection(db, ...p);
  const get = async (...p) => { const s = await F.getDoc(D(...p)); return s.exists() ? { id: s.id, ...s.data() } : null; };
  const list = async (q) => (await F.getDocs(q)).docs.map((d) => ({ id: d.id, ...d.data() }));
  let prof = null, adm = null;
  const authSubs = new Set();
  const user = () => auth.currentUser && prof ? { uid: auth.currentUser.uid, email: auth.currentUser.email, verified: auth.currentUser.emailVerified, ...prof, isAdmin: !!adm, adminRole: adm && adm.role } : null;
  A.onAuthStateChanged(auth, async (u) => {
    if (u) { try { prof = (await get("users", u.uid)) || { role: "patient" }; } catch (e) { prof = { role: "patient" }; } try { adm = await get("admins", u.uid); } catch (e) { adm = null; } }
    else { prof = null; adm = null; }
    authSubs.forEach((f) => f(user()));
  });
  const need = () => { if (!auth.currentUser) throw new Error("auth"); return auth.currentUser.uid; };
  const callPay = async (path, body) => { if (!PAY_SERVER) return { ok: false, setup: true }; const t = await auth.currentUser.getIdToken(); try { const r = await fetch(PAY_SERVER + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, idToken: t }) }); return await r.json(); } catch (e) { return { ok: false, setup: true }; } };
  return {
    demo: false,
    onChange: () => () => {},
    onAuth: (f) => { authSubs.add(f); return () => authSubs.delete(f); },
    user,
    async login(email, pw) { await A.signInWithEmailAndPassword(auth, String(email).trim(), pw); },
    async register(p) {
      const c = await A.createUserWithEmailAndPassword(auth, String(p.email).trim(), p.password);
      await F.setDoc(D("users", c.user.uid), { role: "patient", name: p.name, display: p.display || "", email: String(p.email).trim().toLowerCase(), country: p.country || "", lang: p.lang || "so", dob: p.dob, consent: { terms: now(), privacy: now() }, createdAt: F.serverTimestamp() });
      prof = await get("users", c.user.uid); try { await A.sendEmailVerification(c.user); } catch (e) {} authSubs.forEach((f) => f(user())); return c.user.uid;
    },
    async logout() { await A.signOut(auth); },
    async resetPassword(email) { await A.sendPasswordResetEmail(auth, String(email).trim()); },
    async resendVerify() { if (auth.currentUser) await A.sendEmailVerification(auth.currentUser); },
    async reloadUser() { if (auth.currentUser) { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); } authSubs.forEach((f) => f(user())); return user(); },
    async updateMe(p) { const u = need(); const allowed = {}; ["name", "display", "country", "lang"].forEach((k) => { if (k in p) allowed[k] = p[k]; }); await F.updateDoc(D("users", u), allowed); prof = { ...prof, ...allowed }; authSubs.forEach((f) => f(user())); },
    async listDoctors() { return list(F.query(C("doctors"), F.where("status", "==", "verified"))); },
    async getDoctor(id) { return get("doctors", id); },
    async myDoctor() { const u = need(); const d = await get("doctors", u); if (!d) return null; const priv = (await get("doctorPrivate", u)) || {}; return { ...d, priv }; },
    async applyDoctor(pub, priv, files) {
      const u = need(); const was = await get("doctors", u);
      await F.setDoc(D("doctors", u), { ...pub, ...(was ? (was.status === "rejected" ? { status: "pending" } : {}) : { status: "pending", demo: false, createdAt: F.serverTimestamp() }) }, { merge: true });
      await F.setDoc(D("doctorPrivate", u), priv, { merge: true });
      if (!was) await F.updateDoc(D("users", u), { role: "doctor" }).catch(() => {});
      let i = Date.now(); for (const f of files || []) await F.setDoc(D("doctorDocs", u, "files", String(i++)), { kind: f.kind, name: String(f.name || "").slice(0, 80), d: f.d, at: now() });
    },
    async updateDoctor(pub, priv) { const u = need(); await F.updateDoc(D("doctors", u), pub); if (priv) await F.setDoc(D("doctorPrivate", u), priv, { merge: true }); },
    async adminDoctors() { const ds = await list(C("doctors")); return Promise.all(ds.map(async (d) => ({ ...d, priv: (await get("doctorPrivate", d.id).catch(() => null)) || {} }))); },
    async doctorDocs(id) { return list(C("doctorDocs", id, "files")); },
    async setDoctorStatus(id, st, note) { await F.updateDoc(D("doctors", id), { status: st, statusNote: note || "", ...(st === "verified" ? { verifiedAt: now() } : {}) }); await F.addDoc(C("auditLogs"), { uid: need(), action: "doctor:" + st, target: id, at: now() }); },
    async takenSlots(docId, from, to) { const s = await list(F.query(C("slots"), F.where("doctorId", "==", docId))); return s.filter((x) => x.start >= from && x.start < to && !(x.hold && !x.paid && x.exp < now())).map((x) => x.start); },
    async hold({ doctorId, type, start, dur, note }) {
      const u = need(); const d = await get("doctors", doctorId); if (!d || d.status !== "verified") throw new Error("doctor-unavailable");
      const st = (await get("settings", "platform")) || { prices: PRICES, commission: COMMISSION };
      const price = Number((d.prices || {})[type] ?? (st.prices || PRICES)[type]) || 0;
      const aRef = F.doc(C("appointments")), sRef = D("slots", doctorId + "_" + start), exp = now() + HOLD_MIN * 6e4;
      await F.runTransaction(db, async (tr) => {
        const s = await tr.get(sRef);
        if (s.exists()) { const x = s.data(); if (!(x.hold && !x.paid && x.exp < now())) throw new Error("slot-taken"); }
        tr.set(sRef, { doctorId, start, hold: true, paid: false, exp, apptId: aRef.id });
        tr.set(aRef, { patientUid: u, patientAlias: (prof && (prof.display || prof.name)) || "", doctorId, doctorName: d.name, type, start, dur, price, commission: Number(st.commission ?? COMMISSION), status: "awaiting_payment", paid: false, expiresAt: exp, note: String(note || "").slice(0, 300), createdAt: now() });
      });
      return aRef.id;
    },
    async pay(apptId, method, phone) { return callPay("/charge", { apptId, method, phone }); },
    async payStatus(apptId) { return callPay("/status", { apptId }); },
    async getAppt(id) { const a = await get("appointments", id); return a && a.status === "awaiting_payment" && a.expiresAt < now() ? { ...a, status: "cancelled", cancelReason: "expired" } : a; },
    async myAppts() { const u = need(); return (await list(F.query(C("appointments"), F.where("patientUid", "==", u)))).map((a) => a.status === "awaiting_payment" && a.expiresAt < now() ? { ...a, status: "cancelled", cancelReason: "expired" } : a).sort((a, b) => b.start - a.start); },
    async doctorAppts() { const u = need(); return (await list(F.query(C("appointments"), F.where("doctorId", "==", u)))).filter((a) => a.status !== "awaiting_payment").sort((a, b) => a.start - b.start); },
    async adminAppts() { return (await list(C("appointments"))).sort((a, b) => b.createdAt - a.createdAt); },
    async setApptStatus(id, st, extra) { const a = await get("appointments", id); await F.updateDoc(D("appointments", id), { status: st, ...(extra || {}) }); if (st === "cancelled" && a) { try { await F.deleteDoc(D("slots", a.doctorId + "_" + a.start)); } catch (e) {} } },
    async reschedule(id, start) {
      const a = await get("appointments", id); const nRef = D("slots", a.doctorId + "_" + start), oRef = D("slots", a.doctorId + "_" + a.start);
      await F.runTransaction(db, async (tr) => { const s = await tr.get(nRef); if (s.exists()) { const x = s.data(); if (!(x.hold && !x.paid && x.exp < now())) throw new Error("slot-taken"); } tr.set(nRef, { doctorId: a.doctorId, start, hold: false, paid: true, exp: 0, apptId: id }); tr.delete(oRef); tr.update(D("appointments", id), { start, rescheduled: (a.rescheduled || 0) + 1 }); });
    },
    async setFollowup(id, text) { await F.updateDoc(D("appointments", id), { followup: text }); },
    async getClinical(id) { return (await get("clinical", id)) || { notes: "" }; },
    async setClinical(id, notes) { await F.setDoc(D("clinical", id), { notes, doctorId: need(), at: now() }); },
    watchMsgs(id, f) { return F.onSnapshot(F.query(C("appointments", id, "messages"), F.orderBy("at")), (s) => f(s.docs.map((d) => d.data())), () => f([])); },
    async sendMsg(id, text) { const u = need(); const a = await get("appointments", id); await F.addDoc(C("appointments", id, "messages"), { uid: u, from: a.doctorId === u ? "d" : "p", text: String(text).slice(0, 2000), at: now() }); },
    async myPayouts() { const u = need(); return list(F.query(C("payouts"), F.where("doctorId", "==", u))); },
    async requestPayout(amount, method, number) { const u = need(); await F.addDoc(C("payouts"), { doctorId: u, amount, method, number, status: "requested", at: now() }); },
    async adminPayouts() { return list(C("payouts")); },
    async setPayout(id, st) { await F.updateDoc(D("payouts", id), { status: st }); },
    async settings() { return (await get("settings", "platform")) || { prices: PRICES, commission: COMMISSION }; },
    async saveSettings(s) { await F.setDoc(D("settings", "platform"), s, { merge: true }); },
    async adminUsers() { const us = await list(C("users")); const ad = await list(C("admins")); return us.map((u) => ({ ...u, adminRole: (ad.find((a) => a.id === u.id) || {}).role })); },
    async ask(q) { await F.addDoc(C("questions"), { uid: auth.currentUser ? auth.currentUser.uid : null, alias: String(q.alias || "Qof").slice(0, 30), spec: q.spec, text: String(q.text).slice(0, 1500), publicOk: !!q.publicOk, status: "pending", at: now() }); },
    async publicQuestions() { return (await list(F.query(C("questions"), F.where("status", "==", "published")))).sort((a, b) => b.at - a.at); },
    async adminQuestions() { return (await list(C("questions"))).sort((a, b) => b.at - a.at); },
    async answerQuestion(id, answer, publish) { const q = await get("questions", id); await F.updateDoc(D("questions", id), { answer, status: publish && q.publicOk ? "published" : "answered", answeredAt: now() }); },
    async articles() { return (await list(F.query(C("articles"), F.where("published", "==", true)))).sort((a, b) => b.at - a.at); },
    async adminArticles() { return (await list(C("articles"))).sort((a, b) => b.at - a.at); },
    async saveArticle(a) { const { id, ...x } = a; if (id) { await F.setDoc(D("articles", id), x); return id; } return (await F.addDoc(C("articles"), { ...x, at: now() })).id; },
    async contact(t) { await F.addDoc(C("tickets"), { ...t, uid: auth.currentUser ? auth.currentUser.uid : null, at: now(), status: "open" }); },
    async adminTickets() { return (await list(C("tickets"))).sort((a, b) => b.at - a.at); },
    async privacyRequest(kind) { await F.addDoc(C("privacyRequests"), { uid: need(), kind, at: now(), status: "open" }); },
    async adminPrivacy() { return list(C("privacyRequests")); },
    async audit() { return (await list(C("auditLogs"))).sort((a, b) => b.at - a.at).slice(0, 200); },
    // Ogeysiisyada gudaha app-ka (qoraal dhexdhexaad ah, xog caafimaad kuma jirto)
    async notify(to, kind, apptId, key) { if (!to || !auth.currentUser) return; const data = { to, from: auth.currentUser.uid, kind, apptId: apptId || "", at: now(), read: false }; try { if (key) await F.setDoc(D("notifications", key), data); else await F.addDoc(C("notifications"), data); } catch (e) {} },
    watchNotifs(f) { if (!auth.currentUser) return () => {}; return F.onSnapshot(F.query(C("notifications"), F.where("to", "==", auth.currentUser.uid)), (s) => f(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => b.at - a.at).slice(0, 60)), () => f([])); },
    async markRead(ids) { for (const i of ids || []) { try { await F.updateDoc(D("notifications", i), { read: true }); } catch (e) {} } },
    // Super Admin-ka ugu horreeya (hal mar): emailka waxaa lagu qoray settings/bootstrap console-ka
    async bootstrapInfo() { try { const b = await get("settings", "bootstrap"); return { can: !!(b && !b.used && auth.currentUser && auth.currentUser.emailVerified && String(b.email || "").toLowerCase() === String(auth.currentUser.email || "").toLowerCase()) }; } catch (e) { return { can: false }; } },
    async claimSuper() { const u = need(); const bt = F.writeBatch(db); bt.set(D("admins", u), { role: "super" }); bt.update(D("settings", "bootstrap"), { used: true }); await bt.commit(); adm = { role: "super" }; authSubs.forEach((f) => f(user())); },
  };
}

export async function makeApi() { if (DEMO) return demoApi(); try { return await fbApi(); } catch (e) { console.warn("Firebase lama furi karo, demo ayaa la isticmaalayaa", e); return demoApi(); } }
