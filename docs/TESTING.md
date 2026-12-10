# Testing and security review

## Environment and quality commands

- Node.js 24.x; pnpm 12.3.4 (`packageManager` is pinned in `package.json`).
- `pnpm install --frozen-lockfile` verifies the committed dependency graph.
- `pnpm run lint`, `pnpm run typecheck`, `pnpm run test`, and `pnpm run build` cover static analysis, types, unit tests, and the Next.js static export.
- `pnpm run test:seo` checks the completed `out/` export for route metadata, canonical and indexing policy, sitemap and robots output, structured data, the single above-the-fold Projects image preload, portfolio site icons, and social-card image dimensions.
- `pnpm run test:static-server` runs Node's built-in test runner against the completed `out/` export. It is also run by `pnpm run test:e2e` and CI after the export build.
- `pnpm run test:e2e` builds the export, tests the local-only static server, then runs Chromium browser tests.
- `pnpm run generate:og` regenerates the default and project social cards plus the matching SVG, Apple touch, light, and dark site icons from the project assets.
- `pnpm run audit:lighthouse -- --outdir <directory> --primary-runs 3` records mobile and desktop reports for the home and Projects routes; it uses the loopback static-export server on port 4173.
- `pnpm run test:e2e:cross-browser` runs the configured Firefox and WebKit projects where their browser binaries and system dependencies are available.

The test server is a small local test utility, not a production application server or production dependency. It binds to `127.0.0.1` by default and serves only the generated `out/` tree.

## Dependency audit: investigation and remediation

Audits were run with pnpm 12.3.4 using machine-readable output (`pnpm audit --json` and `pnpm audit --prod --json`). Counts below are advisory records by severity; they are not counts of independently exploitable flaws. The full Stage 7A pre-remediation audit contained 33 distinct advisory identifiers.

| Audit snapshot | Production tree | Full tree | Notes |
| --- | --- | --- | --- |
| Stage 6 baseline `282aebaadfa69e52736ff9a7a56d390ae5f15758` | 1 critical, 4 high, 24 moderate, 4 low | 1 critical, 4 high, 24 moderate, 4 low | The baseline installed `shadcn` 4.19.0 as a production dependency; all 33 advisory records were reachable through its CLI/tooling dependency graph. |
| Stage 7A before this remediation | 0 known advisories | 1 critical, 4 high, 24 moderate, 4 low | Stage 7A moved `shadcn` to devDependencies, removing it from the production tree. New ESLint dependencies added additional paths for four existing advisory IDs (three `cross-spawn` advisories and one `zod` advisory), not new unique identifiers. |
| After removing unused CLI and updating compatible transitive resolutions | 0 | 0 | Confirmed by both machine-readable audit commands. No overrides or new production dependencies were added. |

### Advisory-level baseline and Stage 7A records

Every row was transitive (no affected package was a direct application dependency). Except where indicated as an additional Stage 7A lint-tool path, these advisory IDs and package versions were present in the Stage 6 baseline through `shadcn`; the CLI move changed their environment classification, not their identifier. The baseline path begins `shadcn>…`; the expanded Stage 7A paths below show the npm audit path format (`.>` means the project root). Paths shown are representative parent chains from the machine-readable audit; duplicate paths to the same package did not create additional advisory records.

