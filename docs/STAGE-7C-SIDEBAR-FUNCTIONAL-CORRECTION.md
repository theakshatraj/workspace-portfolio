# Stage 7C sidebar functional correction

## Hosted reproduction and deployed build

On December 10, 2026, a fresh headed Chrome 158 session reproduced the reported navigation failures at [workspace-portfolio-nine.vercel.app](https://workspace-portfolio-nine.vercel.app/). From Projects, clicking Experience, About, or Contact in the sidebar left the URL and page unchanged. Selecting the same commands in the palette had the same result. Overview and Projects worked in the sidebar. Typing the destination URL directly loaded the expected page.

Vercel inspection tied the public alias to production deployment `dpl_GL1jy96waiSdrfxm5PPtErDiQCP3` for `akshdevproj-3664s-projects/workspace-portfolio`. The GitHub source was `theakshatraj/workspace-portfolio`, branch `main`, commit `0d77d31f65cc22ecc93f612ef2692e27f1d5fda5`, which matched the local baseline. The deployment built with Next.js 16.4.6 and Turbopack using `output: 'export'`. The hosted HTML also contained the current Overview and About content.

## Cause and correction

The browser traces show that the sidebar links and command palette reached the Next.js client router. The failed transitions sent requests such as `/experience?_rsc=...` with `RSC: 1`. Vercel returned HTTP 200 with an HTML document. The corresponding published `/experience.txt` and `/about.txt` files returned plain-text React Server Component data. Explicit segment prefetch files were reachable. Chrome recorded some aborted requests but no uncaught JavaScript exception during reproduction. The controlled test isolated the wrong response body and content type on the extensionless request. Contact uses the same About data request, then scrolls to `#contact`.

In a controlled browser test on the hosted site, all six actions failed before interception and all six passed when the browser received the corresponding published data file. The test checked destination URLs and rendered headings, and verified that the Contact section reached the viewport. Vercel remained untouched during the test.

The development server handled these requests directly. The previous local static server already mapped extensionless requests carrying `_rsc` to exported `.txt` files. Both environments therefore passed even though Vercel served a different response at the same request path.

The new [Vercel configuration](../vercel.json) uses conditional routes to serve the published data files for the export’s content routes when both `_rsc` and `RSC: 1` are present. Direct document requests still follow the default routing. The [local static server](../scripts/serve-static.mjs) now uses the same route definitions, and the [regression test](../tests/static-server.test.mjs) compares responses to the exported data files and checks the HTML response on the same URL without the RSC header. See [Vercel route configuration](https://vercel.com/docs/project-configuration/vercel-json#routes).

## Sidebar Search

The owner reported that pointer activation of Search failed while Ctrl+K worked. In the hosted Chrome session, the visible Search button received the click, opened the palette and focused the input. It also opened the palette in all three hosted A/B command scenarios. The click and keyboard paths both open the same palette. No separate Search cause was established, so its implementation was preserved. If the issue persists after the navigation fix is deployed, the owner’s original browser is still needed to reproduce it.

## Verification and evidence

- The production build, lint, type check and Vercel schema validation passed. All 43 unit tests and all 17 static-server and SEO export checks passed. The export still serves `Disallow: /` in `robots.txt`.
- All 78 headed Chrome checks passed across the development server and the static export. They covered normal sidebar and palette navigation, all nine project commands, keyboard and mobile interactions, anchor visibility, browser history, and navigation after closing an image preview.
- All 67 existing Chromium end-to-end tests passed using the installed Chrome executable. The bundled browser failed at launch and the aggregate pnpm script hit a Windows permissions error, so the quality gates ran individually.
- Hosted reproduction, request/response traces, browser A/B results, local acceptance results, and continuous recordings are in the private workspace directory `.private-review/sidebar-owner-diagnostic/`. The pre-change backup and baseline commit are in its `before-routing-fix/` subdirectory.
- [Local static export](http://127.0.0.1:4173/) is available on the workspace machine while the local test server runs.
- Production still serves the existing deployment. Verification against Vercel’s live routing and confirmation in the owner’s browser require an approved deployment.
