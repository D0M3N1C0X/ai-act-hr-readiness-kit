// The page's frame: the state, the seven stops and the working file. Each stop draws itself (ws/*.js) from the same state;
// the classes and duties come from engine.js, checked against the Python register on every change. Nothing here talks
// to a server: inputs.json comes from this same folder.
import { assess, missing, possibleClasses, settle, PROHIBITED, HIGH_RISK, DEROGATION, TRANSPARENCY, MINIMAL, PRIVATE } from "./engine.js";
import { createI18n } from "./design/i18n.js";
import { download } from "./design/table.js";
import { lock, unlock, MIN_PASSWORD } from "./workfile.js";
import { UI } from "./text.js";
import * as IT from "./law-it.js";
import { systems, ANSWERS, DETAILS } from "./ws/systems.js";
import { result } from "./ws/result.js";
import { countries } from "./ws/countries.js";
import { plan } from "./ws/plan.js";
import { changes } from "./ws/changes.js";
import { registers } from "./ws/registers.js";
import { documents } from "./ws/documents.js";

const $ = (id) => document.getElementById(id);
const i18n = createI18n(UI, "en"), t = i18n.t;
i18n.apply();
const CFG = await fetch("./inputs.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .catch((e) => { message(t("lFail", { e: e.message })); throw e; });

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const isIt = () => i18n.lang === "it";
const EMPTY = () => ({ company: { name: "", deployer: PRIVATE, countries: [], staff: {}, contact: "", dpo: "", signer: "", owner: "" },
  systems: [], plan: {}, changes: [], requests: [], incidents: [], sample: false, next: 1 });
let state = EMPTY(), view = "systems", dirty = false, fileName = "", cache = null;

const STYLE = { [PROHIBITED]: ["cProhibited", "is-stop"], [HIGH_RISK]: ["cHigh", "is-hi"], [DEROGATION]: ["cDerogation", "is-der"], [TRANSPARENCY]: ["cTransparency", "is-tra"], [MINIMAL]: ["cMinimal", "is-min"] };
const localIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const ctx = {
  $, t, esc, download, cfg: CFG, i18n,
  get lang() { return i18n.lang; }, get isIt() { return isIt(); }, get state() { return state; }, get today() { return localIso(new Date()); },
  date: (iso) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString(isIt() ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""),
  number: (n) => i18n.number(n),
  country: (c) => (isIt() ? IT.PAESI_IT[c] : CFG.country_names[c]) || c,
  duty: (o) => (isIt() ? { name: IT.IT_OBBLIGHI[o.key], who: IT.IT_CHI[o.who], evidence: IT.IT_PROVE[o.key] } : { name: o.name, who: o.who, evidence: o.evidence }),
  rule: (r) => { const [name, what, timing] = isIt() ? IT.IT_REGOLE[r.key] : [r.name, r.what, r.timing]; return { name, what, timing }; },
  question: (q) => (isIt() ? { text: IT.IT_DOMANDE[q.key], why: IT.IT_MOTIVI[q.key] } : { text: q.question, why: q.why }),
  module: (m) => { const [name, who, covers] = isIt() ? IT.IT_MODULI[m.key] : [m.module, m.who, m.covers]; return { name, who, covers }; },
  law: (s) => (isIt() ? IT.fonte(s) : s), basis: (k) => (isIt() ? IT.IT_BASI[k] : CFG.change_types[k].basis),
  authority: (c) => CFG.authorities[c][i18n.lang],
  className: (c) => t(STYLE[c][0]), css: (c) => STYLE[c]?.[1] || "is-open",
  badge: (c) => `<span class="cls ${ctx.css(c)}">${esc(c ? ctx.className(c) : t("sOpen"))}</span>`,
  role: (r) => t(r === "Deployer" ? "user" : "providerToo"),
  why, places: (s) => CFG.countries.filter((c) => s[`in_${c.toLowerCase()}`] === "Yes"),
  staff: (c) => { const n = state.company.staff[c]; return Number.isFinite(n) ? n : null; },
  // one row per system: what is missing, and once nothing is, what the rules say
  results() {
    cache ??= state.systems.map((s) => {
      const open = missing(s, CFG.countries), full = settle(s);
      const possible = possibleClasses(s);
      return { s, open, possible, r: open.length ? null : assess(full, CFG, null, state.company.deployer) };
    });
    return cache;
  },
  complete: () => ctx.results().filter((x) => x.r),
  changed(redraw = true) { cache = null; dirty = !state.sample || dirty; status(); if (redraw) draw(); else counters(); },
  go, message, openSystem: (id) => { go("systems"); WS.systems.edit(id); },
  // the sample gives way to the person's own systems
  leaveSample() { if (state.sample) { const name = state.company.name; state = EMPTY(); state.company.name = name; $("company").value = name; cache = null; } },
  setState(next) { state = next; cache = null; },
  EMPTY,
};
// `timing` adds when a high-risk system's duties start; the result page says it once, under the table
function why(s, timing = true) {
  const x = settle(s), [cls, more] = possibleClasses(x), area = t(x.annex_iii === "4(a)" ? "area4a" : "area4b");
  if (more) return t("fUndecidedD", { x: possibleClasses(x).map(ctx.className).join(", ") });
  let w = { [PROHIBITED]: "wProhibited", [TRANSPARENCY]: "wTransparency", [MINIMAL]: "wMinimal" }[cls];
  w = w ? t(w) : cls === HIGH_RISK ? t(x.profiling === "Yes" ? "wHighProfile" : "wHigh", { area }) : t("wDerogation", { area, cond: t(`cond_${x.art6_3_condition.replace(/[()]/g, "")}`) });
  if (x.supplier === "In-house" && cls === HIGH_RISK) w += ` ${t("wProvider")}`;
  if (timing && cls === HIGH_RISK && x.on_market_before) w += ` ${t(x.on_market_before === "Yes" ? "wLegacy" : "wNew")}`;
  return w;
}

const WS = { systems: systems(ctx), result: result(ctx), countries: countries(ctx), plan: plan(ctx), changes: changes(ctx), registers: registers(ctx) };
ctx.plan = WS.plan;
ctx.changesView = WS.changes;
WS.documents = documents(ctx);
const VIEWS = Object.keys(WS);

// ---- moving between the stops ---------------------------------------------------------------------------------------
function message(text, kind = "error") {
  const el = $("message");
  el.textContent = text;
  el.className = `s-msg is-${kind}${text ? " is-shown" : ""}`;
  if (text && kind === "error") el.scrollIntoView({ block: "center" });
}
function counters() {
  const any = state.systems.length > 0;
  document.querySelectorAll("#line button").forEach((b) => { b.disabled = b.dataset.v !== "systems" && !any; b.title = b.disabled ? t("wLocked") : ""; });
  $("go").disabled = !any;
  const p = WS.plan.progress(), r = WS.registers.waiting();
  $("nav-plan").hidden = !p.all; $("nav-plan").textContent = `${p.done}/${p.all}`;
  $("nav-registers").hidden = !r; $("nav-registers").textContent = r;
}
function draw() { counters(); WS[view].render(); }
function go(to, history_ = true) {
  const before = view;
  view = VIEWS.includes(to) && (to === "systems" || state.systems.length) ? to : "systems";
  document.querySelectorAll("[data-view]").forEach((x) => { x.hidden = x.dataset.view !== view; });
  document.querySelectorAll("#line button").forEach((b) => { if (b.dataset.v === view) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
  draw();
  if (before === view) return;
  message("");
  if (history_) history.pushState({ v: view }, "", view === "systems" ? location.pathname + location.search : `#${view}`);
  scrollTo({ top: 0 });
  const line = document.querySelector(".line"), b = document.querySelector("#line [aria-current]");
  line.scrollTo({ left: b.offsetLeft - (line.clientWidth - b.offsetWidth) / 2 });
}
document.querySelectorAll("#line button").forEach((b) => b.addEventListener("click", () => go(b.dataset.v)));
$("go").addEventListener("click", () => go("result"));
addEventListener("popstate", (e) => go(e.state?.v || "systems", false));
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
let width = innerWidth;
addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; if (view === "result") draw(); } });

