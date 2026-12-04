// Run against a built, running portfolio demo. No extra dependencies required.
const origin = new URL(process.env.QA_BASE_URL || "http://localhost:3000");
const routes = [
  "/", "/about", "/team", "/studio", "/treatments", "/new-patients", "/contact",
  "/book", "/emergency", "/privacy", "/accessibility", "/insurance-financing",
  "/patient-resources", "/journal", "/journal/first-dental-visit",
  "/journal/cosmetic-consultation", "/journal/understanding-dental-costs",
  "/team/general-care", "/team/cosmetic-restorative-care",
  ...["general-dentistry", "exams-cleanings", "cosmetic-dentistry", "teeth-whitening",
    "veneers", "clear-aligners", "restorative-dentistry", "crowns-bridges", "dental-implants"]
    .map(slug => "/treatments/" + slug),
];
const failures = [];
function check(condition, message) {
  if (!condition) failures.push(message);
}
async function request(path) {
  return fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(30000) });
}
function meta(html, name) {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...match[0].matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(m => [m[1], m[2]]));
    if ((attrs.name || attrs.property) === name) return attrs.content || "";
  }
  return "";
}
function checkHeaders(response, path) {
  for (const [name, expected] of [
    ["x-content-type-options", "nosniff"], ["x-frame-options", "DENY"],
    ["referrer-policy", "strict-origin-when-cross-origin"],
    ["permissions-policy", "camera=()"], ["content-security-policy", "frame-ancestors 'none'"],
  ]) {
    check((response.headers.get(name) || "").includes(expected), path + ": missing " + name);
  }
  check(!response.headers.has("x-powered-by"), path + ": x-powered-by exposed");
}
let home = "";
for (const path of routes) {
  try {
    const res = await request(path);
    check(res.status === 200, path + ": HTTP " + res.status);
    checkHeaders(res, path);
    const html = await res.text();
    const robots = meta(html, "robots");
    check(robots.includes("noindex") && robots.includes("nofollow"), path + ": demo robots metadata missing");
    check(/<title>[^<]+<\/title>/.test(html), path + ": missing title");
    if (path === "/") home = html;
    if (path === "/insurance-financing" || path === "/team/general-care" || path === "/journal/first-dental-visit" || path === "/treatments/exams-cleanings") {
      check(html.includes("demo website."), path + ": demo notice missing");
    }
  } catch (error) { failures.push(path + ": " + error.message); }
}
for (const path of ["/not-a-real-route", "/treatments/not-a-real-treatment", "/team/not-a-real-person", "/journal/not-a-real-article"]) {
  try {
    const res = await request(path);
    const html = await res.text();
    // Dynamic notFound may be streamed after HTTP headers; verify noindex and
    // the custom not-found content as well. Browser audit must verify visibility.
    const streamed = path !== "/not-a-real-route" && res.status === 200 &&
      meta(html, "robots").includes("noindex") && html.includes("This page could not be found.");
    check(res.status === 404 || streamed, path + ": expected 404 or verified streamed not-found, received " + res.status);
    if (streamed) console.warn(path + ": streamed not-found (HTTP 200); verify rendered error UI");
  } catch (error) { failures.push(path + ": " + error.message); }
}
for (const property of ["og:image", "twitter:image"]) {
  try {
    const value = meta(home, property);
    if (!value) { failures.push("Missing " + property); continue; }
    const image = new URL(value.replaceAll("&amp;", "&"), origin);
    if (origin.protocol === "https:") {
      const expected = new URL(process.env.SITE_URL || origin.href).origin;
      check(image.origin === expected, property + ": incorrect public origin " + image.origin);
    }
    const res = await request(image.pathname + image.search);
    check(res.ok && (res.headers.get("content-type") || "").includes("image/png"), property + ": PNG not served");
    const data = new Uint8Array(await res.arrayBuffer());
    check(data.length > 24 && data[0] === 137 && data[1] === 80 && data[2] === 78 && data[3] === 71, property + ": invalid PNG signature");
    if (data.length > 24) {
      const view = new DataView(data.buffer);
      check(view.getUint32(16) === 1200 && view.getUint32(20) === 630, property + ": unexpected dimensions");
    }
  } catch (error) { failures.push(property + ": " + error.message); }
}
try {
  const res = await request("/brand/forma-icon.svg");
  check(res.ok && (res.headers.get("content-type") || "").includes("image/svg+xml"), "Brand favicon not served");
  await res.body?.cancel();
  const robots = await request("/robots.txt");
  check(robots.ok && /Allow:\s*\//i.test(await robots.text()), "robots.txt missing crawl allowance");
} catch (error) { failures.push("Static metadata: " + error.message); }
console.log("HTTP content routes checked: " + routes.length + "; failures: " + failures.length);
for (const failure of failures) console.error(failure);
if (failures.length) process.exitCode = 1;