| Advisory | Package @ installed version | Affected range → patched | Severity | Parent dependency path; use/exposure assessment |
| --- | --- | --- | --- | --- |
| GHSA-v422-hmwv-36x6 | body-parser @ 2.2.2 | `>=2.0.0 <2.3.0` → `>=2.3.0` | Low | `.>shadcn>@modelcontextprotocol/sdk>express>body-parser` — CLI only; vulnerable request-body parser not used by this site. |
| GHSA-xgm2-5f3f-mvvc | hono @ 4.12.25 | `>=4.3.3 <4.12.27` → `>=4.12.27` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only framework; no app server routes use it. |
| GHSA-hvrm-45r6-mjfj | hono @ 4.12.25 | `>=4.11.8 <4.12.27` → `>=4.12.27` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only SSR context behavior; no app request handling. |
| GHSA-w62v-xxxg-mg59 | hono @ 4.12.25 | `>=4.0.0 <4.12.27` → `>=4.12.27` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only JSX utility; no site rendering path. |
| GHSA-8j4g-w8fx-2239 | hono @ 4.12.25 | `<4.12.34` → `>=4.12.34` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only CORS middleware; no site request path. |
| GHSA-f23p-vx2j-j53r | hono @ 4.12.25 | `>=3.8.0 <4.12.34` → `>=4.12.34` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only SSR helper; no site request path. |
| GHSA-79qm-7rj5-m7r9 | hono @ 4.12.25 | `>=4.7.0 <4.12.34` → `>=4.12.34` | Low | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only proxy helper; no site request path. |
| GHSA-54fx-42gc-7vw4 | hono @ 4.12.25 | `>=4.12.0 <4.12.34` → `>=4.12.34` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>hono` — CLI-only language middleware; no site request path. |
| GHSA-frvp-7c67-39w9 | @hono/node-server @ 1.19.14 | `<1.19.15` → `>=1.19.15` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server` — its Windows path handling is not part of the local static server. |
| GHSA-w9m9-85wc-3x92 | postcss-selector-parser @ 7.1.1 | `>=7.1.0 <7.1.3` → `>=7.1.3` | Low | `.>shadcn>postcss-selector-parser` — CLI-only selector parsing; no application stylesheet runtime parser. |
| GHSA-x5fp-wj9c-mxmx | qs @ 6.15.2 | `>=6.14.2 <=6.15.3` → `>=6.15.4` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>express>qs` — CLI-only query parser; no app HTTP service. |
| GHSA-4mjr-xmp4-gh2g | qs @ 6.15.2 | `>=2.2.5 <6.16.0` → `>=6.16.0` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>express>qs` — CLI-only query parser; no app HTTP service. |
| GHSA-gqvv-2mrq-wpjv | hono @ 4.12.25 | `<4.13.5` → `>=4.13.5` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only server adapter. |
| GHSA-g6gw-c38x-mqfc | hono @ 4.12.25 | `<4.13.5` → `>=4.13.5` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only server adapter. |
| GHSA-crvj-82cr-hjcx | hono @ 4.12.25 | `<4.13.5` → `>=4.13.5` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only server adapter. |
| GHSA-hxh3-vqpv-xpqv | hono @ 4.12.25 | `<4.13.7` → `>=4.13.7` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only server adapter. |
| GHSA-5r4p-p66f-jhc7 | hono @ 4.12.25 | `>=4.12.4 <4.13.11` → `>=4.13.11` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only server adapter. |
| GHSA-mrhx-c7xc-m3w5 | zod @ 3.25.76 | `<4.6.6` → `>=4.6.6` | High | Baseline: `.>shadcn>zod`; Stage 7A also added `.>eslint-config-next>eslint-plugin-react-hooks>zod-validation-error>zod`. Tool/schema parsing only; no site-controlled network input was found. |
| GHSA-27r3-jxmh-p828 | body-parser @ 2.2.2 | `>=2.0.0 <2.4.0` → `>=2.4.0` | High | `.>shadcn>@modelcontextprotocol/sdk>express>body-parser` — CLI-only parser; no app HTTP service. |
| GHSA-rj75-hqrm-r3gf | postcss-selector-parser @ 7.1.1 | `>=7.0.0 <7.1.6` → `>=7.1.6` | Moderate | `.>shadcn>postcss-selector-parser` — CLI-only selector parsing. |
| GHSA-rmxm-3fg6-px4f | @hono/node-server @ 1.19.14 | `>=1.19.10 <2.1.3` → `>=2.1.3` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server` — CLI-only static middleware. |
| GHSA-6pq8-jhm2-2vcw | qs @ 6.15.2 | `>=6.7.0 <=6.16.0` → `>=6.16.1` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>express>qs` — CLI-only query parser. |
| GHSA-g3hv-75wg-m249 | minimatch @ 10.2.5 | `>=7.0.0 <11.0.1` → `>=11.0.1` | Moderate | `.>shadcn>ts-morph>@ts-morph/common>minimatch` — CLI-only glob processing. |
| GHSA-jpvv-r467-5p4w | @hono/node-server @ 1.19.14 | `<1.19.18` → `>=1.19.18` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server` — CLI-only server adapter. |
| GHSA-4m76-xfj5-7975 | hono @ 4.12.25 | `<4.13.16` → `>=4.13.16` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only framework. |
| GHSA-h7mg-cq63-vhpq | hono @ 4.12.25 | `>=4.1.4 <=4.13.15` → `>=4.13.16` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only framework. |
| GHSA-46wx-v44x-9hh2 | hono @ 4.12.25 | `<4.13.16` → `>=4.13.16` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only framework. |
| GHSA-4h7h-rv7c-7m2v | hono @ 4.12.25 | `>=4.5.1 <=4.13.15` → `>=4.13.16` | Moderate | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only framework. |
| GHSA-3gg2-335m-rxc6 | hono @ 4.12.25 | `>=3.12.0 <=4.13.15` → `>=4.13.16` | Low | `.>shadcn>@modelcontextprotocol/sdk>@hono/node-server>hono` — CLI-only framework. |
| GHSA-ghv9-86vm-4v8m | cross-spawn @ 7.0.6 | `>=7.0.0 <7.1.0` → `>=7.1.0` | Critical | Baseline: `.>shadcn>execa>cross-spawn`; Stage 7A also `.>eslint-config-next>eslint-plugin-react>eslint>cross-spawn`. Transitive command runner; no project script runs untrusted commands. |
| GHSA-c859-jr93-m5j4 | minimatch @ 10.2.5 | `>=7.4.0 <=11.0.7` → `>=11.0.8` | Moderate | `.>shadcn>ts-morph>@ts-morph/common>minimatch` — CLI-only glob processing. |
| GHSA-m6qr-m48x-3xhh | cross-spawn @ 7.0.6 | `>=7.0.4 <7.1.0` → `>=7.1.0` | High | Baseline: `.>shadcn>execa>cross-spawn`; Stage 7A also `.>eslint-config-next>eslint-plugin-react>eslint>cross-spawn`. Same package path as the critical advisory; distinct advisory record, not a separate direct dependency. |
| GHSA-w3gc-668g-rf8f | cross-spawn @ 7.0.6 | `>=7.0.0 <7.1.1` → `>=7.1.1` | High | Baseline: `.>shadcn>execa>cross-spawn`; Stage 7A also `.>eslint-config-next>eslint-plugin-react>eslint>cross-spawn`. Same package path as the critical advisory. |

**Remediation:** removed direct `shadcn` 4.19.0 devDependency after verifying it was not imported and no package script, build, test, CI step, or generated-component workflow invokes it. `components.json` and all generated UI components were retained. Developers can invoke a pinned version on demand with `pnpm dlx shadcn@4.19.0 …` when intentionally generating or maintaining components; avoid restoring it as an application runtime dependency.

Updated only compatible transitive resolutions in `pnpm-lock.yaml` using `pnpm update --no-save cross-spawn zod`: `cross-spawn` 7.0.6 → 7.1.2 (all applicable advisories patched at 7.1.1 or earlier) and `zod` 3.25.76 → 4.6.7 (patched at 4.6.6). The parent ranges accept these versions: ESLint requests `cross-spawn ^7.0.6`; `eslint-plugin-react-hooks` and `zod-validation-error` declare Zod peer ranges `^3.25.0 || ^4.0.0`. No pnpm override was needed. Keep these lockfile updates while parent ranges remain compatible; if either parent tightens its supported range, update its owning tool or remove the obsolete resolution rather than retaining an incompatible override.

### Risk assessment and audit limitations

The initial reports described advisory volume, not confirmed exploitability. The shadcn-only vulnerable packages were installed for local/CI dependency resolution but the CLI was not invoked by application scripts or CI; its HTTP/SSR middleware is not exposed by the portfolio. Prior to removal, a developer intentionally invoking the CLI could exercise its own parser or child-process paths, so the development-toolchain exposure was not zero. The added ESLint dependency graph shared `cross-spawn` and Zod advisories; actual exploitability would depend on vulnerable functionality receiving attacker-controlled arguments or schemas. No such untrusted input path was identified in the site or workflow. The critical cross-spawn advisory was treated as actionable despite this limited exposure and patched, not accepted on the basis of the package being development-only.

A package audit reports known version ranges; it does not prove absence of vulnerabilities. Post-remediation production and full-tree audits both return zero known advisories. This is not a claim that the project is completely secure.

## ESLint compatibility

ESLint remains 9.39.5; neither ESLint nor the Next.js framework packages were upgraded for the audit. `eslint-config-next@16.4.6` declares ESLint `>=9`, but several bundled plugins currently cap their peer ranges at ESLint 9 (`eslint-plugin-react`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-import`). `eslint-plugin-react-hooks` accepts 10, but that does not make the combined lint stack ESLint 10-compatible. ESLint 10 was therefore not forced into this toolchain. Revisit only when all resolved Next.js plugins/configuration declare compatible peer ranges and the complete lint suite passes without peer overrides or weakened rules. The registry also flags this exact ESLint 9 release as deprecated; the supported successor should be selected when the Next.js plugin set supports it.

