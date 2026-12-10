# Stage 7C.4 final product refinements

## A. Executive summary

The Overview now gives a recruiter a concrete HowITrain contribution beside direct Experience and Contact links. Education and the three individual experience commands land on their intended sections. The nine project covers can be opened in the existing native image dialog, with a fitted view and a scrollable actual-size view. Mobile Projects brings the first row closer to the top and enlarges frequently used controls.

This work preserves the approved project and experience copy, external destinations, workspace navigation model, and static-export architecture. The final export retains the default non-indexable configuration.

## B. Original usability findings

Stage 7C.3 found that the Overview explained Akshat’s role before it offered concrete evidence of work. On mobile, Experience and Contact were largely behind the drawer. The Overview Education link led to About, where there was no corresponding education section. The palette listed three named experiences but sent all three to the top of Experience. Dense case-study screenshots were difficult to examine on small screens, and the first Projects result followed a tall stack of filtering controls.

## C. Final Overview copy and actions

- Role label: **Software Engineer**
- Heading: **Hey, I'm Akshat.**
- Positioning: **I build software that connects intelligent systems with thoughtful interfaces.**
- Introduction: **My work spans backend engineering, full-stack development and applied AI. I enjoy building products where data, system design and user experience come together.**
- New proof point: **My work includes building access controls and payment flows for HowITrain, a fitness commerce platform.**
- Actions in order: **Explore projects**, **View experience**, **Contact**, **GitHub**.

The contribution in the proof point comes from the approved Experience entry. Explore projects keeps the existing in-page jump. View experience opens the generic Experience route and Contact jumps to the existing focusable section. The proof point and actions sit above the category listing. The decision to use one professional example and retain GitHub as a secondary link is an editorial judgment. It keeps the hero focused on a specific contribution without turning it into a résumé.

## D. Education navigation

The Overview Education action now reads **View education details** for assistive technology and points to `/experience#education`. The existing Experience section has a stable focusable ID. A scroll margin clears the sticky header. It retains the existing degree, institution and date range. Browser coverage checks navigation, reload, focus and the heading’s position relative to the header.

## E. Experience commands

- **HowITrain** opens `/experience#freelance-developer`.
- **Persist Ventures** opens `/experience#persist-ventures`.
- **Daira Edtech** opens `/experience#daira-edtech`.

The existing experience slugs supply both the article IDs and the command URLs. The generic **Experience** command still opens `/experience`. The shared anchor handler carries forward the Contact model. Navigation to a different hash uses the router. Activating the same anchor explicitly scrolls and restores focus to the entry after the palette closes. Cases cover navigation from Projects, repeat activation after scrolling away, reload and generic Experience navigation. Command inventory, labels and ranking are preserved.

## F. Project cover inspection

Each of the nine case-study covers now has an **Enlarge** affordance and a button name derived from the approved alt text. The visible cover still uses the responsive image component, source set, sizes and priority props. The native dialog receives the canonical original image. It mounts that image when opened, displays a viewport-fit view, and offers **Actual size** for inspection in a keyboard-focusable scroll region.

Escape, backdrop clicks and the Close image button dismiss the dialog and restore focus to the corresponding opener. The overlay locks background scroll. The centred fit view, bounded on both axes in short viewports, keeps its controls usable during inspection. The actual-size toggle resets on close. Secondary project gallery and HowITrain previews still use the shared dialog. The library’s image and title continue to open the project route.

## G. Mobile refinements

Projects now uses less vertical space between the heading, input, category chips, count and first card. Compact chips still wrap, and all seven primary categories retain their existing semantics. The headline count is hidden on narrow screens because the visible results count already provides the total. The shorter **Search projects…** placeholder fits the mobile field while the searchable fields remain the same.

The phone layout gives the menu, palette trigger, drawer close, theme buttons, palette dismissal, search clear and image close controls approximately 44 CSS pixels of height. Drawer links also reach 44px. Project actions reach 40px without enlarging inline links indiscriminately. Desktop spacing for the project library remains as before.

The desktop and mobile layout probe covered 56 route/viewport observations with no horizontal overflow. First-card top position before → after, in CSS pixels from the viewport top: 320px 606 → 507px, 375px 563 → 470px, 390px 563 → 470px, 430px 569 → 473px, 768px 534 → 534px, 690px 455 → 372px, 1440px 464 → 464px. The 690px viewport was 350px high. The first card is around 94px higher at 390px. [Raw layout observations](../.private-review/stage-7c-4-20261210-171800/layout.json)

## H. Before-and-after evidence