// ---- the working file --------------------------------------------------------------------------------------------------
const worth = () => state.systems.length > 0 && !(state.sample && !dirty);
function status() { $("saved").textContent = !worth() ? "" : dirty ? t("wNotSaved") : fileName ? t("wSavedAs", { f: fileName }) : ""; }
$("company").addEventListener("input", (e) => { state.company.name = e.target.value.trim(); dirty = true; status(); });
addEventListener("beforeunload", (e) => { if (dirty && worth()) e.preventDefault(); });
$("clear").addEventListener("click", () => {
  if (dirty && worth() && !confirm(t("wClearAsk"))) return;
  state = EMPTY(); cache = null; dirty = false; fileName = ""; $("company").value = ""; forget();
  WS.systems.close(); WS.documents.reset(); go("systems"); draw(); status(); message("");
});

// Only what this page writes, in the shape it writes it: a file is data, whoever made it.
const text = (v, max = 4000) => (typeof v === "string" || typeof v === "number" ? String(v).slice(0, max) : "");
const object = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const list = (v) => (Array.isArray(v) ? v : []);
const isoDate = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(text(v)) ? text(v) : "");
function clean(x) {
  if (!Array.isArray(x?.systems)) throw new Error("format");
  const out = EMPTY(), c = object(x.company);
  for (const k of ["name", "contact", "dpo", "signer", "owner"]) out.company[k] = text(c[k], 300);
  out.company.deployer = CFG.deployer_types.includes(c.deployer) ? c.deployer : PRIVATE;
  out.company.countries = CFG.countries.filter((k) => list(c.countries).includes(k));
  for (const k of CFG.countries) { const n = object(c.staff)[k]; if (Number.isInteger(n) && n >= 0) out.company.staff[k] = n; }
  const seen = new Set();
  out.systems = x.systems.map((s) => {
    const y = { id: text(s?.id, 12), system: text(s?.system, 200), kind: text(s?.kind, 40), to_confirm: s?.to_confirm === true };
    if (!/^S\d+$/.test(y.id) || seen.has(y.id)) throw new Error("format");
    seen.add(y.id);
    for (const [k, options] of Object.entries(ANSWERS(CFG))) y[k] = options.includes(s?.[k]) ? s[k] : "";
    for (const k of DETAILS) y[k] = text(s?.[k], 2000);
    y.suggested = list(s?.suggested).filter((k) => k in y);
    return y;
  });
  for (const k of [...CFG.obligations, ...CFG.worker_rules].map((o) => o.key)) {
    const p = object(object(x.plan)[k]);
    if (Object.keys(p).length) out.plan[k] = { owner: text(p.owner, 200), due: isoDate(p.due), evidence: text(p.evidence, 1000), out: p.out === true, reason: text(p.reason, 1000), done: list(p.done).filter((id) => seen.has(id)) };
  }
  out.changes = list(x.changes).filter((h) => seen.has(h?.system) && h.type in CFG.change_types && isoDate(h.planned)).map((h) => ({ system: h.system, type: h.type, made_by: h.made_by === "Employer" ? "Employer" : "Supplier", planned: isoDate(h.planned), note: text(h.note, 500) }));
  out.requests = list(x.requests).filter((q) => seen.has(q?.system) && isoDate(q.received)).map((q) => ({ person: text(q.person, 80), system: q.system, received: isoDate(q.received), decision: text(q.decision, 1000), done: q.done === true }));
  out.incidents = list(x.incidents).filter((q) => seen.has(q?.system) && isoDate(q.found)).map((q) => ({ system: q.system, found: isoDate(q.found), what: text(q.what, 2000), risk: q.risk === true, suspended: isoDate(q.suspended), supplier: isoDate(q.supplier), authority: isoDate(q.authority), closed: q.closed === true }));
  out.sample = x.sample === true;
  out.next = Math.max(0, ...out.systems.map((s) => Number(s.id.slice(1)))) + 1;
  return out;
}

