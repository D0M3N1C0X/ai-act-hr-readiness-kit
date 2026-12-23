// "Documents": the answers turned into Word, Excel and calendar files, each with a preview on the page.
import { reaches, HIGH_RISK, PRIVATE } from "../engine.js";
import { writeDocx, toHtml } from "../docx.js";
import { writeXlsx } from "../design/xlsx.js";
import { report, notice, supplier, fria, oversight, literacy, reply } from "../text-docs.js";
import { monthAfter } from "./registers.js";

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document", XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

// A calendar file (RFC 5545): all-day events, lines folded at 75 bytes. events: [{ id, date, title, note }]
export function writeIcs(events, stamp) {
  const safe = (s) => String(s).replace(/\\/g, "\\\\").replace(/([;,])/g, "\\$1").replace(/\r?\n/g, "\\n");
  const fold = (l) => { const out = []; let cur = "", size = 0; for (const ch of l) { const n = new TextEncoder().encode(ch).length; if (size + n > (out.length ? 74 : 75)) { out.push(cur); cur = ""; size = 0; } cur += ch; size += n; } out.push(cur); return out.join("\r\n "); };
  const next = (iso) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86400000).toISOString().slice(0, 10).replaceAll("-", "");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//AI Act Kit for HR//EN", "CALSCALE:GREGORIAN", ...events.flatMap((e) => ["BEGIN:VEVENT", `UID:${e.id}@ai-act-hr-kit`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${e.date.replaceAll("-", "")}`, `DTEND;VALUE=DATE:${next(e.date)}`,
    `SUMMARY:${safe(e.title)}`, ...(e.note ? [`DESCRIPTION:${safe(e.note)}`] : []), "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${safe(e.title)}`, "TRIGGER:-P7D", "END:VALARM", "END:VEVENT"]), "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
}