- Desktop Overview [before](../.private-review/stage-7c-4-20261210-171800/before-1440-overview.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-1440-overview.png).
- Mobile Overview [before](../.private-review/stage-7c-4-20261210-171800/before-390-overview.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-390-overview.png).
- Mobile Projects [before](../.private-review/stage-7c-4-20261210-171800/before-390-projects.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-390-projects.png).
- Desktop cover [before](../.private-review/stage-7c-4-20261210-171800/before-1440-cover.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-1440-cover.png). Mobile cover [before](../.private-review/stage-7c-4-20261210-171800/before-390-cover.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-390-cover.png).
- Desktop preview [previous secondary image](../.private-review/stage-7c-4-20261210-171800/before-1440-image-preview.png) and [new cover preview](../.private-review/stage-7c-4-20261210-171800/after-1440-image-preview.png).
- Mobile preview [previous secondary image](../.private-review/stage-7c-4-20261210-171800/before-390-image-preview.png), [new fitted cover](../.private-review/stage-7c-4-20261210-171800/after-390-image-preview.png) and [actual-size inspection](../.private-review/stage-7c-4-20261210-171800/after-390-image-actual-size.png). The baseline had no primary-cover preview.
- Persist Ventures [before via scrolling](../.private-review/stage-7c-4-20261210-171800/before-390-experience.png) and [after at the focused anchor](../.private-review/stage-7c-4-20261210-171800/after-390-experience.png).
- Mobile appearance controls [before](../.private-review/stage-7c-4-20261210-171800/before-390-appearance.png) and [after](../.private-review/stage-7c-4-20261210-171800/after-390-appearance.png).
- [Continuous mobile interaction recording](../.private-review/stage-7c-4-20261210-171800/mobile-recruiter-journey.webm). Covers both Overview actions, Education, an experience command, mobile filtering, a project cover, Escape and focus restoration.

## I. Accessibility findings

The tests exercise meaningful button names, keyboard opening, native dialog semantics, the bounded and focusable actual-size region, close and Escape handling, correct opener focus and absence of background scrolling. Additional coverage checks focus on Contact, Education and the three entry anchors. The 44px mobile controls improve touch affordance by enlarging the actionable targets while keeping the full library’s controls visible. This is a sizing decision, not an accessibility certification. Existing automated axe checks remain in the browser suite. Physical Android, iPhone and manual screen-reader checks are launch follow-ups.

## J. Controlled performance comparison

The comparison used the saved baseline export and final default export served on loopback, installed Chrome, fresh contexts for each load and three repetitions per route and viewport. At 390 CSS pixels the browser used DPR 2; at 1440 it used DPR 1. Loads were interleaved. LCP and CLS are short-window local observations, not field or Lighthouse metrics. Script transfer is from the browser resource timing entries. Unthrottled loopback medians can move with local scheduling. The request path and selected image candidate are the direct evidence for preserved image-loading behavior.

- `/` at 390px · median LCP 264 → 248 ms. CLS 0.0000 → 0.0000. Script transfer 482,310 → 499,910 bytes. Initial unique image URLs 0 → 0. Lead candidate none.
- `/projects` at 390px · median LCP 228 → 224 ms. CLS 0.0004 → 0.0000. Script transfer 496,996 → 497,938 bytes. Initial unique image URLs 4 → 4. Lead candidate cover-768.webp.
- `/projects/memegif-studio` at 390px · median LCP 160 → 144 ms. CLS 0.0000 → 0.0000. Script transfer 491,067 → 492,035 bytes. Initial unique image URLs 1 → 1. Lead candidate cover-768.webp.
- `/` at 1440px · median LCP 184 → 168 ms. CLS 0.0000 → 0.0000. Script transfer 498,531 → 499,910 bytes. Initial unique image URLs 0 → 0. Lead candidate none.
- `/projects` at 1440px · median LCP 296 → 316 ms. CLS 0.0000 → 0.0000. Script transfer 504,460 → 505,813 bytes. Initial unique image URLs 13 → 13. Lead candidate cover-480.webp.
- `/projects/memegif-studio` at 1440px · median LCP 340 → 364 ms. CLS 0.0000 → 0.0000. Script transfer 498,531 → 499,910 bytes. Initial unique image URLs 1 → 1. Lead candidate cover-1200.webp.

At both widths, the representative case and library kept the same responsive lead candidate. All six final MemeGIF runs requested the original only after opening. At 390px, Overview script transfer increased by 17,600 bytes while the other recorded script increases were under 1.4 kB. The local LCP movements were small in either direction. Follow up on real hosted mobile transfer when deployment is authorized. [All 36 runs and image request paths](../.private-review/stage-7c-4-20261210-171800/performance.json)