## Static export server review

`scripts/serve-static.mjs` is used only for browser testing. It resolves the root from the script location to `out/`, binds to loopback (`127.0.0.1`), validates its port, allows only GET/HEAD, maps explicit MIME types with an octet-stream fallback, returns 404 for missing or malformed paths, and maps extensionless static-export routes. Lexical normalization and root-prefix checks prevent encoded traversal; canonical `realpath` containment now also blocks symlinks that point outside the export directory. Focused `node:test` coverage exercises root content/MIME, HEAD, method rejection, missing/malformed paths, encoded traversal, and an outside-root symlink. The script is not wired to `next start` or production deployment.

## GitHub Actions review

`.github/workflows/quality.yml` uses only `contents: read`, requests no project secrets, checks out the PR merge ref with no privileged `pull_request_target` execution, and has no deploy step. Third-party actions are pinned to immutable commit SHAs with release comments. Node 24 and pnpm 12.3.4 are explicit; install uses `pnpm install --frozen-lockfile`. CI runs lint, typecheck, unit tests, static export, static-server security tests, Playwright Chromium installation and browser/accessibility tests. The Playwright `webServer` starts the loopback static export server and waits for its configured URL. Failure artifacts are retained for seven days and are skipped if absent. This source inspection is not evidence that a GitHub Actions run succeeded; CI execution remains pending until the branch is pushed and workflow runs.