let opening = null;
function dialogError(s) { $("dialog-error").textContent = s; $("dialog-error").classList.toggle("is-shown", Boolean(s)); }
function dialog(file) {
  opening = file;
  $("dialog-title").textContent = t(file ? "lOpenT" : "lSaveT");
  $("dialog-text").textContent = file ? `${file.name}. ${state.systems.length ? t("lReplace") : ""}` : t("lSaveP");
  $("password-hint").textContent = file ? "" : t("lPassHint", { n: MIN_PASSWORD });
  $("password-again").hidden = Boolean(file);
  $("dialog-ok").textContent = t(file ? "lOpenDo" : "lDo");
  $("password").autocomplete = file ? "current-password" : "new-password";
  dialogError("");
  $("dialog").showModal();
}
$("save").addEventListener("click", () => dialog(null));
$("open").addEventListener("click", () => $("work-file").click());
$("work-file").addEventListener("change", (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) dialog(f); });
$("dialog-cancel").addEventListener("click", () => $("dialog").close());
$("dialog").addEventListener("close", () => { $("password").value = ""; $("password-2").value = ""; opening = null; });
$("dialog-form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const password = $("password").value, ok = $("dialog-ok"), label = ok.textContent, file = opening;
  if (!file && password.length < MIN_PASSWORD) return dialogError(t("lShort", { n: MIN_PASSWORD }));
  if (!file && password !== $("password-2").value) return dialogError(t("lDiffer"));
  dialogError(""); ok.disabled = true; ok.textContent = t("lWorking");
  try {
    if (file) {
      const next = clean(await unlock(await file.text(), password));
      state = next; cache = null; dirty = false; fileName = file.name;
      $("company").value = state.company.name;
      WS.systems.close(); WS.documents.reset();
      $("dialog").close();
      go(state.systems.length ? "result" : "systems"); draw();
      message(t("lOpened"), "info");
    } else {
      const who = state.company.name.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).toLowerCase();
      const name = `${who || "ai-act-hr"}_${ctx.today}.aicase`;
      download(await lock(state, password), name, "application/json");
      dirty = false; fileName = name; forget();
      $("dialog").close();
    }
    status();
  } catch (e) {
    dialogError({ password: t("lBadPass"), format: t("lBadFormat"), version: t("lBadVersion") }[e.message] || t("lFail", { e: e.message }));
  } finally { ok.disabled = false; ok.textContent = label; }
});

