# Stage 7C.3 as-built product, engineering and launch assessment

## Executive summary

Akshat Raj’s Personal Workspace is a static, 13-route software engineering portfolio. It gives visitors a categorized project library, nine case studies, three professional experiences, a profile and contact page, and a 23-command palette. The strongest evidence is the work itself. Gridbricks explains why forecast timing matters, Thinkbox discusses what happens when a file and its metadata get out of sync, and HowITrain connects engineering choices to a product people can understand.

The workspace identity is distinctive and coherent. Its main weakness is **speed to evidence for a recruiter**. The first screen communicates a broad engineering identity and gives a clear Projects action. It takes more browsing to reach professional experience, a concrete project story or the visible email address, especially on mobile. The palette is an effective shortcut for repeat and technical visitors. It does little to solve the first-visit problem for someone who never discovers it.

**Verdict.** Ready for an owner-reviewed staging deployment after the repository and host are agreed. Hold public promotion until the owner resolves the ColdStart and StarWave destinations, reviews the real preview on desktop and a physical phone, and confirms the publishing and indexing setup. LinkedIn, the original navigation report and WebKit’s intermittent prefetch exceptions warrant targeted checks. The project is mature enough that a second redesign, a CMS or more interaction layers would divert effort from higher-value launch work.

## Evidence and scope

- Inspected the route files, components, typed inventories, public assets, configuration, export, dependency importer and CI workflow. Reviewed the [Stage 7B performance report](STAGE-7B-PERFORMANCE-SEO.md), [Stage 7C.1B content review](STAGE-7C-CONTENT-REVIEW.md) and [Stage 7C.2 functional audit](STAGE-7C-FUNCTIONAL-AUDIT.md).
- Recaptured the current default export in Chrome at 1440 × 850 and 390 × 850 CSS pixels. The snapshots show the approved design, filtering feedback, mobile navigation, dark palette, Contact, error page and native image dialog. These are local screenshots. [Current screenshot set](../.private-review/stage-7c-3-current/)
- Reran the default export SEO suite in this assessment. Detailed functional counts, dependency advisory results, release-fixture results, and the dated external-link outcomes come from Stage 7C.2. External projects were evaluated as presented here, using the audited destination evidence. Their source quality, security and full functionality were outside this assessment.
- Verified the current output contains 155 files totaling 4,333,586 bytes. The export contains no review directory, backup manifest, résumé or environment-file paths in the inspected manifest. It uses the default crawler block and includes no production canonical origin.
- Only this document and private review evidence were created for Stage 7C.3. No application, deployment or indexing configuration was edited.

## Product identity and scope

This is a working-notebook presentation of professional work. A fixed desktop sidebar puts navigation, profile links and appearance controls in a persistent frame. The top bar names the current location. Restrained color, small labels, typography, dividers and irregularly sized project screenshots suggest an editorial reference rather than a landing-page campaign. On narrow screens the drawer preserves the same links while freeing the reading column.

The identity is convincing when a visitor moves from the introduction into a case study or experience entry. The About page explains interests in APIs, data and usable interfaces, and projects demonstrate different methods. The Overview’s positioning spans backend, full-stack and applied AI without presenting an unsupported specialty or seniority claim. The spread also dilutes recall. A recruiter can remember “software engineer who works across the stack” before they can name a concrete result or contribution.

Visitors can browse and filter projects, read case studies, open approved source and demo links, review experience and education, reach public profiles, open their email composer or copy the address, switch appearance, enlarge three eligible images, and navigate through the palette. Content and assets are compiled at build time. The scope includes no account, editor, contact form, résumé, application API, data store, CMS or user submissions. Project destinations have their own systems and constraints.

## Implemented feature inventory

This inventory counts **36 implemented capabilities**. A control shared across routes counts once. Related controls for a single workflow, such as filter toggles and clearing, stay together. The 23 palette entries are actions within the palette system. “Verified” below refers to corresponding source plus current export observation or Stage 7C.2 coverage, with limits stated.

### Workspace, navigation and content

1. **Workspace chrome.** The identity returns home and the top bar provides location context. `components/workspace-shell.tsx` combines React rendering, shared navigation and Next’s pathname. The 404 uses the same chrome. Verified across routes. The continuity makes deep links easier to orient.
2. **Desktop sidebar.** Direct Overview, Projects, Experience and About links and active-page indication use Next Link and the pathname. Projects stays active within its case studies. The panel scrolls in short viewports. Verified including landscape dimensions. This is the shortest desktop path to professional context.
3. **Mobile navigation drawer.** The top-bar menu opens a React-controlled panel with the same links, Escape, close and focus restoration. CSS locks background scroll and lets a short drawer scroll internally. Verified with touch emulation and keyboard tests. Contact and Experience are one level less visible on mobile.
4. **Project breadcrumbs and return links.** Case-study headers and footers point to the library, while the shell breadcrumb names the project. Next Link handles routes. Browser checks exercised breadcrumbs, return links and history. Returning to the generic library does not promise to retain the previous query.
5. **Overview introduction and jump.** The hero reads shared owner content and “Explore projects” jumps to the Overview’s category section. The GitHub link uses the canonical profile. Current desktop and mobile captures verify positioning. The primary action makes sense, although it does not immediately reach an individual project.
6. **Overview category shortcuts.** Six group rows derive names and counts from the project inventory. The merged Data & Reliability row passes two category parameters. Project names within a row are text, and the row opens filtered Projects. Verified in the route matrix. Groups provide orientation with little visual noise.
7. **Overview professional context.** Three working principles and Education sit below the category list. The education affordance goes to About and the footer links to GitHub. Rendering was inspected. Education’s destination has no matching education section, so the link works as profile navigation with weak informational continuity.
8. **Project library cards.** Nine cards show native responsive images, category, summary, the first five technologies and case-study/resource actions. The card title and image share a Next Link. Browser inventory and action checks passed. Cards are useful for comparison but some labels and visuals repeat information.
9. **Case-study generation and reading.** `app/projects/[slug]/page.tsx` builds approved slugs and passes matched project and case-study data into `components/case-study-page.tsx`. Hero, metadata, cover, article and back links are shared. Invalid or ineligible slugs fall through to the error path. All nine routes were covered. This is the primary evidence of engineering judgment.
10. **Selective article outline.** `components/case-study-toc.tsx` maps section IDs to fragment links on eligible longer studies. The desktop outline is hidden at smaller widths. The functional audit exercised all 12 available anchors. It helps long reading without inserting navigation into short studies.
11. **Conditional project resources.** Library and case studies expose only the configured source, demo or video actions for each project. StarWave puts the walkthrough first. Missing destinations omit the action. Link wiring was verified. Remote service availability remains independent of the portfolio.
12. **Experience chronology.** `components/experience-page-content.tsx` orders three published entries from typed data and presents role, period, contributions, technologies where supplied, and education. HowITrain includes the in-development status and external website. Entries and link were verified. This is the strongest page for evaluating real-world responsibilities.
13. **About profile.** `components/about-page-content.tsx` renders the introduction, capabilities, working principles, achievements and contact. Content comes from `lib/profile-data.ts` and shared owner data. It is a readable personal overview. Some themes overlap with the home principles and broad stack claims.
14. **Contact routing and focus.** Sidebar/drawer and palette navigate to `/about#contact`. `lib/contact-navigation.ts` handles repeated activation on About and shifts focus to the target. Direct hashes, refresh and short panels were tested. This is the main handoff for recruiting and collaboration.
15. **Outbound contact links.** About exposes the mailto address and approved GitHub/LinkedIn profiles. The sidebar exposes profiles directly. Email opens the visitor’s mail application. HTTPS links open separately with referrer/opener isolation where configured. Email address and GitHub destination were verified. The LinkedIn page itself was access-restricted during the link audit.

