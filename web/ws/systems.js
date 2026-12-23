// "Systems": the company, the list, and the questions for one system. Loading a list lives here too: a cell the tool
// does not understand stops the load with every such cell named, and an empty one stays a question to answer.
import { yesNo, annex, condition63, missing, possibleClasses, settle } from "../engine.js";
import { readTable, parseCsv, matchColumns, normalise } from "../design/table.js";
import { CATALOGUE, GROUPS } from "../catalogue.js";
import { SAMPLE, speak } from "../sample.js";

const YN = ["infers_emotions", "medical_or_safety", "profiling", "interacts", "decides_about_people", "fully_automated", "monitors_workers", "controls_input_data", "on_market_before", "applicants"];
export const DETAILS = ["vendor", "since", "purpose", "data", "output", "decider", "overseer", "people"];
// every answer with the values it can take; "" is a question still open
export const ANSWERS = (cfg) => ({ supplier: ["Vendor", "In-house"], annex_iii: ["None", "4(a)", "4(b)"], art6_3_condition: ["None", "(a)", "(b)", "(c)", "(d)"],
  ...Object.fromEntries(YN.map((k) => [k, ["Yes", "No"]])), ...Object.fromEntries(cfg.countries.map((c) => [`in_${c.toLowerCase()}`, ["Yes", "No"]])) });
const LABEL = { system: "fName", supplier: "qSupplier", countries: "qCountries", applicants: "qApplicants", infers_emotions: "qEmotions", medical_or_safety: "qMedical", annex_iii: "qArea", profiling: "qProfiling",
  art6_3_condition: "qCondition", interacts: "qInteracts", decides_about_people: "qDecides", fully_automated: "qAuto", monitors_workers: "qMonitors", controls_input_data: "qInput", on_market_before: "qMarket", to_confirm: "fConfirm" };

const COLUMNS = (cfg) => [
  ["system", ["ai system", "system name", "name", "sistema", "nome", "nome del sistema", "sistema di ai", "tool", "strumento"]],
  ["supplier", ["vendor or in-house", "made by", "chi lo ha realizzato", "chi l'ha realizzato?", "who made it?"]],
  ["vendor", ["supplier name", "supplier's name", "vendor name", "fornitore", "nome del fornitore"]],
  ["places", ["countries", "country", "paesi", "paese", "used in", "where is it used?", "dove si usa?"]],
  ...cfg.countries.map((c) => [`in_${c.toLowerCase()}`, [`used in ${c}`, `usato in ${c}`, c, cfg.country_names[c]]]),
  ["applicants", ["used on applicants", "applicants only", "candidati", "solo candidati"]],
  ["infers_emotions", ["infers emotions", "emozioni", "emotion recognition", "riconosce emozioni"]],
  ["medical_or_safety", ["for medical or safety reasons", "motivi medici o di sicurezza"]],
  ["annex_iii", ["annex iii point 4", "allegato iii"]], ["profiling", ["profiles people", "profilazione"]],
  ["art6_3_condition", ["art. 6(3) condition", "article 6(3)", "condizione art. 6(3)"]], ["interacts", ["talks to people", "chatbot", "interagisce"]],
  ["decides_about_people", ["decides or helps decide about people", "decisioni sulle persone"]], ["fully_automated", ["integralmente automatizzato"]],
  ["monitors_workers", ["monitoraggio"]], ["controls_input_data", ["employer controls the input data", "dati in ingresso"]],
  ["on_market_before", ["type and model on the market before 2 dec 2027", "on the market before", "già sul mercato"]],
  ["since", ["in use since", "in uso dal"]], ["purpose", ["scopo", "finalità"]], ["data", ["data used", "dati usati"]], ["output", ["risultato"]],
  ["decider", ["who decides", "chi decide"]], ["overseer", ["chi sorveglia"]], ["people", ["people affected", "persone coinvolte"]],
].map(([key, aliases]) => ({ key, required: key === "system", aliases }));