// The earlier version kept the systems in this browser: bring them in once, and drop that copy when they are saved or cleared.
const OLD = ["strumenti.aiact.sistemi", "strumenti.aiact.deployer"];
function forget() { try { OLD.forEach((k) => localStorage.removeItem(k)); } catch { /* storage blocked */ } }
function bringOld() {
  try {
    const old = JSON.parse(localStorage.getItem(OLD[0]) || "[]"), deployer = localStorage.getItem(OLD[1]);
    if (!Array.isArray(old) || !old.length) return;
    const had = CFG.countries.filter((c) => old.some((s) => s?.[`in_${c.toLowerCase()}`] === "Yes"));
    state = clean({ company: { deployer, countries: had }, systems: old.map((s, i) => ({ ...s, id: `S${i + 1}` })) });
    dirty = true;
    message(t("loadedOld"), "info");
  } catch { /* nothing usable there */ }
}

bringOld();
go("systems", false);
status();
// Until the settings are loaded nothing here listens, so these start disabled in the page
document.querySelectorAll("[data-wait]").forEach((x) => { x.disabled = false; });
i18n.onChange(() => { status(); WS.systems.language(); draw(); });
// Opened once, the page works without a connection: the worker keeps a copy of the page's own files, never of the person's
if ("serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("sw.js").catch(() => {});
