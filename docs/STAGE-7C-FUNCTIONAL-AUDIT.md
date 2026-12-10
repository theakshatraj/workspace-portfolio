# Stage 7C.2 functional audit

## A. Executive summary

The audit reproduced short sidebars and drawers that prevented Contact activation, repeat Contact requests that left the visitor at the old scroll position, and an uncaught browser-storage error. It also found background scrolling behind two overlays, missing static prefetch responses on Windows, a missing browser fallback favicon, and one stale browser-test selector.

The instrumented matrices and supplemental audit recorded 550 checks across the two local environments (548 passed in the recorded runs). The register contains seven fixed application or tooling issues, one external outage and one intermittent WebKit reliability issue.

Of 20 HTTPS destinations, 18 rendered the expected public landing or watch page. The ColdStart live demo returned HTTP 502, and the LinkedIn profile could not be verified beyond a challenge or redirect. The approved mailto address and clipboard readback were verified locally. Approved destinations and editorial copy remain in place.

## B. Test environments

- Development at `http://127.0.0.1:4176` using `npm run dev -- --hostname 127.0.0.1 --port 4176`.
- Actual production static export served on loopback at ports 4173 and 4177 using `scripts/serve-static.mjs`. This host is a local approximation. The owner’s original preview URL or build was unavailable.
- Windows with Node 24.14.1, pnpm 12.3.4 for frozen installation and registry audits, Next.js 16.4.6, React 19.2.4 and Playwright 1.65.2. The custom matrix used installed Chrome 158.0.8127.108. The framework-pinned browser builds supplied the Chromium, Firefox and WebKit suite coverage.
- Fresh browser contexts, appearance persistence over reload and routes, direct and internal navigation, desktop mouse use, touch emulation, keyboard controls, and reduced-motion checks.

## C. Feature and test inventory

- **Shell navigation and identity.** `components/workspace-shell.tsx` renders the workspace links, active state, breadcrumbs, home identity, sidebar and mobile drawer. Custom navigation matrix plus Playwright route, mobile and focus cases.
- **Overview actions.** `components/overview-page.tsx` renders the Projects anchor, six linked category groups, counts, project library link, education link and GitHub links. Category destinations and counts are covered by the custom matrix and Playwright. Grouped project names are text within category links.
- **Project search and filtering.** `components/projects-library-page.tsx`, `lib/project-search.ts` and `lib/portfolio-data.ts` provide case-insensitive substring search, combined query and filter state, empty feedback, resets, and category query parameters. Unit, browser, deep-link, refresh, and history coverage.
- **Project cards and case studies.** `components/case-study-page.tsx`, `components/case-study-toc.tsx` and `lib/case-study-content.ts` provide metadata, resources, project breadcrumbs, back links and section anchors. Browser route, image and project card checks plus exported resource inventory. The supplemental pass checked every existing table-of-contents anchor and breadcrumb.
- **Cover images and galleries.** `components/responsive-project-image.tsx`, `lib/responsive-images.ts` and `components/case-study-lightbox.tsx` distinguish cover rendering from the two gallery previews and one Experience preview. Density selection and successful image loading were checked. The plain case-study covers have no zoom control in the approved implementation.
- **Experience, About and contact.** `components/experience-page-content.tsx`, `components/about-page-content.tsx`, `lib/contact-navigation.ts`, `lib/experience-data.ts` and `lib/profile-data.ts` cover three experience entries, Education, the About content, and the email/profile actions. Navigation, focus, image, clipboard and link evidence follow.
- **Palette and appearance.** `components/command-palette.tsx`, `lib/command-inventory.ts`, `components/workspace-shell.tsx` and `app/globals.css` cover triggers, shortcuts, search, dismissal, appearance, theme persistence and modal/drawer behavior. Unit search, browser interaction, axe and individual command coverage below.
- **Metadata, 404 and hosting.** `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts`, `lib/site-config.ts`, `lib/site-metadata.ts`, `lib/structured-data.ts`, `next.config.mjs` and `scripts/serve-static.mjs` are checked by static-server and both SEO suites. Unknown URLs on the local test host return plain text 404. The exported `/404.html` supplies the portfolio’s error page.