### Discovery, shortcuts and appearance

16. **Library text search.** `lib/project-search.ts` matches a trimmed, case-insensitive substring across title, descriptions, primary and secondary categories and technologies. It preserves display order and has no term ranking or typo tolerance. Unit and browser coverage passed. Simple matching is proportionate for nine records.
17. **Primary category filters and URL sharing.** `components/projects-library-page.tsx` combines selected categories with OR, then intersects with query matches. Repeated `category` parameters are shareable, unknown values are ignored, and Next router replacement keeps toggles from filling history. Free text lives in the component. Refresh/history checks passed. Secondary categories affect search but do not get chips.
18. **Library results feedback and reset.** A result count, clear-search control, All projects chip and combined empty-state reset keep filtering reversible. CSS wraps chips on mobile. Verified in unit/browser checks and the captured empty state. The reset is more useful than a generic dead-end error.
19. **Palette entry and lifecycle.** Desktop search trigger, mobile top-bar icon, drawer transition and Ctrl/Cmd+K open a native dialog. `WorkspaceShell` guards shortcuts in editable fields and other dialogs. The dialog handles dismissal and focus restoration. Desktop and touch emulation passed, with Cmd handling exercised through a dispatched event.
20. **Palette inventory.** `lib/command-inventory.ts` composes four page, nine project, three experience, four quick-action and three appearance commands. Publication gating keeps project commands tied to valid studies. All 23 were individually activated. Experience commands currently share one route, so individual names provide discovery rather than precise jumps.
21. **Ranked palette search.** Every whitespace-separated term must match the composite lowercased label, description or keywords. Exact, prefix and contained label phrases lead the ranking, followed by keyword/description matches and stable inventory-order ties. Query input is capped at 160 characters. Unit/browser tests passed. This is command discovery, distinct from library substring filtering.
22. **Palette keyboard and pointer control.** Combobox/listbox roles, active descendant, arrows with wraparound, active-item scrolling, Enter, Escape, click and touch are implemented in `components/command-palette.tsx`. No-match guidance and query clear are included. Axe and browser checks passed. Physical virtual-keyboard behavior remains unverified.
23. **Palette route and profile execution.** Internal actions use Next router push and close the dialog. External profile actions open a separate window with opener/referrer protections. Browser tests or instrumentation observed expected destinations. Two Gridbricks mobile transitions missed an initial development wait, then all 20 targeted tap/click attempts passed.
24. **Copy email.** Clipboard write uses the shared email address. A toast reports success after the awaited write, or an alternative if it fails. Successful readback and rejected write were exercised. This is useful when a default mail client is unavailable.
25. **Appearance choice.** Sidebar/drawer and palette share React theme state in `WorkspaceShell`. Light, dark and system map to HTML data attributes and CSS variables. System reacts to the browser’s color-scheme preference without a second theme store. Mode synchronization and system change were tested. The scoped accent and hierarchy survive both themes.
26. **Appearance persistence and fallback.** `workspace-theme` is rehydrated from localStorage after mounting. Reads and writes are guarded. Invalid or denied storage falls back to default/current page behavior. Browser tests exercised refresh, routes and denial. Post-mount hydration can permit a brief system-theme frame on an explicitly saved theme.

### Media, runtime and engineering

