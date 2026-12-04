// Optional local QA utility. Requires Playwright, installed separately as documented.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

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
const screenshots = process.env.QA_SCREENSHOTS;
if (screenshots) await mkdir(screenshots, { recursive: true });
const checkedLinks = new Set();
const validPaths = new Set(allPages);
let count = 0;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ reducedMotion: "reduce" });
page.setDefaultTimeout(10000);
let activeTest = "startup";
page.on("pageerror", error => failures.push(activeTest + ": browser error: " + error.message));
let expectedNotFoundPath = null;
function isExpectedNotFound(url, status) {
  if (!expectedNotFoundPath || status !== 404) return false;
  const target = new URL(url, origin);
  return target.origin === new URL(origin).origin && target.pathname === expectedNotFoundPath;
}
page.on("console", message => {
  if (message.type() !== "error") return;
  // Chromium reports expected negative-navigation 404s as console errors.
  // During these tests, HTTP response monitoring below catches unrelated errors,
  // and the test still requires the actual custom not-found UI.
  if (expectedNotFoundPath && /^Failed to load resource: the server responded with a status of 404 \(Not Found\)$/.test(message.text())) {
    const source = message.location().url;
    if (!source || isExpectedNotFound(source, 404)) return;
  }
  failures.push(activeTest + ": console error: " + message.text());
});
page.on("response", response => {
  if (response.status() < 400) return;
  if (isExpectedNotFound(response.url(), response.status())) return;
  if (expectedNotFoundPath || response.request().resourceType() === "image") {
    failures.push(activeTest + ": unexpected HTTP " + response.status() + " " + response.url());
  }
});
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
      activeTest = test;
      count++;
      try {
        const response = await page.goto(origin + route, { waitUntil: "load", timeout: 30000 });
        if (!response?.ok()) fail(test, "HTTP " + response?.status());
        await page.evaluate(() => document.fonts.ready);
        await checkOverflow(test);
        if ([390, 1440].includes(viewport.width)) {
          // Bring lazy images into view and ensure they decode, not just load HTML.
          const images = page.locator("main img");
          for (const img of await images.all()) {
            await img.scrollIntoViewIfNeeded();
            try {
              await img.evaluate(el => el.decode());
              if (!(await img.evaluate(el => el.naturalWidth > 0))) fail(test, "image failed to decode");
            } catch (error) { fail(test, "image decode: " + error.message); }
          }
          const hrefs = await page.locator("a[href]").evaluateAll(links => links.map(a => a.href));
          for (const href of hrefs) {
            if (checkedLinks.has(href)) continue;
            checkedLinks.add(href);
            const url = new URL(href);
            if (url.origin !== new URL(origin).origin) continue;
            const normalized = url.pathname.replace(/\/$/, "") || "/";
            if (!validPaths.has(normalized)) fail(test, "unknown internal link " + url.pathname);
            if (url.hash && normalized === route) {
              const exists = await page.evaluate(hash => Boolean(document.getElementById(decodeURIComponent(hash.slice(1)))), url.hash);
              if (!exists) fail(test, "missing local anchor " + url.hash);
            }
          }
          if (screenshots && fullPages.includes(route)) {
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.screenshot({ path: join(screenshots, viewport.width + "-" + (route === "/" ? "home" : route.slice(1).replaceAll("/", "-")) + ".png"), fullPage: true, animations: "disabled" });
          }
        }
        if (!(await page.getByRole("main").isVisible())) fail(test, "main not visible");
        if (!(await page.locator(".fh-header-cta").isVisible())) fail(test, "header appointment action hidden");
        if (noticePages.includes(route) && !(await page.getByRole("heading", { name: /This is a demo website/ }).isVisible())) {
          fail(test, "expected demo notice missing");
        }
      } catch (error) { fail(test, error.message); }
    }

    activeTest = label + " interactions";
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
        await page.waitForFunction(() => document.activeElement?.id === "booking-step-title");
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
        await page.waitForFunction(() => document.activeElement === document.querySelector(".pt-checklist input[type=checkbox]"));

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
  activeTest = "unknown routes";
  for (const route of ["/not-a-real-route", "/treatments/not-a-real-treatment", "/team/not-a-real-person", "/journal/not-a-real-article"]) {
    expectedNotFoundPath = route;
    activeTest = "unknown route " + route;
    try {
      const response = await page.goto(origin + route, { waitUntil: "load" });
      if (![200, 404].includes(response?.status())) fail(route, "unexpected HTTP status " + response?.status());
      await page.getByText("This page could not be found.", { exact: false }).waitFor({ state: "visible" });
    } catch (error) { fail(route, error.message); }
    finally { expectedNotFoundPath = null; }
  }
} finally {
  await browser.close();
}
console.log("Route checks: " + count + "; failures: " + failures.length);
for (const failure of failures) console.error(failure);
if (failures.length) process.exitCode = 1;
