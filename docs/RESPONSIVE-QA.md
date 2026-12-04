# Responsive QA — portfolio demo

The responsive source pass preserves Forma's desktop art direction and concentrates on dense tablet grids, narrow mobile layouts, navigation, booking and information readability. This is not a claim of completed browser testing.

## Standard validation

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Start the production server with `npm run start` after the build.

## Optional repeatable Chromium audit

From the repository directory, in another terminal:

```powershell
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node scripts/responsive-audit.mjs
```

This optional local test tool is not added to package.json or the lockfile. Run `npm ci` afterwards if you want to restore exactly the committed dependency installation. Set `QA_BASE_URL` if the server runs on a different port. This script assumes demo mode is active.

The audit checks all 12 full content layouts and a representative notice at 23 widths from 320px to 2560px and two landscape sizes. It checks all 28 content URLs at five representative widths, status codes, document overflow, the header CTA, notice headings, menu opening/closing and the local booking flow. The script exits nonzero if a check fails. It does not check image licensing, all local clipping, subjective layout quality, live-service integrations, Safari/Firefox behavior or WCAG conformance.

## Manual review

- At 320, 360, 390, 480, 481, 760, 761, 900, 901, 960, 961, 1024, 1100, 1101, 1440 and 2560px, inspect header, hero, treatment cards, footer and all full page layouts.
- Open menus on portrait and short landscape screens, scroll to their last links, test Escape and resize across the 960px header boundary.
- Verify the booking CTA is visible, the booking planner fits at every step, and the checklist can be completed and reset.
- Inspect treatment category links, on-page contents, long paragraphs, FAQs, emergency information and demo notices at narrow sizes.
- Verify all images load and crops remain intentional; check focus rings, internal links, no clipped text, no unintended horizontal scrolling, 200% browser zoom and text enlargement.
- Repeat a representative route and interaction set in Firefox and Safari or on real iOS and Android devices. Confirm the prior instant-navigation and smooth-scroll warnings do not recur.
- Record defects and rerun affected checks after fixes. The final release requires passing results, not only source changes.

For the keyboard, reduced-motion, checklist, FAQ and booking interaction checks, also follow [UX-QA.md](UX-QA.md).
