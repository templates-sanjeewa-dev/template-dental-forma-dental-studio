# Forma Dental Studio

A Next.js dental practice website foundation with a responsive editorial homepage, shared public layout, treatment and journal routes, and centralized practice settings.

## Development

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

See [website roadmap](docs/WEBSITE-PLAN.md), [art direction](docs/ART-DIRECTION.md) and [asset register](docs/ASSETS.md). Public identity and integration settings are in `src/config/site.ts`. This is a fictional portfolio concept: no real appointment submissions or patient data collection; indexing is disabled. Client onboarding and production validation are required before a real launch.

## Portfolio preview

Demo mode keeps the main patient journey and one complete treatment detail visible. Secondary pages render a shared notice at their existing URLs, without removing their implementation. See [demo scope](docs/DEMO-SCOPE.md) for the retained pages and production restoration steps.

## Release checks

Use [release and deployment guide](docs/RELEASE.md), [responsive QA](docs/RESPONSIVE-QA.md) and [UX QA](docs/UX-QA.md). Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, and `npm audit --omit=dev`. With the production server running, use `npm run smoke` for HTTP-level release checks. Set `SITE_URL` to the actual HTTPS deployment origin at build time if the host does not provide a deployment URL. No credentials are required for the portfolio demo.

## Final portfolio handoff

See [marketing handoff](docs/MARKETING.md) for project copy, outreach, pricing scope and screenshot selection. GitHub Actions `Portfolio QA` runs build and QA without deploying; actual passing results, photo permissions and owner approval are required before merging.
