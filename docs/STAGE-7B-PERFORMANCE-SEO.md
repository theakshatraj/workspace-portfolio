# Stage 7B — Performance, Technical SEO, and Social Sharing

## Scope and baseline

Stage 7B is on `v0/stage-7b-performance-seo`, based directly on approved Stage 7A commit `6d4a21f8d26c42148144d74c3a896dad997493cf`. Stage 7A baseline and initial Stage 7B reports were recovered from the saved review evidence; final responsive-refinement reports were freshly generated for this review. All use Lighthouse 13.7.0, HeadlessChrome 153.0.0.0, the same hardened loopback static server, and separate mobile/desktop profiles. Overview, Projects, and MemeGIF Studio each have three runs per profile in all three datasets; UAV Navigation, Experience, and About are single-run observations.

The prior static export was approximately 2.86 MB. The current export is approximately 4.0 MB, including the ten deliberate social cards and updated site icons. The cards themselves total 915,465 bytes. The current export contains 13 JavaScript assets (655,085 bytes total), one CSS asset (62,891 bytes), and 11 self-hosted WOFF2 font assets (146,464 bytes total); these are static-output totals, not per-visit transfer sizes. Route-level transfer estimates are measured separately in the Lighthouse matrix. Existing project imagery is WebP; no broad image rewrite, extra production dependency, runtime image service, or new font was introduced.

## Lighthouse comparison — Stage 7A baseline to initial Stage 7B

Scores are 0–100. LCP, FCP, and TBT are milliseconds; transfer is Lighthouse's estimated total byte weight. Results are local lab measurements, not field Core Web Vitals. Navigation Lighthouse does not measure real-user INP.

| Route | Profile | Performance 7A → initial 7B | SEO 7A → initial 7B | LCP (ms) | CLS | FCP (ms) | TBT (ms) | Transfer (B) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Overview | Desktop | 100 → 100 | 100 → 63 | 325 → 325 | 0.000 → 0.000 | 325 → 325 | 0 → 0 | 741,887 → 726,149 |
| Overview | Mobile | 100 → 99 | 100 → 63 | 1,355 → 1,355 | 0.000 → 0.000 | 1,355 → 1,355 | 39 → 108 | 697,589 → 671,858 |
| Projects | Desktop | 98 → 98 | 100 → 66 | 1,084 → 1,068 | 0.000 → 0.000 | 286 → 288 | 0 → 0 | 1,479,709 → 1,480,378 |
| Projects | Mobile | 78 → 81 | 100 → 66 | 5,941 → 5,176 | 0.000 → 0.000 | 1,206 → 1,206 | 70 → 54 | 1,373,171 → 1,383,463 |
| MemeGIF Studio | Desktop | 100 → 100 | 100 → 66 | 665 → 665 | 0.000 → 0.000 | 325 → 325 | 0 → 0 | 868,559 → 845,030 |
| MemeGIF Studio | Mobile | 93 → 93 | 100 → 66 | 3,227 → 3,231 | 0.000 → 0.000 | 1,352 → 1,356 | 64 → 60 | 831,784 → 807,168 |
| UAV Navigation | Desktop | 100 → 100 | 100 → 66 | 423 → 406 | 0.000 → 0.000 | 323 → 326 | 0 → 0 | 836,251 → 820,982 |
| UAV Navigation | Mobile | 99 → 99 | 100 → 66 | 1,877 → 1,882 | 0.000 → 0.000 | 1,352 → 1,357 | 44 → 40 | 799,024 → 774,477 |
| Experience | Desktop | 100 → 100 | 100 → 66 | 680 → 682 | 0.000 → 0.000 | 323 → 325 | 0 → 0 | 764,370 → 750,694 |
| Experience | Mobile | 100 → 100 | 100 → 66 | 1,357 → 1,354 | 0.000 → 0.000 | 1,357 → 1,354 | 41 → 52 | 716,889 → 717,681 |
| About | Desktop | 100 → 100 | 100 → 63 | 322 → 324 | 0.000 → 0.000 | 322 → 324 | 0 → 0 | 739,480 → 727,828 |
| About | Mobile | 99 → 100 | 100 → 63 | 1,353 → 1,356 | 0.000 → 0.000 | 1,353 → 1,356 | 113 → 83 | 665,355 → 666,110 |

