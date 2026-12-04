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
