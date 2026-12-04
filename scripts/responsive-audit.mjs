// Optional local QA utility. Requires Playwright, installed separately as documented.
import { chromium } from "playwright";

const origin = process.env.QA_BASE_URL || "http://localhost:3000";
const widths = [320, 360, 375, 390, 414, 430, 480, 481, 760, 761, 768, 820, 900, 901, 960, 961, 1024, 1100, 1101, 1280, 1440, 1920, 2560];
const fullPages = [
  "/", "/about", "/team", "/studio", "/treatments", "/treatments/general-dentistry",
  "/new-patients", "/contact", "/book", "/emergency", "/privacy", "/accessibility",
];
const noticePages = [
  "/insurance-financing", "/patient-resources", "/journal",
  "/journal/first-dental-visit", "/journal/cosmetic-consultation", "/journal/understanding-dental-costs",
  "/team/general-care", "/team/cosmetic-restorative-care",
  ...["exams-cleanings", "cosmetic-dentistry", "teeth-whitening", "veneers",
    "clear-aligners", "restorative-dentistry", "crowns-bridges", "dental-implants"].map(slug => "/treatments/" + slug),
];
const allPages = [...fullPages, ...noticePages];
const viewports = widths.map(width => ({ width, height: width <= 480 ? 844 : 960 }));
viewports.push({ width: 844, height: 390 }, { width: 667, height: 375 });
const failures = [];
let count = 0;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ reducedMotion: "reduce" });
page.setDefaultTimeout(10000);
const fail = (label, reason) => failures.push(label + ": " + reason);

async function checkOverflow(label) {
  const layout = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    width: document.documentElement.scrollWidth,
  }));
  if (layout.width > layout.viewport + 1) fail(label, "horizontal overflow " + (layout.width - layout.viewport) + "px");
}

try {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    const label = viewport.width + "x" + viewport.height;
    // Test every full layout at every width; notice variants share the same component.
    const routes = [320, 390, 768, 1024, 1440].includes(viewport.width)
      ? allPages : [...fullPages, "/insurance-financing"];
    for (const route of routes) {
      const test = label + " " + route;
      count++;
      try {
        const response = await page.goto(origin + route, { waitUntil: "load", timeout: 30000 });
        if (!response?.ok()) fail(test, "HTTP " + response?.status());
        await page.evaluate(() => document.fonts.ready);
        await checkOverflow(test);
        if (!(await page.getByRole("main").isVisible())) fail(test, "main not visible");
        if (!(await page.locator(".fh-header-cta").isVisible())) fail(test, "header appointment action hidden");
        if (noticePages.includes(route) && !(await page.getByRole("heading", { name: /This is a demo website/ }).isVisible())) {
          fail(test, "expected demo notice missing");
        }
      } catch (error) { fail(test, error.message); }
    }

    try {
      await page.goto(origin, { waitUntil: "load" });
      if (viewport.width <= 960) {
        const menu = page.locator(".fh-mobile-menu");
        await menu.locator("summary").click();
        const panel = menu.locator("nav");
        await panel.waitFor({ state: "visible" });
        const box = await panel.boundingBox();
        if (!box || box.x < -1 || box.x + box.width > viewport.width + 1) fail(label, "mobile menu outside viewport");
        await checkOverflow(label + " open menu");
        await page.keyboard.press("Escape");
        if (await menu.getAttribute("open") !== null) fail(label, "menu did not close on Escape");
        if (!(await menu.locator("summary").evaluate(el => el === document.activeElement))) fail(label, "Escape did not restore menu focus");
        await menu.locator("summary").press("Enter");
        await panel.waitFor({ state: "visible" });
        await page.locator(".fh-header-cta").focus();
        if (await menu.getAttribute("open") !== null) fail(label, "menu did not close on focus exit");
      } else {
        const nav = page.locator(".fh-desktop-nav");
        if (!(await nav.isVisible())) fail(label, "desktop navigation hidden");
        await nav.locator("summary").first().click();
        await checkOverflow(label + " desktop disclosure");
        await page.keyboard.press("Escape");
      }

      if ([320, 390, 768, 1024, 1440].includes(viewport.width)) {
        await page.goto(origin + "/book", { waitUntil: "load" });
        await page.locator('input[name="patient-type"]').first().check();
        await page.getByRole("button", { name: /Continue/ }).click();
        if (!(await page.locator("#booking-step-title").evaluate(el => el === document.activeElement))) fail(label, "booking step heading did not receive focus");
        await page.locator('input[name="visit-type"]').first().check();
        await page.getByRole("button", { name: /Review preferences/ }).click();
        await page.getByText("No appointment has been requested or confirmed.", { exact: false }).waitFor();
        await checkOverflow(label + " booking review");
        await page.getByRole("button", { name: /Start over/ }).click();
        await page.locator('input[name="patient-type"]').first().waitFor();

        await page.goto(origin + "/new-patients", { waitUntil: "load" });
        const firstTask = page.locator(".pt-checklist input[type=checkbox]").first();
        await firstTask.check();
        await page.locator(".pt-checklist").getByRole("button", { name: "Reset" }).click();
        if (await firstTask.isChecked()) fail(label, "checklist did not reset");
        if (!(await firstTask.evaluate(el => el === document.activeElement))) fail(label, "checklist reset lost focus");

        await page.goto(origin, { waitUntil: "load" });
        const faq = page.locator(".fh-faq-item").first();
        const question = faq.locator("summary");
        await question.focus();
        await question.press("Enter");
        if (await faq.getAttribute("open") === null) fail(label, "FAQ keyboard opening failed");
        await question.press("Space");
        if (await faq.getAttribute("open") !== null) fail(label, "FAQ keyboard closing failed");
        const reduced = await page.locator(".fh-hero-copy").evaluate(el => getComputedStyle(el).animationName === "none" && getComputedStyle(document.documentElement).scrollBehavior === "auto");
        if (!reduced) fail(label, "reduced-motion styles not applied");
      }
    } catch (error) { fail(label + " interactions", error.message); }
    console.log("Checked " + label + " (" + routes.length + " routes)");
  }
} finally {
  await browser.close();
}
console.log("Route checks: " + count + "; failures: " + failures.length);
for (const failure of failures) console.error(failure);
if (failures.length) process.exitCode = 1;