## D. Route verification matrix

- **Overview** · `/` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history covered by navigation matrix or incoming project history.
- **Projects** · `/projects` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history covered by navigation matrix or incoming project history.
- **Experience** · `/experience` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history covered by navigation matrix or incoming project history.
- **About** · `/about` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history covered by navigation matrix or incoming project history.
- **MemeGIF Studio** · `/projects/memegif-studio` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **E-commerce Product Recommender** · `/projects/ecommerce-product-recommender` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **Gridbricks** · `/projects/gridbricks` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **ColdStart** · `/projects/coldstart` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **Thinkbox** · `/projects/thinkbox` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **StarWave** · `/projects/starwave` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **GitHub Repository Searcher** · `/projects/github-repository-searcher` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **Fintrack** · `/projects/fintrack` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.
- **Learning-Based UAV Navigation** · `/projects/learning-based-uav-navigation` · direct and refresh desktop/mobile, development pass/pass, static pass/pass · incoming command pass · history pass.

## E. Reported Experience, About and Contact behavior

- **Experience.** 104/104 in the first complete post-change route matrix. The matrix covered every starting route and both navigation surfaces in desktop and mobile contexts.
- **About.** 103/104 in the first complete post-change route matrix. The matrix covered every starting route and both navigation surfaces in desktop and mobile contexts.
- **Contact.** 103/104 in the first complete post-change route matrix. The matrix covered every starting route and both navigation surfaces in desktop and mobile contexts.
- Direct Experience and normal sidebar navigation worked locally. No original-host or caching root cause was established for Experience or About.
- Contact failures were reproduced at 690 × 360, 768 × 440 and 844 × 390 and on repeat activation after scrolling away from an already selected hash. The fixes make the short sidebar and drawer scrollable and explicitly bring the existing hash target back into view. The Contact section is now a focus target.
- Two development palette transitions from Gridbricks were missed during a 5-second wait in the long-running mouse-driven mobile sweep. The targeted rerun recorded 20/20 with fresh emulated taps and clicks. The raw records preserve the initial failures and subsequent outcomes.
- The exact preview, browser state and device conditions from the owner report were unavailable. Clearing an old preview build or assigning that issue a cause would require that environment.

## F. Projects library

- The library has nine rows in the approved order across seven primary categories. Overview count links, URL selection, title and image-card links, category and technology searches, mixed case, whitespace and no-result/reset behavior were exercised by matrix and suite.
- Filtered deep link and refresh plus combined filtering and search were pass. A separate development browser history exercise returned to the existing two-category URL and its three rows. Category button changes use history replacement by design.
- Search remains substring based. Every case study exposes only its existing project destinations. Static candidate selection and the Thinkbox cover were validated by API and browser tests.

## G. Case studies

- **MemeGIF Studio.** Card navigation, browser return/forward and back link pass. Source, live demo and walkthrough.
- **E-commerce Product Recommender.** Card navigation, browser return/forward and back link pass. Source and one enlarged catalog gallery image.
- **Gridbricks.** Card navigation, browser return/forward and back link pass. Source, live demo and walkthrough.
- **ColdStart.** Card navigation, browser return/forward and back link pass. Source and an externally unavailable live demo.
- **Thinkbox.** Card navigation, browser return/forward and back link pass. Source and live demo. The approved privacy-cleaned cover is retained.
- **StarWave.** Card navigation, browser return/forward and back link pass. Walkthrough precedes the live demo. The plaintext-password notice is visible. No credentials were entered.
- **GitHub Repository Searcher.** Card navigation, browser return/forward and back link pass. Source action only. The page does not advertise a hosted API or Swagger UI.
- **Fintrack.** Card navigation, browser return/forward and back link pass. Source and live demo.
- **Learning-Based UAV Navigation.** Card navigation, browser return/forward and back link pass. Source and one enlarged simulation gallery image.