27. **Gallery and experience enlargement.** `components/case-study-lightbox.tsx` presents the original source for two secondary gallery images and HowITrain in native dialogs. Visible close, Escape, backdrop and focus behavior were tested. Primary project covers are display-only. Three preview entry points justify the lightweight implementation.
28. **Responsive layouts.** `app/globals.css` handles fixed sidebar/drawer switching, card reflow, image aspect treatment, stacked experience, dialog constraints and contact wrapping. Stage 7C.2 matrices passed at seven widths. Physical phones remain untested. At 390px, the filters use much of the first Projects viewport.
29. **Keyboard and semantic accessibility.** Named navigation, headings, current-page states, form controls, alt text, focus styles and reduced-motion rules are implemented across the shell and routes. Native dialogs and custom drawer focus handling were exercised. Automated checks are meaningful coverage alongside specific manual-style interactions. Screen-reader, physical touch and exhaustive contrast validation are open.
30. **Responsive cover delivery.** `components/responsive-project-image.tsx` and `lib/responsive-images.ts` expose local WebP source sets and layout-specific sizes. The first Projects thumbnail and case-study covers receive priority where intended, and other thumbnails defer. Existing image-source and priority tests passed. Full covers can still be hard to read at phone size.
31. **Static generation and fonts.** Next exports HTML, navigation payloads and bundled assets under `out/`. Geist and Geist Mono use `next/font` and self-hosted build output. A font fetch is a build dependency. The current export and direct routes were inspected. A static host handles delivery without a project runtime service.
32. **Page metadata and indexing controls.** `lib/site-config.ts`, `lib/site-metadata.ts`, `lib/seo-routes.ts` and the route files generate titles, descriptions, canonical URLs when configured, robots and sitemap. An explicit HTTPS origin and indexing switch are necessary for a release build. Preview/development remain excluded from indexing. Both policy variants were tested in Stage 7C.2.
33. **Social metadata and structured data.** The default and nine case cards, Open Graph and Twitter metadata and escaped JSON-LD come from existing templates and typed data. Without a configured origin, absolute share image URLs are omitted. Current export checks passed. Remote social cards and search display remain unverified.
34. **App error handling and site icons.** Unknown routes are represented by `app/not-found.tsx` and exported `404.html`, with a return link and non-indexable metadata. The loopback server uses a plain 404 for a missing file. SVG, Apple icon and ICO fallback support browser branding. Both error presentations and icon paths were checked.
35. **Asset and local QA tooling.** Scripts generate responsive derivatives and social art, serve the static export, and run Lighthouse. Sharp and Playwright do local build-time work. The Windows segment-file fallback is scoped to the local server. The existing asset and audit outputs are reproducible with the documented commands and required browsers.
36. **Automated quality gates and CI.** Vitest and Node tests cover inventories, search, configuration, SEO, asset delivery and the static server. Playwright covers interactions and axe states. The GitHub workflow pins action revisions and runs frozen install, build, checks and Chromium. Local evidence is strong. Remote CI and a deployed host remain unverified.

## Route map

```text
Overview /
├─ Projects /projects  [optional category query parameters]
│  ├─ /projects/memegif-studio
│  ├─ /projects/ecommerce-product-recommender
│  ├─ /projects/gridbricks
│  ├─ /projects/coldstart
│  ├─ /projects/thinkbox
│  ├─ /projects/starwave
│  ├─ /projects/github-repository-searcher
│  ├─ /projects/fintrack
│  └─ /projects/learning-based-uav-navigation
├─ Experience /experience
└─ About /about → /about#contact

Export utility documents  /404.html  /robots.txt  /sitemap.xml
```

## Route-by-route analysis

### Overview, Projects, Experience and About

- **Overview `/`.** `components/overview-page.tsx` is the scan-first route for visitors arriving cold. Recruiters learn in roughly ten seconds that Akshat is a software engineer with backend, full-stack and applied AI interests. In thirty seconds a technical manager can identify the breadth and names of nine projects, but will usually need a category or palette action for an actual engineering decision. The opening typography and “Explore projects” action are clear. Desktop Experience and Contact are one click away. Their mobile versions are behind a drawer. Principles and education contribute context further down. The strongest opportunity is a small, concrete professional proof point or a direct Experience action without turning the hero into a résumé.
- **Projects `/projects`.** The library is the browse and comparison route. It opens from the shell, category rows or palette. Search, seven counted category chips, result count and cards give a clear hierarchy, although the 390px screenshot shows most of the initial viewport used before a full card is seen. Category-first, alphabetical-within-category ordering treats entries consistently but does not establish editorial relevance. Primary categories describe applied areas, delivery scope and research at once. The merged Overview shortcut helps, but first-time visitors may not understand why full-stack and backend are related as filters. Case-study and external resource actions are explicit, images are relevant, and text search helps technical visitors more than a title-only gallery.
- **Experience `/experience`.** The best first destination for recruiters and founders. The shell and palette lead to a chronological, responsive reading layout using labeled headings and dates. HowITrain is the clearest ownership signal because it names product, access controls, payments and testing and supplies an on-page image and external site. Persist Ventures shows production media work, reliability and testing. Daira Edtech shows practical frontend and browser API contributions. Education closes the page. The typography and separation work, but the content carries substantial weight in the first entry, and named palette actions do not land on the selected role. A short experience lead on Overview would improve discovery without repeating contributions.
- **About `/about` and `#contact`.** A personal landing for collaborators with biography, capability groups, principles, achievements and Contact, rendered from the profile inventory. Compact lists are scannable, while overlap with Overview implies that the two pages could have more distinct editorial roles. Contact works as a focusable anchor and places the email, GitHub and LinkedIn together. Desktop visitors can jump directly from the sidebar. Mobile visitors first open the drawer or palette. Without a downloadable résumé, a recruiter needing a portable employment record must use the site or ask directly. That is an owner disclosure decision, not a missing route.

### Nine case studies

All nine use the static slug route, title and summary first, contextual metadata, local responsive cover with alt text, and prose. Entry points are library cards and commands, with browser sharing/direct loading also supported. Mobile places the material in one column and hides the desktop outline where applicable. Each assessment below evaluates presentation. Refer to the functional audit for exact destinations and outcomes.

