// From the list of systems to the documents, then away and back through the Excel register and the encrypted file.
import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { readXlsx, writeXlsx } from "../../web/design/xlsx.js";

const PASSWORD = "a long password", VIEWS = ["systems", "result", "countries", "plan", "changes", "registers", "documents"];
const stop = (page, view) => page.locator(`#line [data-v="${view}"]`);
const save = async (page, click) => {
  const [download] = await Promise.all([page.waitForEvent("download"), click()]);
  return { name: download.suggestedFilename(), path: await download.path() };
};
let errors;
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (/Content Security Policy/i.test(m.text())) errors.push(m.text()); });
  await page.goto("/index.html?lang=en");
  await expect(page.locator("#add")).toBeEnabled();
});
test.afterEach(() => { expect(errors).toEqual([]); });
const sample = async (page) => { await page.locator("#sample").click(); await expect(page.locator("#system-list li")).toHaveCount(12); };
const answer = (page, name, value) => page.locator(`input[name="${name}"][value="${value}"]`).check();

test("one system, from the questions to its class", async ({ page }) => {
  await expect(stop(page, "result")).toBeDisabled();
  await page.locator('[data-place="IT"]').check();
  await page.locator("#add").click();
  await page.locator('[data-kind="shifts"]').click();
  // the kind suggests answers and says so; what changes from product to product stays open
  await expect(page.locator(".hint").first()).toBeVisible();
  await expect(page.locator("#v-class")).toContainText("Still open");
  await answer(page, "profiling", "Yes");
  await expect(page.locator("#v-class")).toContainText("High-risk");
  await answer(page, "profiling", "No");
  await expect(page.locator('[data-q="art6_3_condition"]')).toBeVisible();
  await answer(page, "art6_3_condition", "None");
  await expect(page.locator("#v-class")).toContainText("High-risk");
  await page.locator('#system-form button[type="submit"]').click();
  // saved with questions open: listed, not classified
  await expect(page.locator("#system-list li")).toContainText("To complete");
  await page.locator("[data-edit]").click();
  for (const [k, v] of [["supplier", "Vendor"], ["fully_automated", "Yes"], ["controls_input_data", "Yes"], ["on_market_before", "Yes"]]) await answer(page, k, v);
  await page.locator("[data-confirm]").check();
  await page.locator('#system-form button[type="submit"]').click();
  await expect(page.locator("#system-list li")).toContainText("High-risk");
  await page.locator("#go").click();
  await expect(page.locator(".answer")).toContainText("1 of 1");
  await stop(page, "countries").click();
  await expect(page.locator('[data-c="IT"] .warn')).toContainText("void in Italy");
});

test("inferring emotions at work is stopped, unless for medical or safety reasons", async ({ page }) => {
  await page.locator("#add").click();
  await page.locator('[data-kind="video"]').click();
  await answer(page, "infers_emotions", "Yes");
  await answer(page, "medical_or_safety", "No");
  await expect(page.locator("#v-class")).toContainText("Prohibited");
  await expect(page.locator('[data-q="annex_iii"]')).toBeHidden();
  await answer(page, "medical_or_safety", "Yes");
  await expect(page.locator("#v-class")).toContainText("High-risk");
});

test("the sample gives the figures of the Python register, and Back returns", async ({ page }) => {
  await sample(page);
  await page.locator("#go").click();
  const register = await readFile("reports/ai_system_register.csv", "utf8").catch(() => "");
  await expect(page.locator(".s-kpi .v").nth(0)).toHaveText("12");
  await expect(page.locator(".s-kpi .v").nth(1)).toHaveText("1");
  await expect(page.locator(".s-kpi .v").nth(2)).toHaveText("7");
  if (register) expect(register.split("\n").filter((l) => l.includes("High-risk")).length).toBe(7);
  await expect(page.locator("svg.map .st")).toHaveCount(12);
  await page.locator('svg.map .st[data-open="S3"]').focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#d-system")).toHaveValue("Video interview analysis");
  await page.goBack();
  await expect(page.locator("svg.map")).toBeVisible();
  await page.locator('[data-lang="it"]').click();
  await expect(page.locator("svg.map")).toContainText("Analisi dei colloqui");
});