## H. Experience, About and contact

- Experience entries remained HowITrain, Persist Ventures and Daira Edtech in approved order. Education and the HowITrain website are present. Its preview opens the existing mobile image.
- About retains the approved biography, technical areas, principles, achievements and Contact. Direct loading and refresh of the hash were checked from a fresh page, with the visible heading and keyboard focus checked in regression tests.
- The approved mailto, GitHub and LinkedIn attributes are present. Chromium tests cover clipboard success with readback and simulated rejection without a success notice. No email was sent and no accounts were used.

## I. Individual command results

- **Overview** · pass.
- **Projects** · pass.
- **About** · pass.
- **Experience** · pass.
- **HowITrain** · pass.
- **Persist Ventures** · pass.
- **Daira Edtech** · pass.
- **Open GitHub profile** · pass · https://github.com/theakshatraj.
- **Open LinkedIn profile** · pass · https://linkedin.com/in/akshat-raj-096118274.
- **Contact** · pass.
- **Copy email address** · pass · clipboard readback.
- **Light theme** · pass.
- **Dark theme** · pass.
- **System theme** · pass.
- **MemeGIF Studio** · pass.
- **E-commerce Product Recommender** · pass.
- **Gridbricks** · pass.
- **ColdStart** · pass.
- **Thinkbox** · pass.
- **StarWave** · pass.
- **GitHub Repository Searcher** · pass.
- **Fintrack** · pass.
- **Learning-Based UAV Navigation** · pass.

The individual external buttons were activated with their window-open arguments observed, and destinations were verified separately. The suite also covers Ctrl+K, a dispatched Meta+K handler event, focused search, multiple terms, arrows, Enter, Escape, empty results, focus restoration, outside click, and blocking shortcuts while typing or while an image dialog is open.

## J. Appearance

- Light, dark and system controls and commands were exercised. Existing Chromium tests cover emulated operating-system changes, route and refresh persistence, and synchronization with sidebar controls.
- Blocked-storage retest in static and development · pass and pass. Storage denial now leaves current-page appearance usable. Persistence requires available browser storage.
- Axe covered the two explicit theme states. Theme flashing was not measured instrumentally.

## K. Images and dialogs

- `/experience` preview opens and loads the original, closes with the button, Escape and backdrop, and restores opener focus where checked · pass.
- `/projects/ecommerce-product-recommender` preview opens and loads the original, closes with the button, Escape and backdrop, and restores opener focus where checked · pass.
- `/projects/learning-based-uav-navigation` preview opens and loads the original, closes with the button, Escape and backdrop, and restores opener focus where checked · pass.
- Chromium tests cover keyboard focus containment in the mobile drawer and shortcut isolation with an image open. Browser wheel checks captured background movement behind the palette and drawer before the scroll lock. The image dialog did not move the background in that probe.
- Gallery preview count is two, one per gallery page. The HowITrain preview is separate. Native dialog scrolling remains available within its viewport.

## L. External destination inventory

HTTP results come from public GET requests and fresh Chrome navigations without authentication. Shared sidebar links are available via the mobile drawer too. No redirect was observed except where shown.