- **MemeGIF Studio `/projects/memegif-studio`.** The GIF result screenshot makes the purpose legible quickly. The summary and pipeline progression explain timestamp/caption generation, deterministic FFmpeg work and partial results. This is among the most accessible cross-disciplinary entries and offers source, live and video. For a technical interview it could show input and failure boundaries with one real example, while keeping the project distinct from Persist Ventures. At mobile size the result controls are easier to see than the screenshot text.
- **Gridbricks `/projects/gridbricks`.** The strongest analytical case for a technical manager. The summary explains decision-time forecasts and the narrative makes look-ahead bias, alignment and empirical coverage concrete. Source, demo and walkthrough cover multiple depths. The dashboard cover gives context but its embedded methodology text is hard to read on a phone. A focused visual crop could expose the decision cutoff without duplicating the written explanation or adding performance claims.
- **Thinkbox `/projects/thinkbox`.** Clear product scope and a credible engineering story around metadata, access and compensating cleanup. The screenshot depicts organization and usage, using the approved privacy-cleaned asset. Source and live links are available. The short narrative communicates ownership without promising AI features. One data-flow illustration would make the failed-write scenario easier for an interviewer to scan.
- **ColdStart `/projects/coldstart`.** Historical service comparison and explainable flags are relevant to backend and reliability roles. Baseline, latency and coverage make good interview prompts, while the dashboard can feel dense to a recruiter. Source works as fallback evidence. The live action returned HTTP 502 in Stage 7C.2 and is the clearest credibility loss at the point of evaluation. A confirmed owner decision on that action is a launch gate.
- **E-commerce Product Recommender `/projects/ecommerce-product-recommender`.** The distinction between catalog similarity, collaborative activity and cold-start ranking provides actual depth. The cover and separate enlargeable catalog show the shopper path, and source is available. The explanation layer is presented as optional. A concrete ranking tradeoff would improve interview usefulness without claiming accuracy. More UI screenshots would add little.
- **Learning-Based UAV Navigation `/projects/learning-based-uav-navigation`.** Research breadth and collaborative attribution are clear. The explanation separates predicted directions from simulated paths and the gallery offers a simulation view in addition to trajectory evidence. Source is available. Scope stays qualitative and simulation-bound. The project can show more evaluated results when approved methods and author attribution exist. The current study should stand as a research example alongside more immediately readable product work.
- **Fintrack `/projects/fintrack`.** Sample transactions, charts and role simulation make the frontend demonstration easy to recognize. The source and live dashboard make it inspectable. The narrative is thinner than the backend case studies, especially on how transaction edits propagate through derived views. Approved source evidence could support a small state-and-data example. The case study should retain its sample-data boundary.
- **GitHub Repository Searcher `/projects/github-repository-searcher`.** The summary sets expectations for a backend with persistence. IDs, upserts, migrations, database queries and Testcontainers make this an efficient technical-interview entry. The API screenshot is useful context and source is the sole action. A short request/response or integration test example would be more useful to an engineer than more screenshots. There is no advertised live Swagger deployment.
- **StarWave `/projects/starwave`.** The first full-stack project gives the collection career context. Its user workflow is easy to understand and Express/MySQL persistence is concrete. The cover looks like an earlier product, which is consistent with the story. The walkthrough is first, and the live link appears alongside an explicit plaintext-password warning on the case study. The walkthrough alone can prove the workflow without guiding visitors toward an unsafe account flow.

### Exported 404

The recovery page in `app/not-found.tsx` has a recognizable heading, simple explanation and direct Overview action inside the normal workspace. It works visually on desktop and mobile. The local static test server intentionally differs from deployment hosting by sending plain text for a missing file. A production smoke check should confirm HTTP 404 status with the styled document, including an invalid project slug.

## User journeys

The assessment replayed the core navigation of all four journeys on the current export. Each reached its expected case study or Contact heading. The time estimates below are editorial judgments, since no external participants were timed. [Journey replay results](../.private-review/stage-7c-3-current/journeys.json)

- **Recruiter, 30–60 seconds.** Start on Overview, scan the role and areas of work, then use Experience and optionally Projects. Look at HowITrain contributions and follow Contact or copy the email. The fast path is clear on desktop. Mobile adds a drawer tap for both Experience and Contact. A concrete contribution next to the introduction and an owner-approved résumé would reduce effort when the visitor has to share a candidate internally.
- **Technical hiring manager.** Open Projects, search “Spring Boot” or enter the backend category, open GitHub Repository Searcher and inspect its source. Return to the library, open Gridbricks and look at the cutoffs, error and coverage discussion. Both paths give usable technical questions. Two search semantics and generic “Live demo” labels require some learning, but the distinction between source, walkthrough and report is helpful.
- **Startup founder or freelance client.** Open Experience and inspect HowITrain, then Thinkbox or StarWave for execution across layers. Follow Contact to start a conversation. The product descriptions communicate practical work more convincingly than the skills list. ColdStart’s unavailable demo and StarWave’s account risk could distract from that credibility.
- **Mobile social visitor.** Land at Overview or a case study, use the top-bar drawer for route changes, and open Projects or Contact. A Projects search result can be reached without horizontal scrolling. The palette can jump directly to a known term, but the icon and two independent search boxes make it easy to miss the distinction. Contact focus and scrolling work in the tested viewport. Real in-app browser, OS keyboard and on-device touch behavior require a final smoke pass.

## Architecture and data flow

```mermaid
flowchart TD
  A["Typed content and owner settings"] --> B["Next.js App Router build"]
  C["Local images, responsive sizes and font setup"] --> B
  D["Origin and index policy"] --> B
  B --> E["Route components and approved slug generation"]
  B --> F["Metadata, JSON-LD, robots and sitemap"]
  E --> G["out: HTML, route payloads and assets"]
  F --> G
  G --> H["Browser renders and hydrates React client components"]
  H --> I["Shell, project filters, command palette, dialogs"]
  I --> J["History, system appearance, localStorage and clipboard"]
  I --> K["Approved third-party links and mailto"]
```

Development runs Next’s dev server with compilation and hot reload. Build-time route code validates configuration, selects approved slugs, emits HTML and client navigation payloads, and copies public resources. Experience also checks image availability locally. About, case-study content and page metadata can be generated before deployment. The browser hydrates the shell, library controls, palette and dialogs. Native image requests use local sources. Third-party authentication, media hosting and operations happen only on the destinations those links open. Vercel is a prospective static host. The application requires no deployed Next backend.

```mermaid
flowchart LR
  P["portfolio-data.ts"] --> O["Overview category groups"]
  P --> L["Projects and substring filter"]
  P --> R["Slug eligibility and resource links"]
  S["case-study-content.ts"] --> R
  S --> M["Case title, share description and JSON-LD"]
  R --> M
  W["workspace-data.ts"] --> X["Shell, education, Contact and Person schema"]
  E["experience-data.ts"] --> Q["Experience entries"]
  A["profile-data.ts"] --> B["About"]
  W --> C["Generated palette inventory"]
  P --> C
  E --> C
  R --> T["Static project HTML"]
  M --> T
```

The type and regression suite protect IDs, counts, ordering, routes, links, screenshot sizes and approval states. The data is canonical for contact and project link URLs. Narrative summaries, search-supporting descriptions, article leads, titles and raster social text represent separate editorial surfaces. They can drift because some are intentionally separate strings and generated image files require manual refresh. Inventory tests enforce consistency but cannot certify factual claims.