This archived baseline-to-initial comparison shows the first Stage 7B pass reduced median mobile Projects LCP from 5,941 ms to 5,176 ms, raising its score from 78 to 81. Historical CLS medians are 0.000 across all six route/profile pairs. The 63/66 initial preview SEO scores reflect intentionally non-indexable output, not release SEO. The evidence archive contains the raw Stage 7A and initial Stage 7B reports; the final evidence bundle contains the fresh responsive-refinement reports. Recreate the current matrix with:

```sh
pnpm run build
pnpm run test:serve
pnpm run audit:lighthouse -- --outdir /tmp/portfolio-lighthouse --primary-runs 3
```

The audit script uses Lighthouse 13.7.0, the Playwright-managed Chromium binary, loopback port 4173, and the fixed six-route matrix in `scripts/audit-lighthouse.mjs`. It records desktop and mobile JSON separately. Do not compare these local lab results to field data or infer production CDN behavior from the test server.

## Final Stage 7B responsive-image refinement

The final matrix uses Lighthouse 13.7.0, HeadlessChrome 153.0.0.0, the same mobile/desktop presets, six-route audit script, and hardened loopback static server. Overview, Projects, and MemeGIF Studio each have three runs per profile; the other three routes have one run per profile. Values below are medians for the three repeated routes. CLS is the raw Lighthouse cumulative-layout-shift value; historical values were recovered from the archived baseline and initial Stage 7B JSON reports.

### Overview

| Profile | Stage | Performance | LCP (ms) | CLS | FCP (ms) | TBT (ms) | Transfer (B) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | Stage 7A | 100 | 1,355 | 0.000 | 1,355 | 39 | 697,589 |
| Mobile | Initial Stage 7B | 99 | 1,355 | 0.000 | 1,355 | 108 | 671,858 |
| Mobile | Final Stage 7B | 100 | 1,355 | 0.000 | 1,355 | 71 | 671,858 |
| Desktop | Stage 7A | 100 | 325 | 0.000 | 325 | 0 | 741,887 |
| Desktop | Initial Stage 7B | 100 | 325 | 0.000 | 325 | 0 | 726,149 |
| Desktop | Final Stage 7B | 100 | 323 | 0.000 | 323 | 0 | 720,504 |

### Projects

| Profile | Stage | Performance | LCP (ms) | CLS | FCP (ms) | TBT (ms) | Transfer (B) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | Stage 7A | 78 | 5,941 | 0.000 | 1,206 | 70 | 1,373,171 |
| Mobile | Initial Stage 7B | 81 | 5,176 | 0.000 | 1,206 | 54 | 1,383,463 |
| Mobile | Final Stage 7B | 100 | 1,729 | 0.000 | 1,353 | 37 | 851,823 |
| Desktop | Stage 7A | 98 | 1,084 | 0.000 | 286 | 0 | 1,479,709 |
| Desktop | Initial Stage 7B | 98 | 1,068 | 0.000 | 288 | 0 | 1,480,378 |
| Desktop | Final Stage 7B | 100 | 364 | 0.000 | 324 | 0 | 1,038,612 |

### MemeGIF Studio

| Profile | Stage | Performance | LCP (ms) | CLS | FCP (ms) | TBT (ms) | Transfer (B) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | Stage 7A | 93 | 3,227 | 0.000 | 1,352 | 64 | 831,784 |
| Mobile | Initial Stage 7B | 93 | 3,231 | 0.000 | 1,356 | 60 | 807,168 |
| Mobile | Final Stage 7B | 99 | 1,804 | 0.000 | 1,354 | 36 | 711,406 |
| Desktop | Stage 7A | 100 | 665 | 0.000 | 325 | 0 | 868,559 |
| Desktop | Initial Stage 7B | 100 | 665 | 0.000 | 325 | 0 | 845,030 |
| Desktop | Final Stage 7B | 100 | 483 | 0.000 | 323 | 0 | 778,757 |