export function systems(ctx) {
  const { $, t, esc, cfg } = ctx, KEYS = ANSWERS(cfg);
  const inKey = (c) => `in_${c.toLowerCase()}`;
  const blank = () => ({ id: "", system: "", kind: "", to_confirm: false, suggested: [], ...Object.fromEntries([...Object.keys(KEYS), ...DETAILS].map((k) => [k, ""])) });
  let draft = null;     // the system being answered, a copy until it is saved

  // ---- the company
  function company() {
    const c = ctx.state.company, used = cfg.countries.filter((k) => c.countries.includes(k) || ctx.state.systems.some((s) => s[inKey(k)] === "Yes"));
    const types = ["dPrivate", "dPublic", "dService"];
    $("company-form").innerHTML = `<div class="s-field" style="max-width:420px"><label for="deployer">${esc(t("sDeployer"))}</label><select id="deployer">${cfg.deployer_types.map((d, i) => `<option value="${esc(d)}" ${d === c.deployer ? "selected" : ""}>${esc(t(types[i]))}</option>`).join("")}</select></div>
      <p class="field-h" id="h-places">${esc(t("sCountries"))}</p><p class="s-why">${esc(t("sStaffH"))}</p>
      <div class="places" role="group" aria-labelledby="h-places">${cfg.countries.map((k) => `<div class="place"><label><input type="checkbox" data-place="${k}" ${used.includes(k) ? "checked" : ""}>${esc(ctx.country(k))}</label>${
        used.includes(k) ? `<input type="number" min="0" step="1" inputmode="numeric" data-staff="${k}" value="${c.staff[k] ?? ""}" placeholder="${esc(t("sStaff"))}" aria-label="${esc(t("sStaffIn", { c: ctx.country(k) }))}">` : ""}</div>`).join("")}</div>`;
  }
  $("company-form").addEventListener("change", (e) => {
    const c = ctx.state.company, el = e.target;
    if (el.id === "deployer") c.deployer = el.value;
    if (el.dataset.place) {
      const k = el.dataset.place, inUse = ctx.state.systems.some((s) => s[inKey(k)] === "Yes");
      c.countries = el.checked || inUse ? [...new Set([...c.countries, k])] : c.countries.filter((x) => x !== k);
      if (!c.countries.includes(k)) delete c.staff[k];
      company();
      document.querySelector(el.checked ? `[data-staff="${k}"]` : `[data-place="${k}"]`)?.focus();
    }
    if (el.dataset.staff) { const n = Number(el.value); if (el.value !== "" && Number.isInteger(n) && n >= 0) c.staff[el.dataset.staff] = n; else { delete c.staff[el.dataset.staff]; el.value = ""; } }
    ctx.changed(false);
  });

  // ---- the list
  const lacking = (open) => t("sMissing", { x: open.slice(0, 2).map((k) => `«${t(LABEL[k])}»`).join(", ") + (open.length > 2 ? `, +${open.length - 2}` : "") });
  function list() {
    const rows = ctx.results();
    $("system-list").innerHTML = (ctx.state.sample ? `<p class="info">${esc(t("sSampleOn"))}</p>` : "") + (rows.length ? `<ul class="sys">${rows.map(({ s, open, r }) =>
      `<li><span class="n">${esc(s.system || "—")}${open.length ? `<small>${esc(lacking(open))}</small>` : `<small>${esc(ctx.places(s).map(ctx.country).join(", "))}</small>`}</span>${ctx.badge(r?.class)}
        <span class="act"><button type="button" class="s-btn is-small" data-edit="${s.id}" aria-label="${esc(`${t("edit")}: ${s.system}`)}">${esc(t("edit"))}</button><button type="button" class="s-btn is-small" data-drop="${s.id}" aria-label="${esc(`${t("remove")}: ${s.system}`)}">${esc(t("remove"))}</button></span></li>`).join("")}</ul>`
      : `<p class="note">${esc(t("sEmpty"))}</p>`);
  }
  $("system-list").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.dataset.edit) edit(b.dataset.edit);
    if (b?.dataset.drop) {
      const id = b.dataset.drop, st = ctx.state;
      st.systems = st.systems.filter((s) => s.id !== id);
      for (const p of Object.values(st.plan)) p.done = p.done.filter((x) => x !== id);
      for (const k of ["changes", "requests", "incidents"]) st[k] = st[k].filter((x) => x.system !== id);
      if (!st.systems.length) st.sample = false;
      ctx.changed();
    }
  });
  $("add").addEventListener("click", () => { draft = blank(); draft.picking = true; form(true); });
  $("sample").addEventListener("click", async () => {
    try {
      const csv = await fetch("ai_systems.csv").then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); });
      const next = ctx.EMPTY();
      next.sample = true; next.next = 13;
      next.systems = parseCsv(csv).rows.map((r, i) => ({ ...blank(), ...Object.fromEntries(Object.keys(KEYS).map((k) => [k, r[k] ?? ""])), id: `S${i + 1}`, ...SAMPLE[i][ctx.lang] }));
      next.company.countries = Object.keys(cfg.entities);
      for (const h of cfg.headcount) next.company.staff[h.country] = (next.company.staff[h.country] || 0) + h.workers;
      ctx.setState(next); $("company").value = "";
      ctx.message(""); ctx.go("systems"); ctx.changed();
    } catch (e) { ctx.message(t("eFile", { f: "ai_systems.csv", e: e.message })); }
  });

  // ---- a list from a file
  const FILE_ERRORS = [[/old \.xls/, "è nel vecchio formato .xls: salvalo come .xlsx o CSV"], [/password-protected/, "è protetto da password: togli la protezione e riprova"], [/hidden worksheet/, "i dati sono in un foglio nascosto: rendilo visibile e riprova"],
    [/multiple worksheets/, "più fogli hanno le stesse colonne: lascia solo quello da caricare"], [/empty workbook/, "è vuoto"], [/duplicate or ambiguous/, "due colonne hanno lo stesso nome"], [/damaged|unsupported|ZIP64|multi-disk|not a/i, "sembra danneggiato o non è un file Excel"]];
  const reason = (m) => (ctx.isIt ? FILE_ERRORS.find(([re]) => re.test(m))?.[1] || m : m);
  const placeOf = (word) => cfg.countries.find((c) => [c, cfg.country_names[c], ...COUNTRY_WORDS[c]].some((n) => normalise(n) === normalise(word)));
  async function load(file) {
    const table = await readTable(file, { fields: COLUMNS(cfg) });
    const { mapping, missing: absent, ambiguous } = matchColumns(table.headers, COLUMNS(cfg));
    const [twice] = Object.entries(ambiguous);
    if (twice) throw new Error(t("eColumns", { c: LABEL[twice[0]] ? t(LABEL[twice[0]]) : twice[0], x: twice[1].join(", ") }));
    if (absent.length) throw new Error(t("eNoName"));
    const bad = [], out = [], fresh = ctx.state.sample ? 1 : ctx.state.next;
    table.rows.forEach((row, i) => {
      const name = String(row[mapping.system] ?? "").trim();
      const s = { ...blank(), system: name.slice(0, 200) };
      for (const [k, h] of Object.entries(mapping)) {
        const v = String(row[h] ?? "").trim();
        let x = v;
        if (k === "system") continue;
        if (k === "places") {
          for (const word of v.split(/[,;/+]| and | e /).map((w) => w.trim()).filter(Boolean)) { const c = placeOf(word); if (c) s[inKey(c)] = "Yes"; else bad.push([table.lines[i], h, word]); }
          continue;
        }
        if (YN.includes(k) || k.startsWith("in_")) x = yesNo(v);
        else if (k === "annex_iii") x = annex(v);
        else if (k === "art6_3_condition") x = condition63(v);
        else if (k === "supplier") {
          const w = normalise(v);
          x = !w ? "" : /in_?house|intern|nostr|own|noi/.test(w) ? "In-house" : "Vendor";
          if (x === "Vendor" && !["vendor", "supplier", "fornitore", "un_fornitore", "a_supplier"].includes(w) && !s.vendor) s.vendor = v;
        }
        if (x === null) bad.push([table.lines[i], h, v]); else if (x !== "" || !s[k]) s[k] = x;
      }
      if (name) out.push(s);
      else if (Object.values(row).some((v) => String(v).trim())) bad.push([table.lines[i], mapping.system, "—"]);
    });
    if (bad.length) { const e = new Error(); e.cells = bad; throw e; }
    if (!out.length) throw new Error(t("eNoRows"));
    ctx.leaveSample();
    out.forEach((s, i) => { s.id = `S${fresh + i}`; });
    const st = ctx.state;
    st.next = fresh + out.length;
    st.systems.push(...out);
    st.company.countries = cfg.countries.filter((c) => st.company.countries.includes(c) || out.some((s) => s[inKey(c)] === "Yes"));
    ctx.changed();
    const open = out.filter((s) => missing(s, cfg.countries).length).length;
    ctx.message(`${t("loaded", { n: out.length, f: file.name })}${open ? ` ${t("loadedOpen", { n: open })}` : ""}`, "info");
  }
  $("load").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { await load(f); }
    catch (err) {
      ctx.message(err.cells ? `${t("eRows", { n: err.cells.length, f: f.name })} ${err.cells.slice(0, 8).map(([r, c, v]) => t("eRow", { r, c, v })).join("; ")}${err.cells.length > 8 ? `; ${t("eMore", { n: err.cells.length - 8 })}` : ""}.`
        : t("eFile", { f: f.name, e: reason(err.message) }));
    } finally { e.target.value = ""; }
  });

  // ---- the questions for one system
  const box = $("system-form");
  const hint = (k) => (draft.suggested.includes(k) && draft.to_confirm ? `<span class="hint">${esc(t("fHint"))}</span>` : "");
  const radio = (name, value, label, small = "") => `<label><input type="radio" name="${name}" value="${esc(value)}" ${draft[name] === value ? "checked" : ""}><span>${esc(label)}${small ? `<small>${esc(small)}</small>` : ""}</span></label>`;
  const q = (name, key, inner, help = "", row = true) => `<fieldset class="q" data-q="${name}"><legend>${esc(t(key))}</legend>${help ? `<p class="s-why">${esc(t(help))}</p>` : ""}${hint(name)}<div class="opts ${row ? "row" : ""}">${inner}</div></fieldset>`;
  const yn = (name, key, help = "") => q(name, key, radio(name, "Yes", t("yes")) + radio(name, "No", t("no")), help);
  const field = (k, key, ph = "", type = "text", wide = false) => `<div class="s-field ${wide ? "is-wide" : ""}"><label for="d-${k}">${esc(t(key))}</label><input id="d-${k}" data-d="${k}" type="${type}" maxlength="500" value="${esc(draft[k])}" ${ph ? `placeholder="${esc(t(ph))}"` : ""} autocomplete="off"></div>`;
  const cap = (s) => s.replace(/^./, (x) => x.toUpperCase());

  function picker() {
    return `<section class="s-card"><h2>${esc(t("fWhat"))}</h2><p class="s-sub">${esc(t("fWhatD"))}</p><div class="kinds">${GROUPS.map(([g, en, it]) =>
      `<div><h3>${esc(ctx.isIt ? it : en)}</h3>${CATALOGUE.filter((c) => c.group === g).map((c) => `<button type="button" data-kind="${c.id}">${esc(c.name[ctx.lang])}</button>`).join("")}</div>`).join("")}</div>
      <div class="s-actions"><button type="button" class="s-btn" data-kind="">${esc(t("fOther"))}</button><button type="button" class="s-btn is-quiet" data-cancel>${esc(t("cancel"))}</button></div></section>`;
  }
  function form(top = false) {
    $("intro").hidden = true; box.hidden = false;
    if (draft.picking) box.innerHTML = picker();
    else {
      const near = cfg.countries.filter((c) => ctx.state.company.countries.includes(c) || draft[inKey(c)] === "Yes"), others = cfg.countries.filter((c) => !near.includes(c));
      box.innerHTML = `<div class="head"><h1>${esc(draft.id ? t("fEdit", { n: draft.system }) : t("fNew"))}</h1></div>
      <section class="s-card"><h2>${esc(t("gIs"))}</h2>
        <div class="s-field"><label for="d-system">${esc(t("fName"))}</label><input id="d-system" data-d="system" maxlength="200" value="${esc(draft.system)}" placeholder="${esc(t("fNamePh"))}" autocomplete="off"></div>
        ${q("supplier", "qSupplier", radio("supplier", "Vendor", t("supplierV")) + radio("supplier", "In-house", t("supplierI")))}
        ${q("countries", "qCountries", [...near, ...others].map((c) => `<label><input type="checkbox" name="${inKey(c)}" ${draft[inKey(c)] === "Yes" ? "checked" : ""}><span>${esc(ctx.country(c))}</span></label>`).join(""))}
        ${q("applicants", "qApplicants", radio("applicants", "Yes", t("onApplicants")) + radio("applicants", "No", t("onStaff")))}
      </section>
      <section class="s-card"><h2>${esc(t("gDoes"))}</h2>
        ${yn("infers_emotions", "qEmotions", "qEmotionsH")}${yn("medical_or_safety", "qMedical", "qMedicalH")}
        ${q("annex_iii", "qArea", radio("annex_iii", "4(a)", t("a4a"), t("a4aH")) + radio("annex_iii", "4(b)", t("a4b"), t("a4bH")) + radio("annex_iii", "None", t("aNone"), t("aNoneH")), "", false)}
        ${yn("profiling", "qProfiling", "qProfilingH")}
        ${q("art6_3_condition", "qCondition", ["a", "b", "c", "d"].map((c) => radio("art6_3_condition", `(${c})`, cap(t(`cond_${c}`)))).join("") + radio("art6_3_condition", "None", t("cNone")), "", false)}
        ${yn("decides_about_people", "qDecides", "qDecidesH")}
      </section>
      <section class="s-card" data-q="how"><h2>${esc(t("gHow"))}</h2>
        ${yn("interacts", "qInteracts", "qInteractsH")}${yn("fully_automated", "qAuto", "qAutoH")}${yn("monitors_workers", "qMonitors", "qMonitorsH")}${yn("controls_input_data", "qInput", "qInputH")}${yn("on_market_before", "qMarket", "qMarketH")}
      </section>
      <section class="s-card"><h2>${esc(t("gDocs"))}</h2><p class="s-sub">${esc(t("gDocsD"))}</p><div class="s-fields">
        ${field("vendor", "dVendor")}${field("since", "dSince", "", "date")}${field("people", "dPeople")}${field("purpose", "dPurpose", "dPurposePh", "text", true)}${field("data", "dData", "dDataPh", "text", true)}${field("output", "dOutput", "dOutputPh", "text", true)}${field("decider", "dDecider", "dDeciderPh")}${field("overseer", "dOverseer")}</div>
        ${draft.suggested.length ? `<label class="confirm"><input type="checkbox" data-confirm ${draft.to_confirm ? "" : "checked"}><span>${esc(t("fConfirm"))}<small>${esc(t("fConfirmH"))}</small></span></label>` : ""}
      </section>
      <div class="verdict" id="verdict" role="status"><div><span class="s-why">${esc(t("fLive"))}</span><div id="v-class"></div><p id="v-why"></p></div>
        <div class="s-actions"><button type="button" class="s-btn" data-cancel>${esc(t("cancel"))}</button><button type="submit" class="s-btn is-primary">${esc(t("fSave"))}</button></div></div>`;
      live();
    }
    if (top) { scrollTo({ top: 0 }); box.querySelector("button, input")?.focus({ preventScroll: true }); }
  }
  // the questions that only matter after an earlier answer, and the class so far
  function live() {
    const show = (k, on) => { box.querySelector(`[data-q="${k}"]`).hidden = !on; };
    const banned = draft.infers_emotions === "Yes" && draft.medical_or_safety === "No", area = draft.annex_iii && draft.annex_iii !== "None";
    show("medical_or_safety", draft.infers_emotions === "Yes");
    show("annex_iii", !banned); show("how", !banned); show("decides_about_people", !banned);
    show("profiling", !banned && area); show("art6_3_condition", !banned && area && draft.profiling === "No");
    const options = possibleClasses(settle(draft)), one = options.length === 1 ? options[0] : null;
    $("verdict").className = `verdict ${ctx.css(one)}`;
    $("v-class").innerHTML = one ? ctx.badge(one) : `<span class="cls is-open">${esc(t("fUndecided"))}</span>`;
    $("v-why").textContent = ctx.why(draft);
  }
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if ("cancel" in b.dataset) return close(true);
    if (b.dataset.kind === undefined) return;
    const kind = CATALOGUE.find((c) => c.id === b.dataset.kind);
    delete draft.picking;
    if (kind) Object.assign(draft, kind.answers, { kind: kind.id, system: kind.name[ctx.lang], suggested: Object.keys(kind.answers), to_confirm: true });
    const where = ctx.state.sample ? [] : ctx.state.company.countries;
    if (where.length === 1) draft[inKey(where[0])] = "Yes";
    form(true);
  });
  box.addEventListener("input", (e) => { if (e.target.dataset.d) draft[e.target.dataset.d] = e.target.value; });
  box.addEventListener("change", (e) => {
    const el = e.target;
    if (el.type === "radio") { draft[el.name] = el.value; draft.suggested = draft.suggested.filter((k) => k !== el.name); el.closest(".q").querySelector(".hint")?.remove(); }
    else if (el.name?.startsWith("in_")) draft[el.name] = el.checked ? "Yes" : "No";
    else if ("confirm" in el.dataset) { draft.to_confirm = !el.checked; box.querySelectorAll(".hint").forEach((h) => { h.hidden = el.checked; }); }
    if (!draft.picking) live();
  });
  box.addEventListener("submit", (e) => {
    e.preventDefault();
    draft.system = draft.system.trim();
    if (!draft.system) { ctx.message(t("fNeedName")); $("d-system").focus(); return; }
    if (!draft.id) ctx.leaveSample();
    const st = ctx.state, x = { ...draft };
    if (x.infers_emotions !== "Yes") x.medical_or_safety = "";
    if (!x.annex_iii || x.annex_iii === "None") { x.profiling = ""; x.art6_3_condition = ""; }
    if (x.profiling !== "No") x.art6_3_condition = "";
    if (!x.to_confirm) x.suggested = [];
    if (x.id) st.systems = st.systems.map((s) => (s.id === x.id ? x : s)); else { x.id = `S${st.next++}`; st.systems.push(x); }
    st.company.countries = cfg.countries.filter((c) => st.company.countries.includes(c) || x[inKey(c)] === "Yes");
    ctx.message("");
    close(true); ctx.changed();
  });
  function edit(id) { const s = ctx.state.systems.find((x) => x.id === id); if (s) { draft = structuredClone(s); form(true); } }
  function close(top = false) { draft = null; box.hidden = true; box.innerHTML = ""; $("intro").hidden = false; if (top) { scrollTo({ top: 0 }); $("add").focus({ preventScroll: true }); } }
  return { render() { list(); if (!$("company-form").contains(document.activeElement)) company(); }, edit, close, language() { if (ctx.state.sample) speak(ctx.state.systems, ctx.lang); company(); if (draft) form(); } };
}
const COUNTRY_WORDS = { IT: ["Italia"], PL: ["Polonia", "Polska"], DE: ["Germania", "Deutschland"], ES: ["Spagna", "España"], FR: ["Francia"], NL: ["Paesi Bassi", "Olanda", "Nederland", "The Netherlands"], IE: ["Irlanda", "Éire"], AT: ["Austria", "Österreich"], BE: ["Belgio", "België", "Belgique"] };
