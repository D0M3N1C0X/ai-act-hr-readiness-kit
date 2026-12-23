// "Plan": one card per duty, from the AI Act or a national rule, with a tick per system, a person, a date and the proof.
// A duty is done when every system it covers is ticked, so a system added later opens it again by itself.
import { reaches } from "../engine.js";

export function plan(ctx) {
  const { $, t, esc, cfg } = ctx, root = $("v-plan");
  let filter = "all";
  const get = (k) => ctx.state.plan[k] || { owner: "", due: "", evidence: "", out: false, reason: "", done: [] };

  function items() {
    const rows = ctx.complete(), out = [];
    for (const o of cfg.obligations) {
      const which = rows.filter((x) => x.r.obligations.includes(o.key));
      if (which.length) out.push({ key: o.key, country: "", now: o.from <= ctx.today, from: o.from, which, source: ctx.law(o.article), ...ctx.duty(o) });
    }
    for (const r of cfg.worker_rules) {
      const which = rows.filter((x) => x.r.rules.includes(r.key));
      if (which.length && reaches(r, ctx.staff(r.country)) !== false) { const x = ctx.rule(r); out.push({ key: r.key, country: r.country, now: true, from: "", which, source: ctx.law(r.source), name: x.name, who: "", evidence: "", timing: x.timing }); }
    }
    // the ban first, then by date
    return out.map((x) => { const p = get(x.key), done = x.which.filter((w) => p.done.includes(w.s.id)).length;
      const state = p.out ? (p.reason.trim() ? "out" : "reason") : done === x.which.length ? "done" : done || p.owner || p.due ? "doing" : "todo";
      return { ...x, p, done, state, closed: state === "done" || state === "out", late: !["done", "out"].includes(state) && Boolean(p.due) && p.due < ctx.today }; })
      .sort((a, b) => (b.key === "O02") - (a.key === "O02") || Number(b.now) - Number(a.now));
  }
  const progress = () => { const all = items(); return { all: all.length, done: all.filter((x) => x.closed).length }; };
  const STATE = { done: "pStDone", doing: "pStDoing", todo: "pStTodo", out: "pStOut", reason: "pStReason" };

  const card = (x) => `<article class="duty ${x.state === "done" ? "is-done" : x.state === "out" ? "is-out" : ""}" data-k="${x.key}">
    <header><h3>${esc(x.name)}</h3><span class="state ${x.late ? "is-late" : ""}">${esc(x.late ? t("pLate") : t(STATE[x.state]))}</span></header>
    <p class="src">${x.country ? `<b>${esc(ctx.country(x.country))}</b> · ` : ""}${esc(x.source)}${x.who ? ` · ${esc(x.who)}` : ""}</p>
    ${x.p.out ? `<div class="s-field" style="margin-top:12px"><label for="r-${x.key}">${esc(t("pReason"))}</label><input id="r-${x.key}" data-f="reason" maxlength="1000" value="${esc(x.p.reason)}"><small>${esc(t("pReasonH"))}</small></div>` : `
    <div class="ticks">${x.which.map((w) => `<label><input type="checkbox" data-sys="${w.s.id}" ${x.p.done.includes(w.s.id) ? "checked" : ""}>${esc(w.s.system)}</label>`).join("")}</div>
    <div class="who"><label>${esc(t("pOwner"))}<input data-f="owner" maxlength="200" value="${esc(x.p.owner)}" autocomplete="off"></label><label>${esc(t("pDue"))}<input type="date" data-f="due" value="${esc(x.p.due)}"></label><label>${esc(t("pEvidence"))}<input data-f="evidence" maxlength="1000" value="${esc(x.p.evidence)}" autocomplete="off"></label></div>`}
    <footer><span class="proof">${esc(x.evidence ? `${t("pProof")}: ${x.evidence}.` : `${t("nWhen")}: ${x.timing}.`)}</span><label><input type="checkbox" data-out ${x.p.out ? "checked" : ""}>${esc(t("pNotUs"))}</label></footer></article>`;

  function meter() {
    const p = progress();
    $("meter").innerHTML = `<span>${esc(t("pDone", { a: p.done, b: p.all }))}</span><span class="meter"><i style="width:${p.all ? (100 * p.done) / p.all : 0}%"></i></span>`;
  }
  function render() {
    const all = items();
    const shown = all.filter((x) => filter === "all" || (filter === "open" ? !x.closed : x.late)), part = (now) => shown.filter((x) => x.now === now);
    const block = (list, h, d) => (list.length ? `<div class="duties"><h2>${esc(t(h))}</h2><p>${esc(t(d))}</p>${list.map(card).join("")}</div>` : "");
    root.innerHTML = `<div class="head"><h1>${esc(t("pTitle"))}</h1><p>${esc(t("pLead"))}</p></div>` + (all.length ? `<div class="progress" id="meter"></div>
      <div class="tools"><div class="seg" role="group">${[["all", "pAll"], ["open", "pOpenOnly"], ["late", "pMine"]].map(([k, key]) => `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${esc(t(key))}</button>`).join("")}</div><button type="button" class="s-btn is-small" data-ics>${esc(t("pIcs"))}</button></div>
      ${block(part(true), "pNow", "pNowD")}${block(part(false), "pLater", "pLaterD")}${shown.length ? "" : `<p class="note">${esc(t("pNothing"))}</p>`}` : `<p class="note">${esc(t("pEmpty"))}</p>`);
    if (all.length) meter();
  }
  // redraw one card, keeping the person where they were typing
  function redraw(k) {
    const el = root.querySelector(`[data-k="${k}"]`), x = items().find((y) => y.key === k);
    if (!el || !x) return;
    const all = () => [...root.querySelectorAll(`[data-k="${k}"] input`)], i = all().indexOf(document.activeElement);
    el.outerHTML = card(x); meter();
    if (i >= 0) all()[i]?.focus({ preventScroll: true });
  }
  root.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filter]");
    if (f) { filter = f.dataset.filter; render(); root.querySelector(`[data-filter="${filter}"]`).focus(); }
    if (e.target.closest("[data-ics]")) ctx.calendar();
  });
  root.addEventListener("change", (e) => {
    const el = e.target, k = el.closest("[data-k]")?.dataset.k;
    if (!k) return;
    const p = (ctx.state.plan[k] ??= get(k));
    if (el.dataset.sys) p.done = el.checked ? [...new Set([...p.done, el.dataset.sys])] : p.done.filter((x) => x !== el.dataset.sys);
    else if (el.dataset.f) p[el.dataset.f] = el.value.trim();
    else if ("out" in el.dataset) p.out = el.checked;
    ctx.changed(false);
    // a click on the next field must land there: the redraw waits for the focus to move
    setTimeout(() => redraw(k));
  });
  return { render, items, progress, get };
}
