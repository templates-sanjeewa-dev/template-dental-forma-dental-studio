# Portfolio release checklist

This is a fictional portfolio demonstration, not an operational dental practice. Do not enable clinical services, analytics or collection of personal information without a separate approved scope. Do not flip isDemo off for marketing.

## Technical changes

- Retired 14 earlier homepage components, three unreferenced UI helpers, three unused stylesheets and five starter SVGs. All App Router pages and their complete client-mode content remain. The active editorial homepage is unchanged. Earlier versions are recoverable from Git history.
- Retain Next.js 16.4.6 and locked dependencies. The November 3, 2026 official Next.js security release identifies 16.4.5 as the patched 16.x version (https://nextjs.org/blog/november-2026-security-release). The pinned Next.js version exceeds that specific patch floor, not a guarantee of security. Check current advisories and npm audit on the actual lockfile before deployment; review React and transitive dependencies too. Never run npm audit fix --force blindly.
- Keep next/font, image optimization, Cache Components and Partial Prefetching. Explicit WebP, one-day minimum image cache, exact 23-photo catalog and unsafe image options disabled. No image binaries were replaced; verify rights, source accuracy, delivery and crops before publication.
- Basic anti-framing, MIME sniffing, referrer and permissions headers; disable X-Powered-By. CSP is deliberately a limited baseline (frame-ancestors, object-src, base-uri and form-action), not a comprehensive script policy. It avoids breaking framework scripts and currently unused client integrations. Review a fuller CSP against actual deployed HTML before a real clinic launch. Configure and verify HTTPS/HSTS at the host; do not blindly preload or apply includeSubDomains to domains not under your control.
- Retain the original F-dot favicon and provide generated 1200×630 PNG Open Graph and Twitter cards. Root social metadata explicitly says fictional concept. SITE_URL or Netlify's DEPLOY_PRIME_URL/URL provides the HTTPS metadata base; no guessed canonical domain. Root noindex/nofollow remains unconditional, and robots.txt permits crawling so the metadata can be read. No sitemap or fictitious Dentist structured data.
- Removed unused experimental agent feedback option; no new runtime dependencies or lockfile changes.

## Local release gates

```powershell
git switch dev
git pull --ff-only origin dev
npm ci
npm run lint
npm run typecheck
npm run build
npm audit --omit=dev
npm audit
npm run start
```

Run the next commands in a separate terminal, while the production server is running:

```powershell
npm run smoke
```

This checks all 28 content URLs, HTTP status, noindex/nofollow, baseline headers, title tags, representative notice content, four invalid routes, PNG social images and favicon. It assumes demo mode. Resolve any failures rather than treating a 200 shell or a successful build as a complete release. Run the optional browser audit and manual checks in RESPONSIVE-QA.md and UX-QA.md. Verify actual image requests and console logs, Lighthouse on representative mobile/desktop routes, and accessibility. Check whether Next.js still logs the prior navigation or scroll warnings in development.

## Hosting (Netlify example)

1. Import the GitHub repository into Netlify with its current supported Next.js adapter. Use a deploy preview of dev first; do not change main until approval. Build command: npm run build. Let the framework integration configure its output; do not use a static export because this project uses partial prerendering and optimized images.
2. Use a supported Node.js LTS version (for example Node 22) consistently locally and in hosting. Confirm host compatibility with the pinned Next.js version and Cache Components/Partial Prefetching.
3. For a stable public deployment, set SITE_URL to its exact HTTPS origin, with no path/query. Netlify deployment URL variables are accepted as fallbacks. Rebuild after changing this value. Verify the social image URL and robots metadata using the actual deployed hostname.
4. Test the public deployment: `$env:QA_BASE_URL="https://YOUR-ACTUAL-DEPLOYMENT"; npm run smoke`. The baseline headers must survive the hosting adapter. Review HSTS/HTTPS, no broken image requests, share-card appearance, mobile layout and all links. Do not deploy if any required security, build or functional check fails.
5. After QA and owner approval, merge dev into main and deploy the exact tested revision. Keep the prior deployment available for rollback.

## Launch boundaries

No live deployment, npm audit, image localization, browser test or legal rights verification was performed by the source-only technical pass. Do not claim Lighthouse scores, WCAG compliance, HIPAA compliance, or fully tested security until appropriate verification. Confirm asset permission and brand clearance, complete QA and publish the portfolio case study before marketing. A separate real-client onboarding process is required for clinical content, local SEO, legal notices and integrations.

## Final QA workflow

The `Portfolio QA` GitHub Actions workflow runs for dev pushes and manual dispatch. It installs the committed lockfile, checks lint/types/build and runtime vulnerabilities, then runs HTTP and Chromium checks against a local production server. Screenshots and logs are uploaded as private workflow artifacts. It does not deploy or merge. The dynamic route smoke check distinguishes Next.js streamed not-found responses (HTTP 200 with noindex and error content) from real successful pages; rendered error UI must still pass browser checks. See https://nextjs.org/docs/app/api-reference/file-conventions/not-found. Verify public host behavior separately, including actual images, sharing URLs and headers. Use the marketing handoff only after release approval.
