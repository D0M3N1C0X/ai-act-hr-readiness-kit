// What the AI Act and national law ask of an employer that uses AI on its people, and from when, for the page that shows
// the company across all the HR tools (https://d0m3n1c0x.github.io/staff/). That page knows how many people work where,
// not which systems are in use: this gives what applies to any such employer, and the tool says what applies to a system.
//
//   duties(staff, { cfg, lang }) -> { now, ahead, countries, checked }
//     staff: { IT: 120 }     people employed in each country               lang: "en" or "it"
//     now        [{ key, name, article, from }]        in force whatever the class of the system
//     ahead      { from, items: [the same] }           high-risk systems: most of those that select or assess people
//     countries  [{ country, rules: [{ key, name, what, timing, source }] }]
//                national rules on telling and consulting workers that reach an employer of this size
//   A private employer that buys its systems: the duties of public bodies and of those who build one are in the tool.
import { reaches } from "./engine.js";
import { IT_OBBLIGHI, IT_REGOLE, fonte } from "./law-it.js";

const ANY = new Set(["in use", "prohibited", "interacts"]), HIGH = new Set(["high-risk", "high-risk and input", "high-risk at work", "high-risk and decides"]);

export async function duties(staff, { cfg, lang = "en" } = {}) {
  cfg ??= await fetch(new URL("./inputs.json", import.meta.url)).then((r) => r.json());
  const it = lang === "it", of = (o) => ({ key: o.key, name: it ? IT_OBBLIGHI[o.key] : o.name, article: o.article, from: o.from });
  const rule = (r) => { const [name, what, timing] = it ? IT_REGOLE[r.key] : [r.name, r.what, r.timing]; return { key: r.key, name, what, timing, source: it ? fonte(r.source) : r.source }; };
  return {
    now: cfg.obligations.filter((o) => ANY.has(o.when)).map(of),
    ahead: { from: cfg.dates.annex_iii, items: cfg.obligations.filter((o) => HIGH.has(o.when)).map(of) },
    countries: Object.entries(staff).map(([country, n]) => ({ country, rules: cfg.worker_rules.filter((r) => r.country === country && n > 0 && reaches(r, n)).map(rule) })).filter((c) => c.rules.length),
    checked: cfg.sources_checked,
  };
}
