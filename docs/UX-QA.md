# UX and accessibility QA — Chat 3

The design intentionally uses native disclosure, radio and checkbox controls. Hero content is never hidden for an animation. There is no animation library or blocking page transition.

## Run after the build

Follow RESPONSIVE-QA.md to run the optional Chromium audit; it now includes keyboard menu focus, FAQ activation, booking step focus, checklist reset and reduced-motion checks. Run against the production server and repeat a representative set in development mode to detect Next.js navigation warnings.

## Manual checks

- On desktop and mobile, use Tab and Shift+Tab from the skip link through navigation, content and footer. Open disclosures with Enter/Space, tab through links, exit and reopen; press Escape to close and restore the summary focus. Confirm closed disclosures are not keyboard reachable. Check outside click, history navigation and resize.
- Follow links from every menu including homepage FAQ hash, and verify focus and scroll position on the destination. The site uses native Next.js navigation rather than custom route-transition overlays.
- Confirm the three FAQ layouts toggle by keyboard, mouse and touch, without moving unrelated content unnecessarily.
- Complete the local booking planner, change selections, go back and reset; verify disabled Continue, focus on each heading, checked-state highlight on hover, and no real appointment request or personal-data collection.
- Select and reset visit preparation tasks; verify progress feedback and focus returns to the first checkbox.
- Check hover and keyboard focus on all controls, especially the treatment photo links, dark surfaces and dropdowns. Test forced-colors/high contrast mode and 200% zoom.
- Enable OS/browser reduced motion: verify no hero entrance, hover movement, panel or step animation, or smooth scrolling. With motion enabled, check subtle hero, panel and step motion; all content should be immediately readable.
- Check a real touch device, Chrome/Edge, Firefox and Safari. Run a browser accessibility scan and inspect issues manually (names, roles, contrast, heading hierarchy, landmarks, touch targets, keyboard traps, focus visibility and reflow). A scan alone cannot establish WCAG conformance.

Document any failures and fix them before portfolio release. This pass is source-level refinement, not a completed accessibility certification or a measured performance audit.