**Maintenance workflow.**

- To add a project, define its typed inventory row, slug and matched case study, add approved images and links, update inventory expectations and confirmed route counts, regenerate required assets, and run tests/build. The route, commands and sitemap derive from canonical content. The Overview grouping and category taxonomy need review if a new classification is introduced.
- To update a project or external URL, edit its inventory/content first, then inspect its card, case study, palette search and rendered metadata. A link value should need one data change. Project narrative and actual destination evidence still need review.
- To update Experience or Contact, edit `experience-data.ts` or `workspace-data.ts` respectively. Rebuild and check reused command labels, routes and public mail/profile attributes. Keep approved biography and achievements in `profile-data.ts`.
- To replace a screenshot, confirm approval and redact private content at the source, update intrinsic dimensions, alt and caption, and run `pnpm run generate:project-images`. Check source selection and the full image. Neither a caption nor CSS can redact bits in a downloaded original.
- Run `pnpm run generate:og` after changing a share description or the input art if the card should change. Inspect the ten images before updating the export. The fallback ICO added in Stage 7C.2 is a separate compatibility asset and should be revisited if the mark changes.
- For a future résumé, obtain and inspect an approved public PDF, choose which contact information to publish, verify accessible text, add one intentional location and consider crawler behavior. There is no published résumé route or automatic résumé workflow.

## Technology stack and dependency assessment

- **Next.js 16.4.6 and React/React DOM 19.2.4.** Core implementation for App Router, client interactions, static output, metadata and fonts. A smaller static generator with targeted scripts could serve the same basic content, but replacing a working build would sacrifice shared navigation and tests. Generated route-segment fetches and hydration are real complexity costs.
- **Lucide React 1.17.0.** Used for consistent icons in navigation, filters and dialogs. A small hand-managed icon set could suffice, but dependency cost is weighed against clarity and icon consistency.
- **Base UI, class-variance-authority, clsx and tailwind-merge.** The first two support the generic `components/ui/button.tsx`, and the latter two back `lib/utils.ts`. Source inspection found no route importing that button or class helper directly. These are scaffold candidates for removal once verified across all consumers. Their presence in the lockfile does not prove that visitors download them.
- **Vercel Analytics.** Declared in `package.json` and locked at 1.6.1. No Analytics import or mounted analytics component was found in the inspected app source. Treat analytics as inactive in this build and keep deployment-level injection separate when reviewing privacy.
- **Tailwind CSS 4.3.3, its PostCSS adapter, PostCSS and tw-animate-css.** The CSS build uses the Tailwind import and utility support, but much of the actual design is maintained as semantic class CSS in `app/globals.css`. The animation stylesheet is imported. Verify generated rules and class usage before deciding whether it provides enough value. Native CSS is already the dominant design layer.
- **TypeScript 5.7.3, Node/React types, ESLint 9.39.5 and Next ESLint config.** Catch inventory, component and framework issues. Private review files are excluded from both lint and TypeScript. Strict typing and pinned tooling are justified by how many routes and outputs share data.
- **pnpm 12.3.4, Node 24 in CI, pinned lockfile and Turbopack.** Reproducible install and build foundation. The lockfile shows exact versions under declared ranges. Base UI pulls date-related peers from the resolution graph, while Next brings its compiler/runtime tree. Development suites use Vite transitively through Vitest. Avoid equating any of that install graph with route JavaScript transfer.
- **Sharp 0.35.6, Playwright 1.65.2, axe 4.14.1, Vitest 5.1.2, Node test runner and Lighthouse 13.7.0 via the script.** These support image derivation, social-card generation, browser/keyboard assertions, inventory and SEO tests, and historical lab performance. Sharp builds assets ahead of time. Browser binaries and Lighthouse tooling remain development costs.
- **GitHub Actions and prospective Vercel hosting.** Repository workflow exists and has read-only permissions and failure artifact upload. Vercel is a deployment decision still to be configured. The plain local static server is for testing and is the practical local serving command for exported files. The declared `next start` script is a misleading default for a static-export workflow.

## Rendered design and visual quality

The desktop capture shows restrained warm-white surfaces, a slightly inset gray sidebar, a burnt-orange accent and subtle borders. Geist sets clear reading levels. Mono and small captions add a technical mood without dominating the page. The hero and section labels have a recognizable hierarchy. Wide whitespace works on Overview and Experience. Repeated small gray labels and separators can also make the product read like documentation, particularly in sparse case-study metadata blocks. [Desktop Overview](../.private-review/stage-7c-3-current/1440-overview.png) · [Desktop Experience](../.private-review/stage-7c-3-current/1440-experience.png) · [Gridbricks](../.private-review/stage-7c-3-current/1440-case-study.png)

Cards communicate what the products do through real interfaces. Their varied screenshot detail gives them character, but some embedded text is too small on mobile. The case-study reading column and image treatment feel consistent across projects. The experience page’s image breaks up text and demonstrates product context. About is calm and approachable, though professional proof and contact still require separate visits or a direct anchor. [Mobile Projects](../.private-review/stage-7c-3-current/390-projects.png) · [Mobile About](../.private-review/stage-7c-3-current/390-about.png) · [Mobile Contact](../.private-review/stage-7c-3-current/390-contact.png)

Dark mode changes surfaces and contrast while preserving structure. Tool dialogs use an outline, dimmed backdrop and straightforward controls. The two compact close/clear symbols in the palette are visually close, but their accessible names distinguish them. No-results feedback gives an action and the 404 is plain and legible. The mobile drawer and the first-screen filter stack make the mobile experience feel more tool-like than inviting. Preserve the restrained visual identity and address hierarchy before considering decorative change. [Dark palette](../.private-review/stage-7c-3-current/390-dark-palette.png) · [Mobile drawer](../.private-review/stage-7c-3-current/390-drawer.png) · [Image dialog](../.private-review/stage-7c-3-current/390-image-dialog.png) · [Empty search](../.private-review/stage-7c-3-current/390-empty.png) · [404](../.private-review/stage-7c-3-current/390-404.png)

## Performance