The final Projects mobile median improved 66.6% versus initial Stage 7B (5,176 → 1,729 ms) and its estimated transfer fell 38.4% (1,383,463 → 851,823 B); performance rose from 81 to 100. MemeGIF Studio mobile LCP improved 44.2% (3,231 → 1,804 ms), transfer fell 11.9%, and the score rose from 93 to 99. Overview LCP stayed level on mobile and improved by 3 ms on desktop; its mobile transfer was unchanged from initial Stage 7B. These are local lab results, not field Core Web Vitals or guaranteed production delivery.

### Static responsive-image implementation

The nine original approved project covers remain unchanged. Reproducible development-only `sharp` generation creates 25 WebP derivatives at the eligible 480/768/1200-pixel widths, preserving aspect ratio and never upscaling; the 734-pixel UAV cover receives only the 480-pixel derivative. Original covers total 694,384 B; derivatives add 462,076 B to the static asset set, traded for smaller viewport-appropriate downloads. The generated dimensions and individual byte sizes are included in the final evidence bundle. No runtime image service or new production dependency was added (`sharp` is a devDependency).

The responsive component preserves the original full-resolution source for enlargement. The 390px/DPR2 and 1440px/DPR2 browser test selects 768px and 480px candidates respectively; the iPhone 14/DPR3 check selected the 1200px candidate at a 352px displayed width. The Projects first thumbnail remains eager, high priority, initially discoverable, and the only prioritized Projects image; unrelated routes do not request it. Lighthouse reports the MemeGIF Studio LCP as its case-study cover, selecting `cover-768.webp` at a 374 × 191 CSS-pixel box, with high priority, eager loading, and initial-document discoverability. Projects and MemeGIF image-size audits passed; their final mobile image-delivery insights report 0 estimated avoidable bytes. Enlargement continues to use the original source.

The `public/projects/thinkbox/cover.webp` SHA-256 remains `1596885475404d5d3b3a6c372c10f4771c184952561279a32bf75fb7e987a5c3`, matching the Stage 6 baseline. The HowITrain image SHA-256 remains `4e5f231f0b2b224e52fd59670011378550423527ff53c0e312998043896197fd`, also matching. All ten social cards retain valid 1200 × 630 PNG dimensions and passed their integrity/export tests.

### Release SEO fixture

All eight SEO-export tests pass in both the default non-indexable build and the isolated indexable release fixture. Validation covers all 13 canonical URLs and sitemap entries, indexable robots metadata, the robots.txt sitemap reference, absolute social-image and JSON-LD URLs, and non-indexable error pages. A one-run Lighthouse SEO audit of the fixture Overview scored 100. The fixture used a reserved `.invalid` test origin and a copied local static export; it was not deployed, added to app metadata, or used for the preview. This score does not verify a production domain, external crawlability, deployed headers, or social crawler behavior.

### Historical data provenance

The original review archive includes 24 Stage 7A baseline reports and 24 initial Stage 7B reports. Their CLS medians are 0.000 across the six repeated route/profile combinations, matching the 0.000 medians in the fresh final matrix. All three stages now have complete, raw JSON-backed metrics; no historical metric is inferred from the text summary.

## URL and indexing policy

`lib/site-config.ts` centralizes the optional `NEXT_PUBLIC_SITE_URL` origin, URL construction, and explicit `SITE_INDEXABLE` release switch. Configured origins must be HTTPS origins only (no credentials, port, path, query, or fragment); URL paths are normalized to the portfolio's non-trailing-slash convention. With no origin, origin-dependent canonical and sitemap URLs are omitted. Indexing defaults off, and enabling it for a non-preview build requires a valid origin. Vercel preview and development builds remain non-indexable even when an origin is present. `.env.example` uses documentation-only placeholders and is not published as metadata.