## K. Regression test results

- Pinned pnpm 12.3.4 frozen installation succeeded in the isolated private fixture. The production and full registry audits reported zero known advisories.
- ESLint and TypeScript passed. Vitest passed **43/43** and static-server passed **9/9**.
- Both static builds completed. The explicitly indexable release fixture and the final default non-indexable export each passed **8/8** SEO integrity tests. Crawling remains disallowed in the final restored output.
- Full Chromium passed **67/67** and selected Firefox passed **37/37**. Selected WebKit passed **35/37**, including all 16 new refinement cases. Its two failures were in existing reload assertions, detailed below. Across the three suites, 12 axe checks passed.
- Absolute candidate assertions run at a controlled DPR 1. An exploratory WebKit run used the desktop Safari preset’s DPR 2 and requested a valid 768px derivative. The test now pins DPR 1, retaining the exact 480px and no-original-before-open assertions across all three engines.
- [Chromium](../.private-review/stage-7c-4-20261210-171800/chromium-final.json) · [Firefox](../.private-review/stage-7c-4-20261210-171800/firefox-final.json) · [WebKit](../.private-review/stage-7c-4-20261210-171800/webkit-final.json).
- The focused Chromium cover tests verified that each of the nine openers retained the responsive 480px candidate for the 390px DPR 1 test before activation, then requested and displayed the original on opening.
- The initial Chromium run found two test setup issues: the secondary-image locator matched both dialogs after the cover addition, and the repeated-anchor test did not scroll the Daira heading out of view. The assertions were retained and the selector and scroll setup corrected. Initial browser reports were kept alongside final reports.

## L. Changed files

- `components/overview-page.tsx` · professional proof point, direct Experience and Contact actions, Education destination.
- `components/experience-page-content.tsx` · existing education and entry targets made stable and focusable.
- `components/workspace-shell.tsx`, `components/command-palette.tsx` · shared hash focus and repeated anchor activation.
- `lib/contact-navigation.ts` moved to `lib/anchor-navigation.ts` · existing Contact behavior generalized for the new anchors.
- `lib/command-inventory.ts` · individual Experience destinations derived from canonical slugs.
- `components/case-study-page.tsx`, `components/case-study-lightbox.tsx` · primary-cover activation, deferred originals and a bounded actual-size view.
- `components/projects-library-page.tsx`, `app/globals.css` · shorter search placeholder, mobile spacing and targets, cover presentation, dialog sizing and anchor scroll offset.
- `tests/unit/inventory.test.ts`, `tests/e2e/portfolio.spec.ts` · canonical command destinations and browser regressions.
- `docs/STAGE-7C-FINAL-PRODUCT-REFINEMENTS.md` · this report.

## M. Backup and preservation

[Original source files, SHA-256 manifest, baseline export and private evidence](../.private-review/stage-7c-4-20261210-171800/). Prior backups were preserved. The private directory sits outside the public tree and was absent from static export. The nine projects, three experiences, 23 commands and 13 content routes remain present. The eleven original project screenshots, 25 responsive derivatives, one HowITrain image and ten social images all matched the baseline export byte-for-byte. [Asset checks](../.private-review/stage-7c-4-20261210-171800/asset-verification.json) Shared contact data and approved project content were not modified.

## N. Remaining defects and limitations

WebKit again surfaced intermittent access-control exceptions on same-origin Next prefetch payloads. In the final selected run they appeared during Thinkbox and GitHub Repository Searcher refresh tests, after the routes returned 200 and their headings rendered. An earlier Stage 7C.4 run saw the same class of exception on ColdStart. The assertions remain intact. The evidence is consistent with the Stage 7C.2 WebKit observation and does not establish a new application defect or a Safari root cause.

The previously reported ColdStart 502, LinkedIn access restriction and StarWave live-demo warning/owner decision remain part of launch review. Their approved destinations and warnings were unchanged. The exact owner-reported hosted preview, physical iPhone/Android and remote CI remain unverified. No résumé was published and no external applications were modified.

## O. Launch-readiness assessment

The refinements improve the fastest routes to professional proof while preserving the approved product identity. The evidence supports owner final review on the local export. The prior launch gates remain applicable, especially the ColdStart and StarWave owner decisions, the actual staging navigation check on physical devices, and a verified publishing, production-origin and indexing setup. No deployment or further development stage was started.