## Accessibility change review

The Stage 7A changes are limited to `command-palette.tsx`, `workspace-shell.tsx`, `projects-library-page.tsx`, and `experience-page-content.tsx`. Search controls have visible or programmatic names; the command input uses combobox/listbox semantics, results expose `option` and `aria-selected`, and `aria-activedescendant` follows the keyboard-selected result. Arrow-key navigation and Enter activation remain wired, and query resets clear the active index. Native dialog close behavior and the existing mobile drawer focus trap/restore behavior remain intact. The projects search and category controls retain labeled, pressed states. The Experience change removes only a redundant hidden label; no visual redesign or navigation behavior change was introduced. Automated axe scans are useful regression signals, not accessibility certification; formal screen-reader testing remains pending.

## Portfolio regression scope and results

The tests preserve the approved baseline: nine projects, three experiences, 23 commands, 13 content routes, 11 project images, the HowITrain image, the privacy-cleaned Thinkbox image, theme persistence/system behavior, project filtering/search, keyboard shortcuts, image dialogs, mobile navigation and the static-export architecture. Browser coverage includes direct route refreshes, clipboard write/readback and failure behavior, four responsive widths, and representative axe checks.

Stage 7A closure baseline: frozen pnpm install passed; ESLint passed; TypeScript passed; 23/23 unit tests passed; production static export passed; 6/6 static-server security tests passed; 44/44 Chromium browser tests passed, including all 10 axe states; four representative Firefox checks passed. The browser suite covers all 13 content routes, search/filter, keyboard interactions, clipboard, dialogs, mobile navigation and the four responsive widths. Unit assertions cover the nine-project and three-experience inventories, all 23 commands, 11 local project images, HowITrain image path and all 13 content routes. The Thinkbox privacy-cleaned image SHA-256 is `1596885475404d5d3b3a6c372c10f4771c184952561279a32bf75fb7e987a5c3`; it matches the Stage 6 baseline. The HowITrain image SHA-256 is `4e5f231f0b2b224e52fd59670011378550423527ff53c0e312998043896197fd`; it also matches the baseline. No public project or experience image files differ from Stage 6.

Stage 7B final review rerun: frozen install passed; ESLint, TypeScript, and 43/43 Vitest tests passed; 7/7 static-server tests, 8/8 preview SEO tests, 8/8 release-fixture SEO tests, and 46/46 Chromium tests passed; four selected Firefox checks passed 4/4. Both production and full dependency audits reported zero advisories. See `docs/STAGE-7B-PERFORMANCE-SEO.md` for the full three-stage Lighthouse medians, archived CLS verification, and release SEO audit conditions.

Playwright viewport emulation is not physical-device testing. Axe results do not prove WCAG conformance. WebKit execution is unavailable in this environment because required system libraries are missing; no actual Safari verification is claimed. Physical Android/iPhone, virtual keyboard, touch-only, and formal assistive-technology verification remain pending. GitHub Actions execution is pending until the branch is pushed.
