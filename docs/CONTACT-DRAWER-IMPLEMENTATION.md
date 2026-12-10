# Personal Workspace Contact Drawer

## Owner review

The Contact Drawer is available in the [local static export](http://127.0.0.1:4180/). Start on a case study, scroll into the article, and open Contact from the sidebar. The drawer keeps the route and reading position. Contact also opens from the Overview introduction, mobile navigation, and the existing command-palette command.

Desktop uses a 420px right-side drawer. At 768px and below it becomes a full-width bottom sheet. Both use the workspace’s Geist typography, shared colors, borders and burnt-orange accent. The sheet scrolls within one surface, accounts for safe-area insets and uses Visual Viewport changes to adapt when the available height shrinks. The entrance and exit transitions are disabled for reduced motion. The Escape hint appears on desktop layouts with fine pointers.

## Content and actions

The header reads **Contact / Akshat Raj** and the introduction reads **Let's connect.** The description is “For engineering opportunities, interesting projects, collaborations or just a conversation.”

- **Email address** displays `live.akshatraj@gmail.com` from the canonical workspace configuration, a copy control and **Send an email**.
- **LinkedIn** uses “Connect professionally” and **GitHub** uses “Explore my work and code.” Both open the configured HTTPS destinations in a new tab with opener isolation.
- **Start a conversation** opens the optional composer. The purposes are Job opportunity, Freelance project, Collaboration and Just saying hello. The composer includes an optional name, required message, **Open email draft**, **Copy draft** and **Clear draft** when there is a draft to clear.

## Integration and modal behavior

The shared workspace shell owns one Contact dialog on each content route. Contact links keep their real `/about#contact` destination for direct navigation, modified clicks and no-JavaScript browsing. Ordinary enhanced clicks open the drawer. The existing About contact section, direct anchor and refresh behavior are preserved.

The native dialog contains focus and starts at the Close contact control. The header stays visible as the composer scrolls. Escape, the close control and a backdrop click dismiss it. The workspace shell restores a visible opener with scroll preservation. On mobile that can be the menu button when the opener was in the navigation drawer. The palette closes its native dialog before the shell opens Contact, and its own focus-restore callback is skipped during the handoff. The native top layer, existing shortcut checks and shared document scroll-lock rules work with project and HowITrain image dialogs. Ctrl/Cmd+K retains its workspace behavior outside Contact.

## Drafts and privacy

The selected purpose supplies the subject. The plain-text body starts “Hi Akshat,” and adds a “Best,” sign-off when a name is supplied. Newlines in the mailto body use CRLF and visitor text is URL-encoded as a query parameter. The name and message allow 80 and 2,000 characters respectively. A mailto longer than 1,800 characters is replaced by a copy option for the complete draft. Copy feedback is local to the relevant action and reports success only after the Clipboard API write completes.

Drafts live in component memory. Closing and reopening on the same page keeps unfinished text, and reloading clears it. The draft action hands off to the visitor’s email application. Clipboard actions stay in the browser. The privacy check observed outgoing requests while composing, copying and clearing a sample draft. Verification inspected the mailto link and clipboard text without sending email.

## Performance

The drawer uses the existing static build, React runtime and icon library. Opening it requires no extra asset or data request. The rebuilt Overview and Thinkbox HTML gzip to approximately 9.4 and 10.2 KiB, with 189 and 193 KiB of initial JavaScript respectively. These are local whole-route build measurements. The default SEO and image export checks still pass.

## Production prerequisite

Vercel lists production deployment `dpl_CRRnKRqiPLxFve48MmHPKT88f6VJ` as Ready and Promoted from commit `611d681fbf5122c68f033f125d79e58f1125ad00`. This matches the local baseline and contains the earlier React Server Component routing correction. The project lists [the original public alias](https://workspace-portfolio-nine.vercel.app/) on that deployment, but the alias returned HTTP 404 with `DEPLOYMENT_NOT_FOUND` during this check. The immutable deployment and branch URL redirected to protected access, including on the authenticated CLI probe. Source synchronization for the earlier fix is established. Its operation on the public site remains unverified, as does the originally reported sidebar Search issue in the owner’s browser. Deployment of this feature remains blocked.

## Changed files and private evidence

- [Workspace shell](../components/workspace-shell.tsx), [enhanced Contact link](../components/contact-link.tsx), [Overview](../components/overview-page.tsx), [command palette](../components/command-palette.tsx), and [command inventory](../lib/command-inventory.ts) connect the entry points and manage focus.
- [Contact Drawer](../components/contact-drawer.tsx), [draft builder](../lib/contact-draft.ts), and [shared styles](../app/globals.css) implement the dialog, composer and responsive layout.
- [Contact browser tests](../tests/e2e/contact-drawer.spec.ts), [portfolio regressions](../tests/e2e/portfolio.spec.ts), and [draft unit tests](../tests/unit/contact-draft.test.ts) cover the changed behavior.
- [Private originals and SHA-256 hashes](../.private-review/contact-drawer/before/SHA256SUMS.txt) are under `.private-review/contact-drawer/before/`.
- [Continuous walkthrough](../.private-review/contact-drawer/evidence/contact-drawer-walkthrough.webm) shows opening Thinkbox from Projects, preserving the article scroll position, copying the email, drafting an email locally, reopening with the palette and opening the mobile sheet.
- Screenshots include [light drawer on Thinkbox](../.private-review/contact-drawer/evidence/desktop-light-case-study.png), [dark drawer](../.private-review/contact-drawer/evidence/desktop-dark.png), [mobile sheet](../.private-review/contact-drawer/evidence/mobile-sheet.png), [expanded composer](../.private-review/contact-drawer/evidence/expanded-composer.png), [keyboard-constrained mobile composer](../.private-review/contact-drawer/evidence/mobile-composer-constrained.png), [palette handoff](../.private-review/contact-drawer/evidence/palette-opened-drawer.png) and [clipboard confirmation](../.private-review/contact-drawer/evidence/clipboard-confirmation.png).

## Verification

- ESLint, TypeScript and the Next.js production static build passed. The build still exports thirteen content routes, nine project case studies and three experience entries. The command inventory still contains 23 commands.
- Unit tests passed 46/46, static-server tests 9/9, default SEO checks 8/8 and isolated release-fixture SEO checks 8/8. The default non-indexable export was rebuilt after the fixture test. `robots.txt` serves `Disallow: /`.
- The full Chromium suite passed 81/81. It exercised the Contact entry points, no-JavaScript fallback, typed drafts, platform clipboard behavior, keyboard focus, mobile layout at 320, 375, 390, 430 and 768px, and a 690 × 360 landscape-style viewport. Axe reported zero WCAG 2.1 A/AA violations in the expanded drawer under light, dark and system preferences.
- The representative Firefox and WebKit run passed 80 checks, including route reloads and palette focus. One clipboard readback test in each browser failed during Playwright’s permission setup before exercising the application. A separate native clipboard probe activated the actual Copy button in both browsers and observed success feedback after the write, without granting permissions. Clipboard readback was verified in Chromium.
- Earlier WebKit runs recorded intermittent same-origin prefetch exceptions during reload. The final reload assertions passed. The supplemental Firefox and WebKit navigation probe recorded zero failed prefetch requests and zero uncaught exceptions in its Thinkbox → Experience → About sequence. See the [Stage 7C as-built assessment](STAGE-7C-AS-BUILT-PRODUCT-ASSESSMENT.md) and the [private cross-browser probe](../.private-review/contact-drawer/cross-browser-probe.json).
- The mobile keyboard evidence uses a reduced browser viewport. Behavior with a physical phone keyboard and the mail-client handoff remain manual review items.