export function documents(ctx) {
  const { $, t, esc, cfg } = ctx, root = $("v-documents");
  let picked = {}, shown = "";
  const L = (en, it) => (ctx.isIt ? it : en);
  const dateIn = (iso, lang) => new Date(`${iso}T00:00:00`).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const STATE = { done: "pStDone", doing: "pStDoing", todo: "pStTodo", out: "pStOut", reason: "pStReason" };
  const applies = (x, r) => x.r.rules.includes(r.key) && reaches(r, ctx.staff(r.country)) !== false;
  // Poland's rule is a notice of monitoring only; elsewhere a system enters the notice when any rule of the country applies
  const inCountry = (c) => ctx.complete().filter((x) => cfg.worker_rules.some((r) => r.country === c && applies(x, r)));
  const desk = () => ({ L, company: ctx.state.company, today: ctx.today, date: ctx.date, dateIn, rows: ctx.complete(), items: ctx.plan.items(), left: ctx.results().length - ctx.complete().length, className: ctx.className, role: ctx.role, places: ctx.places, country: ctx.country,
    deployer: t(["dPrivate", "dPublic", "dService"][cfg.deployer_types.indexOf(ctx.state.company.deployer)]).toLowerCase(), stateName: (x) => t(STATE[x.state]), inCountry, sources: (c) => cfg.worker_rules.filter((r) => r.country === c && inCountry(c).some((x) => applies(x, r))).map((r) => ctx.law(r.source)).join("; "),
    question: (k) => { const q = cfg.vendor_questions.find((x) => x.key === k); return { ...ctx.question(q), article: q.article }; },
    modules: cfg.literacy.map((m) => ({ key: m.key, ...ctx.module(m), systems: ctx.complete().filter((x) => x.r.literacy.includes(m.key)).map((x) => x.s.system) })).filter((m) => m.systems.length),
    changes: ctx.state.changes.map((h) => { const o = ctx.changesView.read(h), x = ctx.state.systems.find((s) => s.id === h.system); return o ? [`${x.system}: ${h.note || t(`ch_${h.type}`)}`, ctx.date(h.planned), `${ctx.changesView.label(o)}${o.provider === "Yes" ? `. ${L("We become the provider", "Diventiamo il fornitore")}` : ""}`] : null; }).filter(Boolean) });

  // each document: what it can be about, and how it is written
  const DOCS = {
    report: { title: "oReport", text: "oReportD", write: (d) => report(d) },
    notice: { title: "oNotice", text: "oNoticeD", label: "oCountry", options: () => cfg.countries.filter((c) => inCountry(c).length).map((c) => [c, ctx.country(c)]), write: notice },
    supplier: { title: "oSupplier", text: "oSupplierD", label: "oFor", options: () => { const r = ctx.complete().filter((x) => x.r.questions.length); return r.length ? [...(r.length > 1 ? [["", t("oAllSuppliers")]] : []), ...r.map((x) => [x.s.id, x.s.system])] : []; }, write: (d, id) => supplier(d, d.rows.filter((x) => x.r.questions.length && (!id || x.s.id === id))) },
    fria: { title: "oFria", text: "oFriaD", label: "oFor", options: () => high(), note: () => t(ctx.state.company.deployer === PRIVATE ? "oFriaFree" : "oFriaOwed"), write: (d, id) => fria(d, d.rows.find((x) => x.s.id === id)) },
    oversight: { title: "oOversight", text: "oOversightD", label: "oFor", options: () => high(), write: (d, id) => oversight(d, d.rows.find((x) => x.s.id === id)) },
    literacy: { title: "oLiteracy", text: "oLiteracyD", write: (d) => literacy(d), ready: () => desk().modules.length > 0 },
  };
  const high = () => ctx.complete().filter((x) => x.r.class === HIGH_RISK).map((x) => [x.s.id, x.s.system]);
  const slug = (s) => s.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 60);
  const save = (doc, extra = "") => ctx.download(writeDocx(doc.blocks, { title: doc.title, lang: (doc.lang || ctx.lang) === "it" ? "it-IT" : "en-GB" }), `${slug(doc.title)}${extra ? `_${slug(extra)}` : ""}_${ctx.today}.docx`, DOCX);
  const subject = (k) => { const o = DOCS[k].options?.(); return o ? (o.some(([v]) => v === picked[k]) ? picked[k] : o[0]?.[0]) : undefined; };
  const written = (k) => DOCS[k].write(desk(), subject(k));

  function render() {
    const rows = ctx.complete(), left = ctx.results().length - rows.length, c = ctx.state.company;
    if (ctx.noticeFor) { picked.notice = ctx.noticeFor; shown = "notice"; ctx.noticeFor = null; }
    if (!rows.length) { root.innerHTML = `<div class="head"><h1>${esc(t("oTitle"))}</h1><p>${esc(t("oNeed"))}</p></div>`; return; }
    const field = (k, label, ph = "") => `<div class="s-field"><label for="c-${k}">${esc(t(label))}</label><input id="c-${k}" data-c="${k}" maxlength="300" value="${esc(c[k])}" placeholder="${ph ? esc(t(ph)) : ""}" autocomplete="off"></div>`;
    const card = ([k, x]) => {
      const o = x.options?.(), empty = (o && !o.length) || (x.ready && !x.ready());
      return `<article class="doc"><h2>${esc(t(x.title))}</h2><p>${esc(t(x.text))}</p>${x.note && !empty ? `<p class="note">${esc(x.note())}</p>` : ""}${empty ? `<p class="note">${esc(t("oNoneFor"))}</p>` : o ? `<div class="s-field"><label for="o-${k}">${esc(t(x.label))}</label><select id="o-${k}" data-pick="${k}">${o.map(([v, l]) => `<option value="${esc(v)}" ${v === subject(k) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div>` : ""}<span class="fill"></span>
        ${empty ? "" : `<div class="s-actions"><button type="button" class="s-btn is-small is-primary" data-word="${k}">${esc(t("oDown"))}</button><button type="button" class="s-btn is-small" data-show="${k}" aria-expanded="${shown === k}">${esc(t(shown === k ? "hide" : "preview"))}</button></div>`}</article>`;
    };
    root.innerHTML = `<div class="head"><h1>${esc(t("oTitle"))}</h1><p>${esc(t("oLead"))}</p></div>${left ? `<p class="warn">${esc(t("oPartial", { n: left }))}</p>` : ""}
      <section class="s-card"><div class="s-fields" style="margin-top:0">${field("contact", "oContact", "oContactPh")}${field("dpo", "oDpo")}${field("signer", "oSigner")}${field("owner", "oOwner")}</div></section>
      <div class="docs">${Object.entries(DOCS).map(card).join("")}
        <article class="doc"><h2>${esc(t("oExcel"))}</h2><p>${esc(t("oExcelD"))}</p><span class="fill"></span><div class="s-actions"><button type="button" class="s-btn is-small is-primary" data-excel>${esc(t("oDownX"))}</button></div></article>
        <article class="doc"><h2>${esc(t("oCal"))}</h2><p>${esc(t("oCalD"))}</p><span class="fill"></span><div class="s-actions"><button type="button" class="s-btn is-small is-primary" data-ics>${esc(t("oDownC"))}</button></div></article></div><div id="sheet"></div>`;
    sheet();
  }
  function sheet(scroll = false) {
    const ok = shown && (!DOCS[shown].options || DOCS[shown].options().length);
    if (!ok) { shown = ""; $("sheet").innerHTML = ""; return; }
    const doc = written(shown);
    $("sheet").innerHTML = `<div id="sheet-head"><h2 style="margin:0">${esc(t("preview"))}</h2><button type="button" class="s-btn is-small" data-show="${shown}">${esc(t("hide"))}</button></div><div class="sheet" lang="${doc.lang || ctx.lang}">${toHtml(doc.blocks)}</div>`;
    if (scroll) $("sheet").scrollIntoView({ block: "start" });
  }

  // ---- Excel: everything in one workbook; the Answers sheet has the template's own headers, so it loads back
  function excel() {
    const rows = ctx.results(), yn = (v) => (v === "Yes" ? t("yes") : v === "No" ? t("no") : ""), names = (a) => a.map((x) => x.s.system).join(", "), sheetName = (en, it) => L(en, it);
    const head = ["system", "supplier", "vendor", ...cfg.countries.map((c) => `in_${c.toLowerCase()}`), "applicants", "infers_emotions", "medical_or_safety", "annex_iii", "profiling", "art6_3_condition", "interacts", "decides_about_people", "fully_automated", "monitors_workers", "controls_input_data", "on_market_before", "since", "purpose", "data", "output", "decider", "overseer", "people"];
    const items = ctx.plan.items();
    return writeXlsx([
      { name: sheetName("Register", "Registro"), rows: [[t("hSystem"), t("hClass"), t("hRole"), t("qCountries"), t("dVendor"), t("hWhy")], ...rows.map(({ s, r, open }) => [s.system, r ? ctx.className(r.class) : t("sOpen"), r ? ctx.role(r.role) : "", ctx.places(s).map(ctx.country).join(", "), s.supplier === "In-house" ? t("supplierI") : s.vendor, r ? ctx.why(s) : `${open.length}`])], widths: [36, 24, 24, 34, 24, 100] },
      { name: sheetName("Plan", "Piano"), rows: [[L("Duty", "Obbligo"), t("nSource"), t("qCountries"), L("Applies from", "Si applica dal"), t("hSystem"), t("pOwner"), t("pDue"), L("Status", "Stato"), t("pEvidence")], ...items.map((x) => [x.name, x.source, x.country ? ctx.country(x.country) : "", x.from || t("today"), names(x.which), x.p.owner, x.p.due, x.p.out && x.p.reason ? `${t(STATE[x.state])}: ${x.p.reason}` : `${t(STATE[x.state])} (${x.done}/${x.which.length})`, x.p.evidence])], widths: [60, 40, 14, 16, 60, 22, 14, 30, 40] },
      { name: sheetName("Countries", "Paesi"), rows: [[L("Country", "Paese"), L("Rule", "Regola"), t("nMore"), t("nWhen"), t("hSystem"), L("Employees", "Dipendenti"), L("Owed", "Dovuta"), t("nSource")], ...cfg.worker_rules.flatMap((r) => { const w = ctx.complete().filter((x) => x.r.rules.includes(r.key)), x = ctx.rule(r), on = reaches(r, ctx.staff(r.country)); return w.length ? [[ctx.country(r.country), x.name, x.what, x.timing, names(w), ctx.staff(r.country) ?? "", on === null ? t("nFrom", { k: r.min_staff }) : on ? t("yes") : t("nBelow", { k: r.min_staff }), ctx.law(r.source)]] : []; })], widths: [14, 50, 80, 40, 50, 12, 30, 40] },
      { name: sheetName("Supplier questions", "Domande ai fornitori"), rows: [[t("hSystem"), t("dVendor"), "#", L("Question", "Domanda"), L("Basis", "Base"), L("Answer", "Risposta")], ...ctx.complete().flatMap((x) => x.r.questions.map((k, i) => { const q = cfg.vendor_questions.find((y) => y.key === k); return [x.s.system, x.s.vendor, i + 1, ctx.question(q).text, q.article, ""]; }))], widths: [34, 24, 5, 90, 30, 50] },
      { name: sheetName("Training", "Formazione"), rows: [[L("Module", "Modulo"), L("For whom", "Per chi"), L("Covers", "Contenuti"), t("hSystem")], ...desk().modules.map((m) => [m.name, m.who, m.covers, m.systems.join(", ")])], widths: [34, 40, 80, 60] },
      { name: sheetName("Changes", "Modifiche"), rows: [[L("Change", "Modifica"), t("hPlanned"), L("Effect", "Effetto")], ...ctx.state.changes.map((h) => { const o = ctx.changesView.read(h); return o ? [`${ctx.state.systems.find((s) => s.id === h.system).system}: ${h.note || t(`ch_${h.type}`)}`, h.planned, ctx.changesView.label(o)] : []; })], widths: [70, 14, 80] },
      { name: sheetName("Requests", "Richieste"), rows: [[t("gWho"), t("gOn"), t("hSystem"), t("gDecision"), t("gAnswerBy"), t("gAnswered")], ...ctx.state.requests.map((q) => [q.person, q.received, ctx.state.systems.find((s) => s.id === q.system)?.system, q.decision, monthAfter(q.received), yn(q.done ? "Yes" : "No")])], widths: [18, 14, 34, 60, 14, 12] },
      { name: sheetName("Incidents", "Incidenti"), rows: [[t("hSystem"), t("gFound"), t("gWhat"), t("gSerious"), t("gSuspended"), t("gSupplierTold"), t("gAuthorityTold"), t("gClosed")], ...ctx.state.incidents.map((q) => [ctx.state.systems.find((s) => s.id === q.system)?.system, q.found, q.what, yn(q.risk ? "Yes" : "No"), q.suspended, q.supplier, q.authority, yn(q.closed ? "Yes" : "No")])], widths: [34, 14, 70, 16, 14, 18, 18, 10] },
      { name: sheetName("Answers", "Risposte"), rows: [head, ...rows.map(({ s }) => head.map((k) => s[k] ?? ""))], widths: head.map((k) => (["system", "purpose", "data", "output"].includes(k) ? 36 : 16)) },
      { name: sheetName("About", "Informazioni"), rows: [[L("About", "Informazioni"), ""], [L("Date", "Data"), ctx.today], [t("sDeployer"), t(["dPrivate", "dPublic", "dService"][cfg.deployer_types.indexOf(ctx.state.company.deployer)])], [t("footer"), ""], [t("footerIt"), ""], [t("method"), "https://github.com/D0M3N1C0X/ai-act-hr-readiness-kit/blob/main/docs/method.md"]], widths: [100, 80] },
    ]);
  }
  function calendar() {
    const rows = ctx.complete(), D = cfg.dates, high = rows.some((x) => x.r.class === HIGH_RISK), ev = [];
    if (high) ev.push({ id: "annex-iii", date: D.annex_iii, title: L("AI Act: the high-risk duties start", "AI Act: partono gli obblighi da alto rischio"), note: t("w2027") });
    if (high && ctx.state.company.deployer === "Public body") ev.push({ id: "public-legacy", date: D.public_legacy, title: L("AI Act: public bodies' older systems", "AI Act: sistemi già in uso degli enti pubblici"), note: t("w2030") });
    for (const x of ctx.plan.items()) if (x.p.due && !x.closed) ev.push({ id: `plan-${x.key}`, date: x.p.due, title: x.name, note: [x.p.owner, x.source, x.which.map((w) => w.s.system).join(", ")].filter(Boolean).join("\n") });
    ctx.state.requests.forEach((q, i) => { if (!q.done) ev.push({ id: `request-${i}-${q.received}`, date: monthAfter(q.received), title: `${t("gAsk")}: ${t("gAnswerBy").toLowerCase()}`, note: q.person }); });
    ctx.state.changes.forEach((h, i) => { const o = ctx.changesView.read(h); if (o) ev.push({ id: `change-${i}-${h.planned}`, date: h.planned, title: `${ctx.state.systems.find((s) => s.id === h.system).system}: ${t(`ch_${h.type}`)}`, note: ctx.changesView.label(o) }); });
    if (!ev.length) ev.push({ id: "annex-iii", date: D.annex_iii, title: L("AI Act: the high-risk duties start", "AI Act: partono gli obblighi da alto rischio"), note: "" });
    ctx.download(writeIcs(ev, new Date().toISOString().replace(/[-:]|\.\d+/g, "")), `ai-act_${ctx.today}.ics`, "text/calendar");
  }
  ctx.calendar = calendar;
  ctx.letter = (q) => { const s = ctx.state.systems.find((x) => x.id === q.system); save(reply(desk(), q, s, monthAfter(q.received)), q.person); };

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.word) { const k = b.dataset.word, id = subject(k), s = ctx.state.systems.find((x) => x.id === id); save(written(k), s ? s.system : ""); }
    if (b.dataset.show) { shown = shown === b.dataset.show ? "" : b.dataset.show; const k = b.dataset.show; root.querySelectorAll("[data-show]").forEach((x) => { const on = x.dataset.show === shown; x.textContent = t(on ? "hide" : "preview"); if (x.closest(".doc")) x.setAttribute("aria-expanded", on); }); sheet(true); if (!shown) root.querySelector(`.doc [data-show="${k}"]`)?.focus(); }
    if ("excel" in b.dataset) ctx.download(excel(), `${L("ai-act-register", "registro-ai-act")}_${ctx.today}.xlsx`, XLSX);
    if ("ics" in b.dataset) calendar();
  });
  root.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.pick) { picked[el.dataset.pick] = el.value; if (shown === el.dataset.pick) sheet(); }
    if (el.dataset.c) { ctx.state.company[el.dataset.c] = el.value.trim(); ctx.changed(false); if (shown) sheet(); }
  });
  return { render, reset() { picked = {}; shown = ""; } };
}
