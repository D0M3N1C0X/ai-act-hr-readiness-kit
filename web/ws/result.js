// "Result": the answer first, then the map (each class a line, each system a stop), the register and the dates.
import { daysBetween, PROHIBITED, HIGH_RISK, DEROGATION, TRANSPARENCY, MINIMAL } from "../engine.js";

export function result(ctx) {
  const { $, t, esc, cfg } = ctx, root = $("v-result");
  const LANES = [PROHIBITED, HIGH_RISK, DEROGATION, TRANSPARENCY, MINIMAL, null];

  // words of a name on up to three lines of about `max` characters
  function wrap(name, max) {
    const lines = [""];
    for (const word of name.split(/\s+/)) {
      const last = lines.length - 1;
      if (!lines[last]) lines[last] = word;
      else if ((lines[last] + " " + word).length <= max) lines[last] += ` ${word}`;
      else lines.push(word);
    }
    const cut = lines.slice(0, 3).map((l) => (l.length > max + 3 ? `${l.slice(0, max + 1)}…` : l));
    if (lines.length > 3 && !cut[2].endsWith("…")) cut[2] += "…";
    return cut;
  }

  function map(rows, W) {
    const narrow = W < 640, x0 = narrow ? 22 : 74, start = narrow ? 58 : 168, right = narrow ? 8 : 40;
    const per = Math.max(2, Math.floor((W - start - right) / (narrow ? 128 : 142))), step = (W - start - right) / per;
    let y = narrow ? 84 : 92, svg = "";
    const lanes = LANES.map((c) => [c, rows.filter((x) => (x.r?.class ?? null) === c)]).filter(([, x]) => x.length);
    const trunk = [];
    for (const [cls, items] of lanes) {
      const css = ctx.css(cls), tracks = [], stops = [];
      y += 14;
      const title = `<text class="lane" x="${start}" y="${y - 24}">${esc(cls ? ctx.className(cls) : t("sOpen"))}<tspan class="count" dx="10">${items.length === 1 ? esc(t("n1System")) : esc(t("nSystems", { n: items.length }))}</tspan></text>`;
      for (let i = 0; i < items.length; i += per) {
        const row = items.slice(i, i + per), end = start + step * (row.length - 0.5), bend = narrow ? 14 : 40;
        // off the trunk at 45 degrees, as on a metro map, then straight along the stops
        tracks.push(`<path class="track" d="M${x0} ${y - bend}l${bend} ${bend}H${end + (cls === PROHIBITED ? step * 0.32 : cls ? 18 : 0)}"/>`);
        if (cls === PROHIBITED) { const e = end + step * 0.32; tracks.push(`<path class="buffer" d="M${e} ${y - 15}v30"/>`); }
        trunk.push(y - bend);
        row.forEach(({ s, r }, k) => {
          const cx = start + step * (k + 0.5), lines = wrap(s.system, Math.floor(step / 7.6)), own = r?.role === "Provider and deployer";
          stops.push(`<g class="st" tabindex="0" role="link" data-open="${s.id}" aria-label="${esc(`${s.system}: ${cls ? ctx.className(cls) : t("sOpen")}`)}"><rect x="${cx - step / 2 + 3}" y="${y - 18}" width="${step - 6}" height="${narrow ? 78 : 82}" fill="transparent"/><circle class="ring" cx="${cx}" cy="${y}" r="17"/><circle cx="${cx}" cy="${y}" r="9.5"/>${
            lines.map((l, j) => `<text x="${cx}" y="${y + 31 + j * 16}" text-anchor="middle">${esc(l)}</text>`).join("")}${own ? `<text class="own" x="${cx}" y="${y + 31 + lines.length * 16}" text-anchor="middle">${esc(t("supplierI"))}</text>` : ""}</g>`);
        });
        y += narrow ? 108 : 104;
      }
      svg += `<g class="${css}">${title}${tracks.join("")}${stops.join("")}</g>`;
      y += narrow ? 26 : 30;
    }
    const H = y - (narrow ? 60 : 62), hubY = narrow ? 26 : 30;
    // the trunk carries the colours of the lines still aboard, thinning as each one leaves
    const last = Math.max(...trunk);
    return `<svg class="map" viewBox="0 0 ${W} ${H}" role="group" aria-label="${esc(t("rMap"))}"><path d="M${x0} ${hubY}V${last}" stroke="var(--ink)" stroke-width="9" fill="none" stroke-linecap="round"/>${svg}
      <circle class="hub" cx="${x0}" cy="${hubY}" r="14"/><text class="hub-t" x="${x0 + 26}" y="${hubY + 6}">${esc(t("mStart"))}</text></svg>`;
  }

  function when(rows) {
    const done = rows.filter((x) => x.r), D = cfg.dates, has = (k) => done.filter((x) => x.r.obligations.includes(k)).length;
    const high = done.filter((x) => x.r.class === HIGH_RISK).length, it = done.filter((x) => x.r.rules.includes("W-IT3") || x.r.rules.includes("W-IT4")).length;
    const items = [[D.chapters_i_ii, "w2025", Math.max(has("O01") + has("O02"), 0)], [D.general, "w2026", has("O03")], ...(it ? [["2026-10-23", "wIt", it]] : []), [D.annex_iii, "w2027", high],
      ...(ctx.state.company.deployer === "Public body" ? [[D.public_legacy, "w2030", high]] : [])];
    return `<ol class="when">${items.map(([d, key, n]) => `<li class="${d <= ctx.today ? "is-past" : ""}"><time datetime="${d}">${esc(ctx.date(d))}</time><p>${esc(t(key))}<small>${esc(n === 1 ? t("n1System") : t("nSystems", { n }))}</small></p></li>`).join("")}</ol>`;
  }

  function render() {
    const rows = ctx.results(), n = (c) => rows.filter((x) => x.r?.class === c).length, open = rows.filter((x) => !x.r).length, days = daysBetween(ctx.today, cfg.dates.annex_iii);
    const now = ctx.plan.items().filter((x) => x.now).length, stop = n(PROHIBITED), high = n(HIGH_RISK);
    const answer = open === rows.length ? "" : stop ? t("rAnswerStop", { n: stop, m: high }) : high ? t("rAnswerHigh", { m: high, n: rows.length - open }) : t("rAnswerNone");
    root.innerHTML = `<div class="head"><h1>${esc(t("rTitle"))}</h1></div><p class="answer">${esc(answer)} ${open ? `<span style="color:var(--muted)">${esc(t("rAnswerOpen", { n: open }))}</span>` : ""}</p>
      <div class="s-kpis">${[["kSystems", rows.length, "", ""], ["kStop", stop, t("kStopN"), stop ? "is-bad" : ""], ["kHigh", high, t("kHighN"), ""], ["kNow", now, t("kNowN"), ""], ["kDays", days > 0 ? ctx.number(days) : t("kInForce"), t("kDaysN"), ""]]
        .map(([k, v, note, css]) => `<div class="s-kpi ${css}"><div class="k">${esc(t(k))}</div><div class="v">${esc(v)}</div><div class="note">${esc(note)}</div></div>`).join("")}</div>
      <section class="s-card"><h2>${esc(t("rMap"))}</h2><p class="s-sub">${esc(t("rMapD"))}</p><div id="map"></div></section>
      <section class="s-card"><h2>${esc(t("rTable"))}</h2><p class="s-sub">${esc(t("rTableD"))}</p><div class="s-table-wrap"><table class="s-table"><thead><tr><th class="l">${esc(t("hSystem"))}</th><th class="l">${esc(t("hClass"))}</th><th class="l">${esc(t("hWhy"))}</th></tr></thead><tbody>${rows.map(({ s, r }) =>
        `<tr><td class="l"><b>${esc(s.system)}</b></td><td class="l">${ctx.badge(r?.class)}</td><td class="l" style="min-width:280px">${esc(ctx.why(s, false))}${r?.rules.includes("W-IT3") && s.fully_automated === "Yes" ? ` <b>${esc(t("wItalyAuto"))}</b>` : ""}</td></tr>`).join("")}</tbody></table></div>${rows.some((x) => x.r?.class === HIGH_RISK && x.s.on_market_before === "Yes") ? `<p class="note">${esc(t("rLegacy"))}</p>` : ""}</section>
      <section class="s-card"><h2>${esc(t("rWhen"))}</h2>${when(rows)}</section>
      <div class="next"><button type="button" class="s-btn is-primary" data-go="countries">${esc(t("rNext"))}</button></div>`;
    $("map").innerHTML = map(rows, Math.max(300, Math.min(1040, $("map").clientWidth || 1000)));
  }
  const act = (e) => { const g = e.target.closest("[data-open]"), b = e.target.closest("[data-go]"); if (g) ctx.openSystem(g.dataset.open); if (b) ctx.go(b.dataset.go); };
  root.addEventListener("click", act);
  root.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".st")) { e.preventDefault(); act(e); } });
  return { render };
}
