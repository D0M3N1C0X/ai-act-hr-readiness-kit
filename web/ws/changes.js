// "Changes": the question to ask before a release or a new use goes live. engine.readChange gives the answer.
import { readChange, HIGH_RISK, PROHIBITED } from "../engine.js";

const TEXT = { "Prohibited from day one": ["oProhibited", "is-stop"], "No: the system is not high-risk": ["oNotHigh", "is-min"], "Already: the rules apply from 2 December 2027": ["oAlready", "is-hi"],
  "No: the grace period continues": ["oContinues", "is-min"], "No: made before 2 December 2027, the grace period continues": ["oBefore", "is-min"], Yes: ["oYes", "is-hi"], "Likely: assess before release": ["oLikely", "is-der"] };

export function changes(ctx) {
  const { $, t, esc, cfg } = ctx, root = $("v-changes");
  let d = { system: "", type: "", made_by: "Supplier", planned: "", note: "" };
  const of = (id) => ctx.complete().find((x) => x.s.id === id);
  const read = (h) => { const x = of(h.system); return x && h.type && h.planned ? readChange({ type: h.type, made_by: h.made_by, planned: h.planned, class: x.r.class, in_house: x.r.role !== "Deployer", legacy: x.s.on_market_before === "Yes" }, cfg) : null; };
  // the kinds that make sense: a new purpose for a high-risk system, or a system that becomes one
  const kinds = (id) => { const high = of(id)?.r.class === HIGH_RISK; return Object.keys(cfg.change_types).filter((k) => (k === "new_purpose" ? high : k === "repurpose_to_high_risk" ? !high : true)); };

  function steps(h, o) {
    const x = of(h.system), out = [];
    if (o.provider === "Yes") out.push(t("hProvider"));
    if (o.provider === "Already" && o.from) out.push(t("hAlready"));
    if (o.outcome.startsWith("Likely")) out.push(t("hAskSup"));
    if (h.type === "rollout") out.push(t("hRollout"));
    if (h.type === "repurpose_to_high_risk") out.push(t("hRedo"));
    if (["architecture", "new_inputs", "new_purpose", "employer_retrain", "repurpose_to_high_risk"].includes(h.type)) { out.push(t("hTell")); if (ctx.places(x.s).includes("IT") && x.s.applicants === "No") out.push(t("hTellIt")); }
    return out;
  }
  function outcome(h) {
    const o = read(h);
    if (!o) return "";
    const [key, css] = TEXT[o.outcome], more = steps(h, o);
    return `<div class="outcome ${css}"><h3>${esc(t(key))}</h3>${o.from && css !== "is-stop" ? `<p style="margin:4px 0 0">${esc(t("hFrom", { d: ctx.date(o.from) }))}</p>` : ""}${more.length ? `<ul>${more.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<p class="note" style="margin:10px 0 0">${esc(t("hBasis"))}: ${esc(ctx.basis(h.type))}. ${esc(t("hNoGrace"))}</p></div>`;
  }
  function render() {
    const rows = ctx.complete().filter((x) => x.r.class !== PROHIBITED);
    if (!rows.some((x) => x.s.id === d.system)) d = { ...d, system: "", type: "" };
    const opt = (v, label, now) => `<option value="${esc(v)}" ${v === now ? "selected" : ""}>${esc(label)}</option>`;
    root.innerHTML = `<div class="head"><h1>${esc(t("hTitle"))}</h1><p>${esc(t("hLead"))}</p></div>
      <section class="s-card"><h2>${esc(t("hAsk"))}</h2><form id="change-form" novalidate><div class="s-fields">
        <div class="s-field"><label for="h-system">${esc(t("hWhich"))}</label><select id="h-system" name="system">${opt("", t("choose"), d.system)}${rows.map((x) => opt(x.s.id, x.s.system, d.system)).join("")}</select></div>
        <div class="s-field"><label for="h-type">${esc(t("hKind"))}</label><select id="h-type" name="type" ${d.system ? "" : "disabled"}>${opt("", t("choose"), d.type)}${kinds(d.system).map((k) => opt(k, t(`ch_${k}`), d.type)).join("")}</select></div>
        <div class="s-field"><label for="h-by">${esc(t("hBy"))}</label><select id="h-by" name="made_by">${opt("Supplier", t("bySupplier"), d.made_by)}${opt("Employer", t("byEmployer"), d.made_by)}</select></div>
        <div class="s-field"><label for="h-planned">${esc(t("hPlanned"))}</label><input type="date" id="h-planned" name="planned" value="${esc(d.planned)}"></div>
        <div class="s-field is-wide"><label for="h-note">${esc(t("hNote"))}</label><input id="h-note" name="note" maxlength="500" value="${esc(d.note)}" placeholder="${esc(t("hNotePh"))}" autocomplete="off"></div></div>
        <div id="change-outcome" role="status">${outcome(d)}</div>
        <div class="s-msg is-error" id="change-error" role="alert"></div>
        <div class="s-actions"><button type="submit" class="s-btn is-primary">${esc(t("hGo"))}</button></div></form></section>
      ${ctx.state.changes.length ? `<section class="s-card"><h2>${esc(t("hList"))}</h2><ul class="log" style="margin-top:8px">${ctx.state.changes.map((h, i) => { const o = read(h); if (!o) return ""; const [key, css] = TEXT[o.outcome];
        return `<li><header><span>${esc(of(h.system).s.system)}</span><span class="cls ${css}">${esc(t(key))}</span><span class="push"><button type="button" class="s-btn is-small" data-drop="${i}">${esc(t("remove"))}</button></span></header><p>${esc(t(`ch_${h.type}`))} · ${esc(ctx.date(h.planned))} · ${esc(t(h.made_by === "Employer" ? "byEmployer" : "bySupplier"))}${h.note ? ` · ${esc(h.note)}` : ""}</p>${o.provider === "Yes" ? `<p>${esc(t("hProvider"))}</p>` : ""}</li>`; }).join("")}</ul></section>` : ""}`;
  }
  root.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.name) return;
    d[el.name] = el.value.trim();
    if (el.name === "system") {
      if (!kinds(d.system).includes(d.type)) d.type = "";
      if (of(d.system)?.s.supplier === "In-house") d.made_by = "Employer";
    }
    if (el.name === "type" && ["employer_retrain", "repurpose_to_high_risk"].includes(d.type)) d.made_by = "Employer";
    if (["system", "type"].includes(el.name)) { render(); $(`h-${el.name}`).focus(); } else $("change-outcome").innerHTML = outcome(d);
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const box = $("change-error"), ok = Boolean(read(d));
    box.textContent = ok ? "" : t("hNeed"); box.classList.toggle("is-shown", !ok);
    if (!ok) return;
    ctx.state.changes.push({ ...d });
    d = { system: "", type: "", made_by: "Supplier", planned: "", note: "" };
    ctx.changed();
  });
  root.addEventListener("click", (e) => { const b = e.target.closest("[data-drop]"); if (b) { ctx.state.changes.splice(Number(b.dataset.drop), 1); ctx.changed(); } });
  return { render, read, label: (o) => t(TEXT[o.outcome][0]) };
}