test("the plan, a change, a request and an incident follow each other into the documents", async ({ page }) => {
  await sample(page);
  await stop(page, "plan").click();
  const duty = page.locator('[data-k="O02"]');
  await duty.locator('[data-f="owner"]').fill("Head of HR");
  await duty.locator('[data-f="due"]').fill("2020-01-01");
  await duty.locator('[data-f="evidence"]').click();
  await expect(duty).toContainText("Overdue");
  await duty.locator("[data-sys]").check();
  await expect(duty).toHaveClass(/is-done/);
  await expect(stop(page, "plan")).toContainText("1/");
  // ruled out only with a reason
  const out = page.locator('[data-k="O01"]');
  await out.locator("[data-out]").check();
  await expect(out).not.toHaveClass(/is-out/);
  await out.locator('[data-f="reason"]').fill("Covered by <b>group</b> training");
  await out.locator("h3").click();
  await expect(out).toHaveClass(/is-out/);

  await stop(page, "changes").click();
  await page.locator("#h-system").selectOption("S1");
  await page.locator("#h-type").selectOption("architecture");
  await page.locator("#h-planned").fill("2028-02-01");
  await page.locator("#h-note").fill("February release");
  await expect(page.locator("#change-outcome h3")).toBeVisible();
  await page.locator('#change-form button[type="submit"]').click();
  await expect(page.locator(".log li")).toContainText("February release");

  await stop(page, "registers").click();
  await page.locator("#q-person").fill("C-2041");
  await page.locator("#q-received").fill("2026-01-31");
  await page.locator("#q-system").selectOption("S1");
  await page.locator("#q-decision").fill("Not shortlisted");
  await page.locator('[data-form="requests"] button[type="submit"]').click();
  await expect(page.locator("#v-registers .log").first()).toContainText("28 February 2026");
  const letter = await save(page, () => page.locator("[data-letter]").click());
  expect(letter.name).toMatch(/^explanation_c-2041_.*\.docx$/);
  await page.locator("#i-system").selectOption("S5");
  await page.locator("#i-found").fill("2026-02-10");
  await page.locator("#i-what").fill("Lower scores for part-time staff");
  await page.locator('[data-form="incidents"] input[value="Yes"]').check();
  await page.locator('[data-form="incidents"] button[type="submit"]').click();
  await expect(page.locator("#v-registers .log").nth(1)).toContainText("suspended");
  await expect(page.locator("#nav-registers")).toHaveText("2");

  await page.locator("#company").fill("Example Ltd");
  await stop(page, "documents").click();
  await page.locator('.doc [data-show="report"]').click();
  for (const x of ["Example Ltd", "Head of HR", "Covered by <b>group</b> training", "February release"]) await expect(page.locator(".sheet")).toContainText(x);
  const ics = await readFile((await save(page, () => page.locator(".doc [data-ics]").click())).path, "utf8");
  expect(ics).toContain("DTSTART;VALUE=DATE:20271202");
  expect(ics).toContain("DTSTART;VALUE=DATE:20260228");
  // done: no reminder
  expect(ics).not.toContain("20200101");
});