**Stage 7B Lighthouse lab results.** The final mobile performance scores for Overview, Projects and MemeGIF were 100, 100 and 99. Median LCP was 1,355 ms, 1,729 ms and 1,804 ms respectively. Desktop medians were 323 ms, 364 ms and 483 ms. Median CLS was 0 in those runs. Responsive changes reduced Projects mobile LCP from 5,176 to 1,729 ms against the initial Stage 7B pass, with estimated transfer from 1,383,463 to 851,823 bytes. These medians describe the local throttled lab protocol. [Stage 7B measurements](STAGE-7B-PERFORMANCE-SEO.md)

**Stage 7C.2 local regression.** The unthrottled same-machine check used three fresh runs per profile and route. At 390px, median LCP moved from 168 to 152 ms on Overview, 200 to 232 ms on Projects, and 220 to 240 ms on MemeGIF. At 1440px the changes were 268 to 240, 240 to 248 and 168 to 164 ms. CLS remained zero and measured script transfer increased by 435 bytes in each comparison. Small movements in either direction in this sample do not predict field performance. Final mobile script transfers of roughly 482–497 kB also show the practical cost of a shared interactive React shell for a small editorial collection. [Regression methods and results](STAGE-7C-FUNCTIONAL-AUDIT.md#q-performance-and-seo-preservation)

**Current architecture.** The full export weighs 4,333,586 bytes, including 849,316 bytes in `_next/static`, 915,465 bytes in ten share PNGs, and 1,333,454 bytes of public project images and derivatives. These asset groups are disk inventory, not a single navigation transfer. The 25 local WebP cover derivatives, eager high-priority route images, lazy library images, intrinsic dimensions, and self-hosted font output are sensible investments. Social art is requested by preview consumers rather than by ordinary page rendering. CSS currently comprises Tailwind processing and a substantial shared stylesheet. Fonts still require a reproducible build-time acquisition path. The remaining actionable performance issue is production validation, particularly cold mobile network and cache behavior, rather than another large lab exercise.

## SEO and discoverability

`lib/site-metadata.ts` supplies unique content titles and descriptions and configures Open Graph and Twitter descriptions, with a case-specific card when the origin is configured. `lib/structured-data.ts` emits Person data on Overview. With a configured origin, it adds WebSite data there and CreativeWork and breadcrumb data on case-study routes. The Projects page has a visible workspace breadcrumb and metadata. `components/json-ld.tsx` escapes serialized content. The SVG mark, Apple asset and fallback ICO are complementary. The 404 has its own title, recovery action and noindex handling.

`lib/site-config.ts` validates a plain HTTPS production origin. `SITE_INDEXABLE=true` requires that origin for an indexable build. Vercel preview/development policy overrides the flag. Canonicals and absolute share asset URLs need the origin. Indexable release output advertises the sitemap and includes 13 content paths without filters, fragments or the error page. The current export has a crawler disallow rule, an empty sitemap, no production canonical and representative noindex metadata. No new release fixture or indexing change was performed during this assessment. The default SEO test contains a check conditional on indexable output. The positive release-path evidence comes from the earlier dedicated fixture.

**Readiness.** The app can emit the technical inputs for indexing and sharing. Search engines and social crawlers still need a public, stable, reachable production origin. Search results, rich results and ranking remain unproven. Robots policy is crawler guidance and provides no preview authentication. Use hosting access controls for genuinely private previews, and verify what those controls permit social crawlers to see before interpreting a missing card. [Vercel deployment protection](https://vercel.com/docs/deployment-protection)

## Accessibility

The pages expose meaningful headings, landmarks, descriptive alt text and distinct accessible link/button names. The shell indicates the active route, and Contact uses focusable anchored navigation after the Stage 7C.2 fixes. The native dialogs provide useful browser behavior supplemented by explicit close handling, focus restoration and shortcut guards. The palette uses combobox and listbox semantics, plus result and clipboard feedback. Focus indicators and reduced-motion styling are in CSS. Twelve recorded axe states passed across the executed suites, including the tested dialog, mobile and appearance states. This coverage supports the tested conditions.

At 390px the main menu and search buttons were 40 × 40 CSS pixels, drawer links about 40px high, filters 36px, project action links around 34px and appearance buttons about 25 × 24. Inline metadata and controls can feel small. Increasing the practical hit area for frequently used links and theme toggles is sensible where it does not increase clutter. Verify dialog announcements, result navigation, repeated Contact focus and reading order with VoiceOver or another screen reader. Physical keyboard overlays, zoom and full contrast review remain open. No compliance certification is warranted.

## Security, privacy and reliability

Static delivery reduces the application’s backend and credential surface. The portfolio stores a theme preference and uses the clipboard for an approved public address. Both operations handle failure. Client-exposed origin/config values are public build inputs. No account, app database or project credentials should be introduced to support ordinary portfolio activity. The public email may attract unsolicited mail. It is an explicit contact decision and is kept out of structured data in the tested export.

Most outbound project and profile actions isolate opened tabs. Privacy depends on reviewing what gets copied into the public tree and what external destinations do. The Thinkbox cover and the HowITrain asset match the documented hashes in Stage 7C.2. Local server file lookups check the resolved root before serving and the tests cover the Windows segment mapping as well as the boundary. Production response headers, TLS behavior, and custom 404 status are hosting checks. The ignore entry and inspected export protect the current review files from ordinary publication. A future repository upload, archive or sync still needs a staging-file review.

StarWave is the most important visitor-safety issue. The warning is honest, and the walkthrough is available. A visitor can still leave the warning context by following the live action directly from the Projects library. Recommend an owner-approved walkthrough-only release unless the demo’s credential handling is repaired and independently rechecked. This assessment did not modify or exercise its signup path. ColdStart’s observed 502, LinkedIn’s access challenge and WebKit’s intermittent same-origin prefetch exceptions are separate reliability issues.

The Stage 7C.2 production/full lockfile audits returned zero known advisories at that time. They are historical results. Review the release build again because advisories, transitive resolutions and remote services can change.

## Engineering quality and maintainability

The strongest decisions are typed content inventories, clear source versus presentation separation, theme and clipboard failure handling, and tests for actual exported files rather than only development routes. Shared responsive-image rules and route-derived metadata avoid inconsistency. Another developer can follow the data from `lib/` to route and client code, especially with the test documentation and the two diagrams.

The heaviest piece for the scale is the combination of an App Router hydrated shell and a command system with ranked search, dialog lifecycle, focus and storage. The palette earns some complexity by giving rapid direct access to case studies and common actions. A command per experience that all lands at the same place overstates the granularity. The shared CSS file has multiple responsive and refinement blocks, which raises the cost of safe visual edits. The active user journeys benefit more from a clear source contract and a useful proof point than from another abstraction.

**Discrepancies and cleanup candidates.** `lib/case-study-evidence.ts` exports an empty registry. `ArchitectureDiagram` is an optional type and architecture CSS exists, while the current case-study template does not render diagrams. The scaffold `SectionPage`, generic button path, placeholder public assets and declared analytics package appear unused on actual routes. The exported public placeholders increase release inventory without carrying visible value. A package is not a live visitor feature. CI exercises the default SEO path and Chromium, while the positive release fixture and selected Firefox/WebKit checks are currently separate local evidence. The README-style setup should prefer the static serving command after export and document environment variables explicitly. The workspace has no Git metadata or verified remote pipeline. This matters for knowing which source and configuration produced a deployed artifact.

## Functional verification and practical gaps

- **Final local Stage 7C.2 gates.** 43 Vitest, 9 static-server, 51 Chromium, 21 selected Firefox and 21 selected WebKit tests passed. Axe states are part of those browser tests. Both SEO suites passed 8/8. The Stage 7C.3 default SEO rerun also passed 8/8. These runs exercise overlapping behavior and should not be summed into a unique feature count.
- **Matrix and interactions.** Stage 7C.2 recorded 550 custom and supplemental checks, with 548 passing in the recorded runs. The two development Gridbricks palette misses passed on targeted rerun, 20/20. Seven viewport widths covered 91 route/width pairs. This is supplemental verification overlapping the browser suites. The current assessment used the existing export and did not rerun the complete QA suite.
- **WebKit.** The final serialized suite passed. Earlier parallel and narrower runs showed intermittent prefetch exceptions during reload. Test the real preview in Safari and observe whether the exceptions affect navigation, focus or visible error states. Successful serial runs do not resolve the intermittent mechanism.
- **External destinations.** The dated 7C.2 check found 18 expected destinations of 20 HTTPS links, a 502 for ColdStart and an access challenge for LinkedIn. The approved mailto and copy mechanism were checked locally. Live external behavior after that check remains uncertain.
- **Publishing gaps.** The original owner-reported preview was unavailable, so the exact Experience and About failure context remains unknown. Remote CI, production deployment, physical Android/iPhone and screen-reader testing remain unverified. The first three have direct release impact. Physical-device and a short assistive-technology pass should be staged before broad promotion.

## Comparison to common portfolio patterns

- **Conventional single page.** It puts introduction, work history and contact close together, which tends to suit rapid recruiter scans and uses fewer navigation transitions. This workspace trades some of that speed for deep links, stronger article structure and less content competing in one viewport. Static hosting can be equally sound in both models.
- **Template gallery.** A uniform gallery is easy to build and maintain, and thumbnails provide an immediate browsing affordance. This implementation adds project categories, contextual case-study pages and technical decisions that are more valuable in interviews. The project cards, technology tags and demo links themselves are conventional.
- **Documentation-style portfolio.** Detailed pages, restrained layout and an outline help engineers read in depth. This site shares that utility and sometimes shares its visual reserve or repetitive metadata. A clearer first-screen professional proof point would keep the site personal and purposeful.
- **Interactive workspace.** The persistent shell, palette and shared appearance controls create the strongest differentiation and demonstrate frontend craft. They come with dialog/focus, history and browser state work. Typed data and static export put a practical ceiling on maintenance compared with an account-driven workspace. Accessibility and performance depend on the actual interactions and measurements in each implementation, regardless of pattern.

## Reasoned scorecard

These are product judgments on a ten-point scale. A 5 means usable with material friction, 8 means strong for the intended use with identifiable gaps, and 10 would require strong evidence that meaningful friction is absent. Test counts and measurements remain in their own sections.

- **Visual design 8, originality 8.** The warm editorial shell is cohesive and recognizable. Low-contrast-looking secondary metadata and recurring dividers can feel documentation-like.
- **User experience 7, mobile 7.** Desktop navigation and case-study recovery are clear. The drawer and first-viewport filter stack cost mobile time. Physical mobile verification is pending.
- **Recruiter appeal 7, professional positioning 8.** The engineering identity is accurate and broad. The strongest experience proof and contact information appear after a route or drawer interaction.
- **Project presentation 8, technical sophistication 8.** Distinct engineering decisions and solid interactive state handling demonstrate substantive craft. Some cases are necessarily short, and screenshot zoom gaps reduce mobile reading depth. The product is sophisticated for a static portfolio of this scale.
- **Engineering quality 8, maintainability 7.** Typed data, tested export and guarded edge cases are strengths. Shared CSS, duplicate editorial surfaces, unused scaffolding and the manual release fixture make future edits more involved.
- **Performance 8, accessibility 7.** The lab and regression evidence support the current image strategy. Runtime JavaScript and physical/assistive verification leave room to improve.
- **SEO readiness 8, functional reliability 7, production readiness 6.** Release metadata is built and tested, and local workflows pass. External reliability, preview reconciliation and publishing have yet to be validated on the actual host.

## Improvement register

### Must resolve before public promotion

- **L01 · Publishing and safe origin.** Current state is a local export and dormant CI. Establish a reviewed source publication path, run remote CI, confirm Vercel project/environment rules, verify preview protection, and validate the production origin and indexing gate. Evidence is the local-only workflow and current noindex output. Benefit is a reproducible, private-files-safe release. Medium effort and medium configuration risk. Required.
- **L02 · ColdStart link.** The live demo returned 502. Restore and verify it or get owner approval for a labeled, source-only or otherwise honest alternative. Benefit is a credible project path. Low portfolio effort, potentially higher service repair effort, and low risk for an approved link-only change. Required as an owner decision.
- **L03 · StarWave exposure.** The walkthrough works and the case study warns about plaintext passwords, but the library also offers the live destination. Recommend walkthrough-only until an approved safe demo is confirmed. Benefit is avoiding unnecessary account risk. Low effort and low risk as a link-only decision. Required as an owner decision.
- **L04 · Owner preview navigation and physical smoke.** The original failure environment was unavailable, and WebKit had intermittent prefetch errors. Run Experience, About and Contact from the staged shell and repeated Contact from About on actual desktop and a physical iPhone or Android phone. Include source/case links and reload. Escalate a visible failure before promotion. Low–medium effort, low risk. Required for confidence in the affected workflow.

### Recommended before launch

- **L05 · LinkedIn destination.** Verify the public profile in an ordinary logged-out browser and on the intended mobile entry path. The previous reCAPTCHA or redirect limited verification. Owner should confirm the canonical destination if public access differs. Low effort and risk. Recommended, with email and GitHub providing other contact paths.
- **L06 · Recruiter shortcut and résumé decision.** Overview currently promotes project browsing. A clearly visible Experience or Contact action, or one approved specific proof point, would shorten the evaluator’s path. Decide separately whether a privacy-reviewed résumé is appropriate. Evidence is the first-screen capture and current absent résumé. Low effort and low risk for the action, with medium disclosure risk for a PDF. Recommended, independent of indexing.
- **L07 · Small accessibility pass.** Prioritize real-device drawer, virtual keyboard, dialogs, target sizing and a basic screen-reader workflow. Evidence is the measured 25 × 24 appearance controls and the automated-only limits. Improve compact controls if on-device tapping is difficult. Low–medium effort and low risk. Recommended.

### Post-launch, after feedback

- **L08 · Selective cover enlargement.** The two secondary galleries and HowITrain enlarge today. Large dashboard or API text is hard to read at 390px. Reuse the native dialog selectively for cases with meaningful fine detail, preserve optimized initial source selection and defer full-resolution downloads. Medium effort and low–medium performance/focus risk. Useful, optional.
- **L09 · Better technical proof where approved.** Add one concrete input/output, data flow or tradeoff in selected thin studies using actual project evidence, especially Fintrack and research. More numbers or screenshots alone will not increase credibility. Medium effort, medium editorial risk. Optional.
- **L10 · Navigation and taxonomy refinements.** Observe first-time browsing before collapsing categories or reordering projects. Consider explaining the distinction between library search and palette search, and aligning the Overview education link with visible education. Evidence is the mobile chip stack, duplicated search affordance and About destination. Low–medium effort and low risk. Optional.
- **L11 · Engineering cleanup and WebKit follow-up.** Trim demonstrably unused scaffold dependencies/assets, consolidate CSS cautiously, clarify static serving and consider automating the positive release fixture. Preserve optional tools that have a clear maintainer. Track WebKit refresh events from real staging, then isolate the framework/browser condition before changing prefetch policy. Medium effort and medium regression risk. Defer cleanup, but pursue a WebKit fix before broader release if it visibly affects users.

### Not recommended

- **L12 · CMS, account system, richer search or decorative redesign.** Nine curated projects and occasional copy updates fit source-based editing and local filtering. A CMS adds authentication and publishing maintenance. Fuzzy search, extra modes, and decorative effects add behavior without a demonstrated visitor need. High relative cost and unnecessary risk. No launch value established.

## Concrete release checklist

### Before authorizing a public deployment

1. Resolve the owner decisions on ColdStart and StarWave. Confirm LinkedIn, GitHub and approved email locally and on staging. Decide whether a résumé is intentionally omitted or approved for publication.
2. Choose an approved source repository or synchronization path. Inspect the publication list and exclude private review files, backups, environment values and local artifacts. Run remote GitHub CI from the intended release revision.
3. Configure a Vercel project for the static Next build with Node/pnpm consistent with the verified environment. Use an owner-approved generated project subdomain if a custom domain is unnecessary. Confirm the exact stable URL and availability in the dashboard. This assessment did not select or reserve one. [Vercel domains](https://vercel.com/docs/domains/working-with-domains)
4. Keep preview non-indexable and apply independent preview access controls if needed. On the actual preview, have the owner reproduce the original navigation sequence, then try direct, repeated and refreshed Contact, project filter links, case-study actions and a bad route. Include desktop and physical mobile. Check a representative screen-reader route and dialog.
5. Approve the exact HTTPS production origin and release build configuration. Keep preview variables distinct. Set `NEXT_PUBLIC_SITE_URL` to that origin and enable `SITE_INDEXABLE` only for the intentional public release. Use the already-tested positive export checks against the approved configuration before promotion.

### During and immediately after the authorized release

1. Deploy the approved artifact and verify all 13 live content paths and an invalid slug, HTTP status and error appearance, sidebar/drawer entries, project navigation, Contact hash/focus and email link.
2. Verify actual production robots, the 13-route sitemap, absolute canonicals, JSON-LD and Open Graph images. Confirm previews still carry the intended protection and index policy. Check a representative social share in the actual crawler context. Review response headers, document types, TLS, caching and direct access to share cards and responsive covers.
3. Measure a production mobile and desktop sample on Overview, Projects and a case study. Record throttling conditions and keep lab comparisons separate from later field measurements. If the real preview or live site fails the core navigation, pause promotion and resolve that workflow.

### After launch

Use real visitor feedback to decide whether to make Experience/Contact more prominent, expand selected cover images, offer a résumé, or refine the category taxonomy. Inspect real mobile performance and browser reliability as evidence becomes available. Update the underlying work and case studies when there is new proof to share. Keep CSS and scaffolding cleanup separate from the release so it can be measured and reviewed on its own.

## Final verdict

The portfolio is an as-built software engineering workspace with enough depth to support recruiter and interview conversations. The design communicates careful engineering and a recognizable point of view, most clearly when it shows concrete work. The largest remaining gains come from presentation order, verified external destinations and safe release operations. The palette, typed data and static output are already a credible technical demonstration. Further broad development would add complexity with little return. Finish the owner decisions and hosted checks, then improve specific journeys based on observed friction.