- [https://github.com/theakshatraj](https://github.com/theakshatraj) · view profile or source. “GitHub” on all 13 routes (shared shell) · also a palette action. GET 200. Browser 200. Observed “Akshat Raj theakshatraj”. working landing page.
- [https://linkedin.com/in/akshat-raj-096118274](https://linkedin.com/in/akshat-raj-096118274) · view professional profile. “LinkedIn” on all 13 routes (shared shell) · also a palette action. GET 200. Redirected to https://www.linkedin.com/in/akshat-raj-096118274. Observed “Checking your browser - reCAPTCHA”. access restricted or verification incomplete.
- [https://github.com/theakshatraj/product-recommender](https://github.com/theakshatraj/product-recommender) · view profile or source. “Source” on `/projects` · “View source” on `/projects/ecommerce-product-recommender`. GET 200. Browser 200. Observed “🛍️ E-commerce Product Recommender System”. working landing page.
- [https://github.com/theakshatraj/ai-gif-generator](https://github.com/theakshatraj/ai-gif-generator) · view profile or source. “Source” on `/projects` · “View source” on `/projects/memegif-studio`. GET 200. Browser 200. Observed “🎬 AI GIF Generator”. working landing page.
- [https://ai-gif-generator.vercel.app/](https://ai-gif-generator.vercel.app/) · open the linked product. “Live demo” on `/projects`, `/projects/memegif-studio`. GET 200. Browser 200. Observed “Turn Videos into Viral GIFs”. working landing page.
- [https://www.youtube.com/watch?v=gUuDciOe4u0&t=3s](https://www.youtube.com/watch?v=gUuDciOe4u0&t=3s) · watch project walkthrough. “Watch demo” on `/projects`, `/projects/memegif-studio`. GET 200. Browser 200. Observed “Project Update| AI Video-to-GIF generator| Feedback update - YouTube”. working watch page with player status OK.
- [https://github.com/theakshatraj/kjhwr](https://github.com/theakshatraj/kjhwr) · view profile or source. “Source” on `/projects` · “View source” on `/projects/gridbricks`. GET 200. Browser 200. Observed “Wind Forecast Decision Portal”. working landing page.
- [https://gridbricks-three.vercel.app/](https://gridbricks-three.vercel.app/) · open the linked product. “Live demo” on `/projects`, `/projects/gridbricks`. GET 200. Browser 200. Observed “Wind Forecast Decision Portal”. working landing page.
- [https://www.youtube.com/watch?v=1Q9Vn3ZTlQM](https://www.youtube.com/watch?v=1Q9Vn3ZTlQM) · watch project walkthrough. “Watch demo” on `/projects`, `/projects/gridbricks`. GET 200. Browser 200. Observed “Gridbricks | Wind Forecast Decision Portal — Product Demo & Technical Walkthrough - YouTube”. working watch page with player status OK.
- [https://github.com/theakshatraj/coldstart](https://github.com/theakshatraj/coldstart) · view profile or source. “Source” on `/projects` · “View source” on `/projects/coldstart`. GET 200. Browser 200. Observed “ColdStart”. working landing page.
- [https://coldstart-048d.onrender.com/](https://coldstart-048d.onrender.com/) · open the linked product. “Live demo” on `/projects`, `/projects/coldstart`. GET 502. Browser 502. Observed “Bad Gateway”. temporarily unavailable in both probes.
- [https://www.youtube.com/watch?v=raAGs1JHG-0&t=279s](https://www.youtube.com/watch?v=raAGs1JHG-0&t=279s) · watch project walkthrough. “Watch demo” on `/projects`, `/projects/starwave`. GET 200. Browser 200. Observed “StarWave — Real-time Event Booking with Influencers | Built with AngularJS & Node.js - YouTube”. working watch page with player status OK.
- [https://starwave-48dr.onrender.com/](https://starwave-48dr.onrender.com/) · open the linked product. “Live demo · browse only” on `/projects` · “Live demo” on `/projects/starwave`. GET 200. Browser 200. Observed “Connect, Coll”. working landing page.
- [https://github.com/theakshatraj/thinkbox](https://github.com/theakshatraj/thinkbox) · view profile or source. “Source” on `/projects` · “View source” on `/projects/thinkbox`. GET 200. Browser 200. Observed “Thinkbox”. working landing page.
- [https://thinkbox-drive.vercel.app/](https://thinkbox-drive.vercel.app/) · open the linked product. “Live demo” on `/projects`, `/projects/thinkbox`. GET 200. Browser 200. Observed “Your files. One beautiful place.”. working landing page.
- [https://github.com/theakshatraj/github-repository-searcher](https://github.com/theakshatraj/github-repository-searcher) · view profile or source. “Source” on `/projects` · “View source” on `/projects/github-repository-searcher`. GET 200. Browser 200. Observed “GitHub Repository Searcher”. working landing page.
- [https://github.com/theakshatraj/fintrack](https://github.com/theakshatraj/fintrack) · view profile or source. “Source” on `/projects` · “View source” on `/projects/fintrack`. GET 200. Browser 200. Observed “fintrack — Finance Dashboard”. working landing page.
- [https://fintrack-aksh.vercel.app/](https://fintrack-aksh.vercel.app/) · open the linked product. “Live demo” on `/projects`, `/projects/fintrack`. GET 200. Browser 200. Observed “Fintrack”. working landing page.
- [https://github.com/theakshatraj/uav-snn-navigation](https://github.com/theakshatraj/uav-snn-navigation) · view profile or source. “Source” on `/projects` · “View source” on `/projects/learning-based-uav-navigation`. GET 200. Browser 200. Observed “UAV SNN Navigation”. working landing page.
- [https://www.howitrain.com/](https://www.howitrain.com/) · open the linked product. “Visit website” on `/experience`. GET 200. Browser 200. Observed “HOW I TRAIN.”. working landing page.
- [mailto:live.akshatraj@gmail.com](mailto:live.akshatraj@gmail.com) · open the visitor’s email composer. “live.akshatraj@gmail.com” on `/about` · same address used by Copy email. approved address matched. Composer launch was not exercised.

StarWave took about 16.6 seconds on the first GET and responded correctly on the browser follow-up. ColdStart returned Render’s Bad Gateway page in both checks. LinkedIn returned a reCAPTCHA page on GET and redirected to the www host in Chrome. No replacement links were guessed.

## M. Responsive and accessibility findings

- Viewport matrix 91/91 across 320, 375, 390, 768, 1024, 1440, 1920 CSS pixels, using a shorter 768-pixel landscape-style view as well as portrait and desktop. The 690 × 360 regression explicitly exercises internal scrolling in the short mobile drawer.
- Axe states across the executed suites · 12 passed out of 12 recorded. Keyboard-only navigation, dialog focus, reduced motion and status labels were exercised in automated interactions.
- Short desktop-style sidebar retests · 3/3. The supplemental checks passed 42/42, including all existing outline links, all seven category buttons, expected resource targets, and the exported 404.
- At 390 CSS pixels, the menu and palette triggers measured 40 × 40, filter chips 36 pixels high, project action links 34 pixels high, drawer links 40 pixels high, appearance buttons 25 × 24, and palette rows 55 pixels high. Raw CSS-pixel bounding boxes are in `touch-dimensions.json`.
- Native virtual keyboard behavior, physical Android/iOS, assistive technology and manual contrast at every state were not verified. Touch, OS appearance and Meta key coverage were emulated where stated.

## N. Defect register

- **7C2-01 · P1 · Contact on short mobile drawers.** On About at 690 × 360, Contact existed below the visible mobile drawer. At 768 × 440 and 844 × 390 it was also unreachable from the desktop-style sidebar. Both fixed navigation panels now scroll internally. Regression reaches Contact, dismisses the drawer and confirms focus. Changed `app/globals.css` and the browser spec.
- **7C2-02 · P2 · Repeated Contact activation.** With `/about#contact` loaded, scrolling to the top and selecting Contact again left `scrollY` at zero. Next’s same-destination navigation did not reapply the anchor scroll. Both surfaces now focus the contact target and explicitly scroll on a repeated destination. Regression checks sidebar and palette, viewport and focus. Changed shell, palette, About and `lib/contact-navigation.ts`.
- **7C2-03 · P1 · Workspace crash when storage is denied.** A thrown SecurityError during theme initialization unmounted the page in the baseline. Theme reads and writes now tolerate storage failure. Regression changes appearance and navigates without a page exception. Changed the shell and browser spec.
- **7C2-04 · P2 · Background scrolling under overlays.** A wheel over the drawer or palette backdrop moved the underlying page 360 pixels per gesture. Overflow is now locked on the root while either overlay is open. Closed overlays release the root and the mobile transition restores focus. Changed CSS and browser spec.
- **7C2-05 · P2 · Local static segment prefetch.** Windows emitted nested route-segment files while Next requested dotted filenames. The host returned 404 for those payloads, generating console errors even when navigation eventually completed. Local fallback maps the known segment format through the existing root-bound file lookup. Static-server regression covers About and a project payload. No production routing configuration was changed.
- **7C2-06 · P3 · Stale Thinkbox browser assertion.** One of 46 stock baseline browser tests searched for the previous alt text. The browser test now finds the approved cover by its stable path and checks a descriptive label and successful load. The unit test still pins the cover hash. Changed the browser spec.
- **7C2-07 · P2 · ColdStart hosted demo.** Both public probes returned 502. Root cause requires the service owner’s hosting logs. This external issue remains open. The approved link stays visible.
- **7C2-08 · P3 · Fallback favicon returned 404.** Chrome requested the conventional favicon address during project history navigation, although the normal SVG metadata was present. Added an ICO version of the approved mark and a response test. Existing icon metadata and social images are preserved.
- **7C2-09 · P2 · Intermittent WebKit prefetch exceptions on reload.** Four route tests in the parallel fixture suite reported access-control exceptions on same-origin Next prefetch requests. A narrow default-build diagnostic reproduced the symptom on Thinkbox and UAV research, with cancellations observed on some requests. The page rendered and the serialized WebKit suite was rerun. A browser/framework root cause and Safari impact are unverified. This remains open.

No P0 defect was found. Seven fixes comprise two P1, three P2 and two P3 issues. Two P2 issues remain open. The two Gridbricks mobile palette misses are kept as observations pending a reproducible application root cause. They are not counted as confirmed defects.

## O. Changed files and backup

Original paths and hashes are in `.private-review/stage-7c-2-20261210-162525/SHA256SUMS.txt`. The audit checked 59 baseline files. The earlier backups are preserved. The root ignore rule and the public/static asset boundaries keep the evidence outside publication.

- `app/globals.css` · short sidebar and drawer scrolling, plus background scroll lock.
- `components/workspace-shell.tsx` · defensive appearance storage, Contact dispatch and focus.
- `components/command-palette.tsx` · repeat Contact activation.
- `components/about-page-content.tsx` · focusable Contact anchor.
- `scripts/serve-static.mjs` · serve Windows-exported segment prefetch paths.
- `tests/static-server.test.mjs` · segment prefetch and fallback favicon coverage.
- `tests/e2e/portfolio.spec.ts` · focused UI regressions and stable cover assertion.
- `eslint.config.mjs` · private audit files excluded from application lint.
- `tsconfig.json` · private audit copies excluded from application typechecking.
- `lib/contact-navigation.ts` · new shared handling for the Contact anchor.
- `public/favicon.ico` · new fallback using the existing workspace icon.
- `docs/STAGE-7C-FUNCTIONAL-AUDIT.md` · this report.

## P. Regression and quality gates

- Frozen-lockfile installation passed with pinned pnpm 12.3.4 in an isolated dependency directory. The installed Windows pnpm wrapper failed to invoke the pinned executable for the original browser command. The suites ran against the existing static-server script started directly.
- ESLint and TypeScript passed. Vitest passed all 43 tests, including inventory and contact data. Static server passed all nine tests.
- Production build and release-fixture SEO passed. The non-indexable static export was rebuilt afterward, with the default SEO suite passing 8/8. The release-fixture suite passed 8/8.
- chromium · 51 passed, 0 failed, 0 flaky and 0 skipped in 51 recorded tests. Full suite.
- firefox · 21 passed, 0 failed, 0 flaky and 0 skipped in 21 recorded tests. Selected route, responsive image, axe and regression tests.
- webkit · 21 passed, 0 failed, 0 flaky and 0 skipped in 21 recorded tests. Selected route, responsive image, axe and regression tests.
- Production and full registry audits found zero known advisories at the time checked.

## Q. Performance and SEO preservation

- Responsive cover derivatives, source covers, image preload policy, Geist fonts, static export, schema data, favicon and social-card architecture were retained. The Thinkbox and HowITrain images match the Stage 7B hashes. The final default export has no fixture origin and disallows crawling.
- The short same-machine comparison uses fresh Chrome contexts and three unthrottled runs per route/profile on each export. It does not reproduce Stage 7B Lighthouse throttling or represent field Core Web Vitals.
- `/` at 390px · median LCP 168 → 152 ms. Median CLS 0.000 → 0.000. Script transfer 481875 → 482310 bytes.
- `/projects` at 390px · median LCP 200 → 232 ms. Median CLS 0.000 → 0.000. Script transfer 496561 → 496996 bytes.
- `/projects/memegif-studio` at 390px · median LCP 220 → 240 ms. Median CLS 0.000 → 0.000. Script transfer 490632 → 491067 bytes.
- `/` at 1440px · median LCP 268 → 240 ms. Median CLS 0.000 → 0.000. Script transfer 498096 → 498531 bytes.
- `/projects` at 1440px · median LCP 240 → 248 ms. Median CLS 0.000 → 0.000. Script transfer 504025 → 504460 bytes.
- `/projects/memegif-studio` at 1440px · median LCP 168 → 164 ms. Median CLS 0.000 → 0.000. Script transfer 498096 → 498531 bytes.

## R. Remaining limitations

- The owner’s exact preview and failure state, Vercel deployment behavior, real mobile devices and OS virtual keyboards remain unverified.
- The ColdStart external deployment still returns 502. LinkedIn profile contents remain unverified. External demos were checked at landing or watch-page level and authenticated or destructive features were outside this audit.
- WebKit refresh checks had intermittent prefetch exceptions in earlier runs even where the serialized retest passed. The exact browser/framework cause and Safari impact are unverified.
- No broad manual screen-reader review or claim of WCAG compliance was made. The local evidence concerns the tested automated and keyboard states.
- The current export is deliberately non-indexable. Hosting, final hostname and production release checks remain separate.

## S. Health assessment and evidence

The portfolio’s central pages, project discovery and contact workflows are functional in the tested local configurations subject to the recorded browser and environment limits. Its principal known public failure is an unavailable ColdStart deployment. Intermittent WebKit prefetch exceptions remain a cross-browser reliability limitation. Validate the owner’s original environment and the external destinations before treating the launch experience as fully verified.

- [Private audit evidence](../.private-review/stage-7c-2-20261210-162525) · screenshots and raw browser matrices. See `baseline-short-drawer.png`, `targeted-storage-contact-before.json`, `final-static-browser.json` and `final-dev-browser.json`.
- [Chromium report](../.private-review/stage-7c-2-20261210-162525/chromium-final.json) · [Firefox report](../.private-review/stage-7c-2-20261210-162525/firefox-final.json) · [WebKit report](../.private-review/stage-7c-2-20261210-162525/webkit-final.json).
- [External browser observations](../.private-review/stage-7c-2-20261210-162525/external-browser.json) · [GET results](../.private-review/stage-7c-2-20261210-162525/external-get.json) · [Performance comparison](../.private-review/stage-7c-2-20261210-162525/performance-comparison.json).
- [Continuous mobile QA recording](../.private-review/stage-7c-2-20261210-162525/mobile-navigation.webm).
- No deployment, publication, Stage 7C.3 work or editorial rewrite was part of this audit.