test("every document is written in both languages, with nothing undefined in it", async ({ page }) => {
  await sample(page);
  await stop(page, "documents").click();
  for (const lang of ["en", "it"]) {
    await page.locator(`[data-lang="${lang}"]`).click();
    for (const k of ["report", "notice", "supplier", "fria", "oversight", "literacy"]) {
      const file = await save(page, () => page.locator(`[data-word="${k}"]`).click());
      expect((await readFile(file.path)).subarray(0, 2).toString()).toBe("PK");
      await page.locator(`.doc [data-show="${k}"]`).click();
      await expect(page.locator(".sheet")).not.toContainText(/undefined|\[object|\bnull\b|NaN|\*\*/);
      await page.locator(`.doc [data-show="${k}"]`).click();
    }
    for (const c of await page.locator("#o-notice option").evaluateAll((x) => x.map((o) => o.value))) {
      await page.locator("#o-notice").selectOption(c);
      if (await page.locator(".sheet").count() === 0) await page.locator('.doc [data-show="notice"]').click();
      await expect(page.locator(".sheet")).not.toContainText(/undefined|\[object|\*\*/);
      if (c === "IT") await expect(page.locator(".sheet")).toContainText("Chi prende le decisioni");
    }
    await page.locator('.doc [data-show="notice"]').click();
  }
});

test("the Excel register loads back with the same classes", async ({ page }) => {
  await sample(page);
  await stop(page, "documents").click();
  const file = await save(page, () => page.locator("[data-excel]").click());
  const sheets = await readXlsx(await readFile(file.path));
  expect(sheets.map((s) => s.name)).toContain("Answers");
  const classes = sheets[0].rows.slice(1).map((r) => r[1]);
  await stop(page, "systems").click();
  await page.locator("#load").setInputFiles({ name: file.name, mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", buffer: await readFile(file.path) });
  await expect(page.locator("#message")).toContainText("12");
  await expect(page.locator(".info")).toHaveCount(0);
  await expect(page.locator("#system-list .cls")).toHaveText(classes);
});

test("a list with a cell that is not understood is not loaded, and an empty cell stays a question", async ({ page }) => {
  const csv = (s) => ({ name: "elenco.csv", mimeType: "text/csv", buffer: Buffer.from(s, "latin1") });
  await page.locator("#load").setInputFiles(csv("Sistema;Fornitore;Paesi;Emozioni\nPianificazione attività;Così srl;Italia;forse\n"));
  await expect(page.locator("#message")).toContainText("forse");
  await expect(page.locator("#system-list li")).toHaveCount(0);
  await page.locator("#load").setInputFiles(csv("Sistema;Fornitore;Paesi;Emozioni\nPianificazione attività;Così srl;Italia;no\n"));
  await expect(page.locator("#system-list li")).toContainText("Pianificazione attività");
  await expect(page.locator("#system-list li")).toContainText("To complete");
  const book = Buffer.from(writeXlsx([{ name: "S", rows: [["system", "countries"], ["<img src=x onerror=alert(1)>", "Germany"]] }]));
  await page.locator("#load").setInputFiles({ name: "a.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", buffer: book });
  await expect(page.locator("#system-list li")).toHaveCount(2);
  await expect(page.locator("#system-list img")).toHaveCount(0);
});

test("the working file needs its password and brings everything back", async ({ page }) => {
  await sample(page);
  await page.locator("#company").fill("Example Ltd");
  await stop(page, "plan").click();
  await page.locator('[data-k="O02"] [data-f="owner"]').fill("Head of HR");
  await page.locator('[data-k="O02"] h3').click();
  await expect(page.locator("#saved")).toHaveText("Not saved yet");
  await page.locator("#save").click();
  await page.locator("#password").fill("short");
  await page.locator("#dialog-ok").click();
  await expect(page.locator("#dialog-error")).toContainText("10");
  await page.locator("#password").fill(PASSWORD);
  await page.locator("#password-2").fill(PASSWORD);
  const file = await save(page, () => page.locator("#dialog-ok").click());
  expect(file.name).toMatch(/^example-ltd_.*\.aicase$/);
  const content = await readFile(file.path);
  expect(content.toString()).not.toContain("Head of HR");

  await page.goto("/index.html?lang=en");
  await expect(page.locator("#open")).toBeEnabled();
  await expect(page.locator("#company")).toHaveValue("");
  await page.locator("#work-file").setInputFiles({ name: file.name, mimeType: "application/json", buffer: content });
  await page.locator("#password").fill("not this one");
  await page.locator("#dialog-ok").click();
  await expect(page.locator("#dialog-error")).not.toBeEmpty();
  await page.locator("#password").fill(PASSWORD);
  await page.locator("#dialog-ok").click();
  await expect(page.locator("#dialog")).toBeHidden();
  await expect(page.locator("#company")).toHaveValue("Example Ltd");
  await stop(page, "plan").click();
  await expect(page.locator('[data-k="O02"] [data-f="owner"]')).toHaveValue("Head of HR");
});

test("the systems kept in the browser by the earlier version are brought in", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("strumenti.aiact.sistemi", JSON.stringify([{ system: "Old chatbot", supplier: "Vendor", in_it: "Yes", annex_iii: "None", interacts: "Yes" }])));
  await page.goto("/index.html?lang=en");
  await expect(page.locator("#system-list li")).toContainText("Old chatbot");
  page.once("dialog", (d) => d.accept());
  await page.locator("#clear").click();
  await expect(page.locator("#system-list li")).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.getItem("strumenti.aiact.sistemi"))).toBeNull();
});

test("the page opens again without a connection", async ({ page, context }) => {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(async () => (await (await caches.open("ai-act-hr-tool")).keys()).length)).toBeGreaterThan(25);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator("#add")).toBeEnabled();
  await context.setOffline(false);
});

test("nothing overflows sideways on a phone, in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await sample(page);
  for (const lang of ["en", "it"]) {
    await page.locator(`[data-lang="${lang}"]`).click();
    for (const view of VIEWS) {
      await stop(page, view).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${lang} ${view}`).toBeLessThanOrEqual(0);
    }
    await stop(page, "systems").click();
    await page.locator("[data-edit]").first().click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${lang} form`).toBeLessThanOrEqual(0);
    await page.locator("[data-cancel]").click();
  }
});

test("a click made while the page is still loading its settings waits instead of being lost", async ({ browser }) => {
  // without the offline copy, which would answer for the network
  const context = await browser.newContext({ serviceWorkers: "block" }), page = await context.newPage();
  let release;
  const held = new Promise((r) => { release = r; });
  await page.route("**/inputs.json", async (route) => { await held; await route.continue(); });
  await page.goto("/index.html?lang=en");
  for (const id of ["add", "sample", "open", "save"]) await expect(page.locator(`#${id}`)).toBeDisabled();
  release();
  await expect(page.locator("#add")).toBeEnabled();
  await context.close();
});
