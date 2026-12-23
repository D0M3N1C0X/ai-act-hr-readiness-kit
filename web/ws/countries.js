// "Countries": the national rules each system triggers, where the number of employees switches a rule off, and who
// supervises the AI Act for HR there.
import { reaches } from "../engine.js";

export function countries(ctx) {
  const { $, t, esc, cfg } = ctx, root = $("v-countries");
  function render() {
    const rows = ctx.complete(), used = cfg.countries.filter((c) => rows.some((x) => ctx.places(x.s).includes(c)));
    root.innerHTML = `<div class="head"><h1>${esc(t("nTitle"))}</h1><p>${esc(t("nLead"))}</p></div>` + (used.map((c) => {
      const staff = ctx.staff(c), rules = cfg.worker_rules.filter((r) => r.country === c).map((r) => [r, rows.filter((x) => x.r.rules.includes(r.key)), reaches(r, staff)]).filter(([, w]) => w.length);
      const due = rules.filter(([, , on]) => on !== false).length, alone = c === "IT" ? rows.filter((x) => x.r.rules.includes("W-IT3") && x.s.fully_automated === "Yes").map((x) => x.s.system) : [];
      return `<section class="s-card land" data-c="${c}"><header><h2>${esc(ctx.country(c))}</h2><span class="tag">${esc(due === 1 ? t("n1Rule") : t("nRules", { n: due }))}</span><span class="note">${esc(staff === null ? t("nNoStaff") : t("nEmployees", { n: ctx.number(staff) }))}</span></header>
        <p class="note">${esc(t("nAuthority"))}: ${esc(ctx.authority(c))}</p>${alone.length ? `<p class="warn is-bad" style="margin-top:12px">${esc(t("nItVoid", { x: alone.join(", ") }))}</p>` : ""}
        ${rules.length ? rules.map(([r, which, on]) => { const x = ctx.rule(r);
          return `<article class="rule ${on === false ? "is-off" : ""}"><h3>${esc(x.name)}</h3>${on === false ? `<p><span class="tag">${esc(t("nBelow", { k: r.min_staff }))}</span></p>` : on === null ? `<p><span class="tag">${esc(t("nFrom", { k: r.min_staff }))}</span></p>` : ""}
            <p><b>${esc(t("nWhen"))}:</b> ${esc(x.timing)}</p><p><b>${esc(t("nWhich"))}:</b> ${esc(which.map((w) => w.s.system).join(", "))}</p>
            <details><summary>${esc(t("nMore"))}</summary><p>${esc(x.what)}.</p><p class="note">${esc(t("nSource"))}: ${esc(ctx.law(r.source))}</p></details></article>`; }).join("")
          : `<p class="note">${esc(t("nNoRule"))}</p>`}
        ${due ? `<div class="s-actions"><button type="button" class="s-btn is-small" data-notice="${c}">${esc(t("nWrite"))}</button></div>` : ""}</section>`;
    }).join("") || `<p class="s-card note">${esc(t("nNone"))}</p>`);
  }
  root.addEventListener("click", (e) => { const b = e.target.closest("[data-notice]"); if (b) { ctx.noticeFor = b.dataset.notice; ctx.go("documents"); } });
  return { render };
}
