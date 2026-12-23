// "Registers": requests for an explanation, each with the date to answer by, and incidents, each with what is still owed
// to the supplier and the authority.

// One month from the day of receipt; when the next month is shorter, its last day (GDPR Art. 12(3), Reg. 1182/71 Art. 3).
export function monthAfter(iso) {
  const [y, m, d] = iso.split("-").map(Number), last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d, last))).toISOString().slice(0, 10);
}
export const owed = (q) => (q.risk && !q.closed ? ["suspended", "supplier", "authority"].filter((k) => !q[k]) : []);

export function registers(ctx) {
  const { $, t, esc } = ctx, root = $("v-registers"), STEP = { suspended: "gSuspended", supplier: "gSupplierTold", authority: "gAuthorityTold" };
  const name = (id) => ctx.state.systems.find((s) => s.id === id)?.system || "";
  const waiting = () => ctx.state.requests.filter((q) => !q.done).length + ctx.state.incidents.filter((q) => !q.closed).length;
  let kept = {};
  function render() {
    const options = `<option value="">${esc(t("choose"))}</option>${ctx.state.systems.map((s) => `<option value="${s.id}">${esc(s.system)}</option>`).join("")}`;
    const field = (id, label, inner, wide = false) => `<div class="s-field ${wide ? "is-wide" : ""}"><label for="${id}">${esc(t(label))}</label>${inner}</div>`;
    root.innerHTML = `<div class="head"><h1>${esc(t("gTitle"))}</h1><p>${esc(t("gLead"))}</p></div>
    <section class="s-card"><h2>${esc(t("gAsk"))}</h2><p class="s-sub">${esc(t("gAskD"))}</p><form data-form="requests" novalidate><div class="s-fields">
      ${field("q-person", "gWho", `<input id="q-person" name="person" maxlength="80" autocomplete="off"><small>${esc(t("gWhoH"))}</small>`)}${field("q-received", "gOn", `<input type="date" id="q-received" name="received" max="${ctx.today}">`)}${field("q-system", "hWhich", `<select id="q-system" name="system">${options}</select>`)}
      ${field("q-decision", "gDecision", `<input id="q-decision" name="decision" maxlength="1000" placeholder="${esc(t("gDecisionPh"))}" autocomplete="off">`, true)}</div>
      <div class="s-msg is-error" role="alert"></div><div class="s-actions"><button type="submit" class="s-btn is-primary">${esc(t("gLog"))}</button></div></form>
      ${ctx.state.requests.length ? `<ul class="log">${ctx.state.requests.map((q, i) => { const by = monthAfter(q.received), late = !q.done && by < ctx.today;
        return `<li><header><span>${esc(q.person)}</span><span class="${q.done ? "ok" : late ? "late" : ""}">${esc(q.done ? t("gAnswered") : `${t("gAnswerBy")} ${ctx.date(by)}${late ? ` · ${t("gLate")}` : ""}`)}</span></header><p>${esc(name(q.system))} · ${esc(q.decision)} · ${esc(t("gOn"))} ${esc(ctx.date(q.received))}</p>
        <div class="row"><button type="button" class="s-btn is-small" data-letter="${i}">${esc(t("gLetter"))}</button><label><input type="checkbox" data-r="requests" data-i="${i}" data-k="done" ${q.done ? "checked" : ""}>${esc(t("gAnswered"))}</label><button type="button" class="s-btn is-small push" data-drop="requests" data-i="${i}">${esc(t("remove"))}</button></div></li>`; }).join("")}</ul>` : `<p class="note">${esc(t("gNoAsk"))}</p>`}</section>
    <section class="s-card"><h2>${esc(t("gInc"))}</h2><p class="s-sub">${esc(t("gIncD"))}</p><form data-form="incidents" novalidate><div class="s-fields">
      ${field("i-system", "hWhich", `<select id="i-system" name="system">${options}</select>`)}${field("i-found", "gFound", `<input type="date" id="i-found" name="found" max="${ctx.today}">`)}${field("i-what", "gWhat", '<textarea id="i-what" name="what" rows="2" maxlength="2000"></textarea>', true)}</div>
      <fieldset class="q"><legend>${esc(t("gRisk"))}</legend><p class="s-why">${esc(t("gRiskH"))}</p><div class="opts row"><label><input type="radio" name="risk" value="Yes"><span>${esc(t("yes"))}</span></label><label><input type="radio" name="risk" value="No"><span>${esc(t("no"))}</span></label></div></fieldset>
      <div class="s-msg is-error" role="alert"></div><div class="s-actions"><button type="submit" class="s-btn is-primary">${esc(t("gLogInc"))}</button></div></form>
      ${ctx.state.incidents.length ? `<ul class="log">${ctx.state.incidents.map((q, i) => { const todo = owed(q);
        return `<li><header><span>${esc(name(q.system))}</span><span class="${q.closed ? "ok" : q.risk ? "late" : ""}">${esc(q.closed ? t("gClosed") : t(q.risk ? "gSerious" : "gMinor"))}</span></header><p>${esc(ctx.date(q.found))} · ${esc(q.what)}</p>${todo.length ? `<p class="late">${esc(t("gToDo", { x: todo.map((k) => t(STEP[k]).toLowerCase()).join(", ") }))}</p>` : ""}
        <div class="row">${Object.entries(STEP).map(([k, key]) => `<label>${esc(t(key))} <input type="date" data-r="incidents" data-i="${i}" data-k="${k}" value="${esc(q[k])}" max="${ctx.today}"></label>`).join("")}<label><input type="checkbox" data-r="incidents" data-i="${i}" data-k="closed" ${q.closed ? "checked" : ""}>${esc(t("gClosed"))}</label><button type="button" class="s-btn is-small push" data-drop="incidents" data-i="${i}">${esc(t("remove"))}</button></div></li>`; }).join("")}</ul>` : `<p class="note">${esc(t("gNoInc"))}</p>`}</section>`;
    // what was typed in a form survives a change made in the list below it
    for (const f of root.querySelectorAll("form")) for (const [k, v] of Object.entries(kept[f.dataset.form] || {})) { const el = f.elements[k]; if (el) el.value = v; }
  }
  root.addEventListener("input", (e) => { const f = e.target.closest("form"); if (f) (kept[f.dataset.form] ??= {})[e.target.name] = e.target.value; });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, kind = f.dataset.form, v = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, String(x).trim()]));
    const ok = kind === "requests" ? v.person && v.received && v.system && v.decision : v.system && v.found && v.what && v.risk;
    const box = f.querySelector(".s-msg");
    box.textContent = ok ? "" : t(kind === "requests" ? "gNeed" : "gIncNeed"); box.classList.toggle("is-shown", !ok);
    if (!ok) return;
    if (kind === "requests") ctx.state.requests.push({ ...v, done: false });
    else ctx.state.incidents.push({ system: v.system, found: v.found, what: v.what, risk: v.risk === "Yes", suspended: "", supplier: "", authority: "", closed: false });
    kept[kind] = {};
    ctx.changed();
  });
  root.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.dataset.r) return;
    ctx.state[el.dataset.r][Number(el.dataset.i)][el.dataset.k] = el.type === "checkbox" ? el.checked : el.value;
    ctx.changed();
    root.querySelector(`[data-r="${el.dataset.r}"][data-i="${el.dataset.i}"][data-k="${el.dataset.k}"]`)?.focus({ preventScroll: true });
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.dataset.drop) { ctx.state[b.dataset.drop].splice(Number(b.dataset.i), 1); ctx.changed(); }
    if (b?.dataset.letter) ctx.letter(ctx.state.requests[Number(b.dataset.letter)]);
  });
  return { render, waiting };
}