No production subdomain has been confirmed or reserved. No candidate domain is embedded in the app, social images, or generated public metadata. Confirm the production hostname, configure it with `SITE_INDEXABLE=true`, and rebuild only during launch preparation. Preview protection and deployed response headers remain platform/deployment checks for later stages.

## Metadata, sitemap, robots, and structured data

Reusable metadata builders generate unique titles and descriptions for the 13 approved content routes: Overview, Projects, Experience, About, and nine case studies. Canonicals are self-referencing only when the origin is configured; query/filter state does not create indexable routes. `app/sitemap.ts` and `app/robots.ts` export static-compatible files. The sitemap includes exactly those 13 routes only for an explicitly indexable configured release; no localhost, preview, or candidate domain is emitted. Preview robots directives remain conservative, and error pages remain non-indexable.

JSON-LD is emitted through `components/json-ld.tsx` using escaped serialization. The structured-data helpers use only approved profile/project data for Person, WebSite, CreativeWork, and visible breadcrumb hierarchies. Tests validate parsing, expected identities, URLs, route consistency, and exclusion of private contact data. Structured data is not a promise of rich results or ranking changes.

## Social cards and asset generation

`public/og/default.png` and nine `public/og/projects/{slug}.png` files are deterministic 1200 × 630 PNGs. The generation script uses the installed Playwright Chromium to render static HTML, reads approved owner/project/case-study data, embeds each existing approved thumbnail without altering the source screenshot, and escapes text for HTML. It adds no production dependency or runtime route. `pnpm run generate:og` regenerates the cards and matching icons. The default card is 49 KB; project cards range from 68–130 KB. All ten images passed dimension and metadata/export tests. The privacy-cleaned Thinkbox screenshot is the source; original private screenshots and identifiers are not reintroduced.

## Verification and limits

Final rerun results: `pnpm install --frozen-lockfile`, ESLint, and TypeScript passed; Vitest passed 43/43; static-server tests passed 7/7; default non-indexable SEO export tests passed 8/8; isolated release SEO export tests passed 8/8; production static export passed; Chromium passed 46/46 including 10 axe states and responsive candidate checks; four selected Firefox checks passed 4/4 (route, category filtering, responsive candidates, Projects axe). The earlier Chromium retry exposed a hydration-timing race and Linux cannot deliver the OS Meta shortcut to page content; the test now waits for the shell hydration marker and dispatches a DOM Meta event to cover the macOS handler branch. Both `pnpm audit --prod --json` and `pnpm audit --json` report zero known advisories. Stage 7A's historical 16 selected Firefox checks remain a separate result; current Firefox scope is 4/4. WebKit and Safari remain unverified because required system libraries are unavailable. The Stage 7B branch was not pushed, so remote GitHub Actions remain unverified.

No visible portfolio layout redesign was made. The Stage 6 visual baseline, nine projects, three experiences, 23 palette commands, 13 content routes, approved image assets, navigation, filtering, keyboard behavior, dialogs, and Stage 7A testing/security foundation remain in scope and were covered by existing regression checks. Production-domain activation, preview access controls, live social-crawler previews, deployed headers/CDN behavior, physical-device testing, and field Core Web Vitals remain for the appropriate launch/deployment stage.

## Final completion status

**READY FOR FINAL APPROVAL.** The targeted responsive-image refinement, three-stage performance comparison, isolated release SEO audit, regression validation, and documentation are complete. Baseline and initial Stage 7B CLS values were recovered from the archived raw Lighthouse reports and verified as 0.000; the final three-run medians are also 0.000.

Work remains on `v0/stage-7b-performance-seo` with all Stage 7B changes uncommitted. No push, merge, deployment, domain reservation, Stage 7C work, or résumé publication was performed.
