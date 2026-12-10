# Personal Workspace Contact Drawer

## Owner review

The Contact Drawer is available in the [local static export](http://127.0.0.1:4180/). Start on a case study, scroll into the article, and open Contact from the sidebar. The drawer keeps the route and reading position. Contact also opens from the Overview introduction, mobile navigation, and the existing command-palette command.

Desktop uses a 420px right-side drawer. At 768px and below it becomes a full-width bottom sheet. Both use the workspace’s Geist typography, shared colors, borders and burnt-orange accent. The sheet scrolls within one surface, accounts for safe-area insets and uses Visual Viewport changes to adapt when the available height shrinks. The entrance and exit transitions are disabled for reduced motion. The Escape hint appears on desktop layouts with fine pointers.

## Content and actions

The header reads **Contact / Akshat Raj** and the introduction reads **Let's connect.** The description is “For engineering opportunities, interesting projects, collaborations or just a conversation.”

- **Email address** displays `live.akshatraj@gmail.com` from the canonical workspace configuration. **Send an email** opens the provider chooser with just the recipient. The adjacent copy-address control works independently.
- **LinkedIn** uses “Connect professionally” and **GitHub** uses “Explore my work and code.” Both open the configured HTTPS destinations in a new tab with opener isolation.
- **Start a conversation** opens the optional composer. The purposes are Job opportunity, Freelance project, Collaboration and Just saying hello. The composer includes an optional name, required message, **Continue to email**, **Copy draft** and **Clear draft** when there is a draft to clear.

## Integration and modal behavior

The shared workspace shell owns one Contact dialog on each content route. Contact links keep their real `/about#contact` destination for direct navigation, modified clicks and no-JavaScript browsing. Ordinary enhanced clicks open the drawer. The existing About contact section, direct anchor and refresh behavior are preserved.

The native dialog contains focus and starts at the Close contact control. The header stays visible as the composer scrolls. Escape, the close control and a backdrop click dismiss it. The workspace shell restores a visible opener with scroll preservation. On mobile that can be the menu button when the opener was in the navigation drawer. The palette closes its native dialog before the shell opens Contact, and its own focus-restore callback is skipped during the handoff. The native top layer, existing shortcut checks and shared document scroll-lock rules work with project and HowITrain image dialogs. Ctrl/Cmd+K retains its workspace behavior outside Contact.

## Email handoff correction

The previous draft action was a native `mailto:` link. An ordinary click in headed Chrome generated an `anchorClick` navigation request with the expected recipient, subject and multiline body. Chrome stayed on the portfolio page and the test had no evidence of a compose window. Windows reported a saved mailto association, but the existence of that setting did not establish a functioning handler. The confirmed product issue was the sole reliance on that external handoff. The browser and OS reason for the owner’s failed launch remains unconfirmed. [Original protocol trace](../.private-review/email-handoff/old-handoff.json)

Both email actions use the same [provider chooser](../components/contact-email-options.tsx). The composer offers **Open in Gmail**, **Open in Outlook**, **Default email application**, and **Copy email draft**. The chooser is an inline disclosure with normal tab order, visible focus, outside-click dismissal, and Escape focus restoration. A second Escape dismisses Contact. Web options open in a new tab with opener isolation and no referrer. The default option requests the visitor’s configured mail handler.

## Drafts and privacy

The selected purpose supplies the subject. The plain-text body starts “Hi Akshat,” and adds a “Best,” sign-off when a name is supplied. Draft URLs use CRLF newlines and encode visitor text as query parameters. The name and message limits remain 80 and 2,000 characters. Each provider URL is checked against a 1,800-character limit. If a link exceeds the limit, the chooser disables that option and offers the complete draft for copying. The independent **Copy draft** action is available whenever there is a message. Copy success follows a completed clipboard write.

Drafts live in component memory. Closing and reopening on the same page keeps unfinished text, and reloading clears it. Explicitly choosing Gmail or Outlook shares the recipient and any composed draft with that provider. Both providers may require sign-in. Clipboard actions stay local and nothing is sent automatically. [Gmail sign-in help](https://support.google.com/mail/answer/8494) · [Outlook sign-in help](https://support.microsoft.com/en-au/accounts-billing/manage/how-to-sign-in-to-hotmail)

## Handoff verification

The [local owner test page](http://127.0.0.1:4180/experience) runs the rebuilt non-indexable export. Each live check used a visible click in a fresh, signed-out Chrome session and synthetic draft text.

- **Gmail** reached the requested compose endpoint in a new tab and redirected to the Google sign-in page. The opener was isolated.
- **Outlook** reached the requested compose endpoint in a new tab with HTTP 200 and made a request to Microsoft’s sign-in flow. The opener was isolated.
- **Default email application** produced Chrome’s external `mailto:` navigation request from the visible link. A native compose window was unverified.

The signed-out checks establish that the browser reached the two web endpoints. Populated compose fields after sign-in and the native app opening on the owner’s device still require owner verification. No email was sent. [Live Chrome evidence](../.private-review/email-handoff/live-provider-check.json)

The full Chromium regression suite passed all 84 tests. The Firefox and WebKit contact suites passed 30 tests, with four Chromium-only checks skipped. Browser automation exercised both web choices from both entry points, matched the exact requested recipient, subject and body, checked opener isolation, and verified the default protocol request. It also covered the full oversized copy fallback, an independent copy action, outside clicks and keyboard dismissal, drawer focus restoration, mobile dimensions, and Axe checks with the chooser open in light, dark and system themes. The live checks above ran without intercepted provider traffic.

ESLint, TypeScript, the static production build, 47 unit tests, nine static-server tests and eight default SEO checks passed. The served export retains `Disallow: /`. This change was kept local.

## Performance

The drawer uses the existing static build, React runtime and icon library. Opening it requires no extra asset or data request. The rebuilt Overview and Thinkbox HTML gzip to approximately 9.4 and 10.2 KiB, with 189 and 193 KiB of initial JavaScript respectively. These are local whole-route build measurements. The default SEO and image export checks still pass.

## Prior production investigation

At the original drawer review, Vercel listed production deployment `dpl_CRRnKRqiPLxFve48MmHPKT88f6VJ` as Ready and Promoted from commit `611d681fbf5122c68f033f125d79e58f1125ad00`. It matched the baseline at that review and contained the earlier React Server Component routing correction. The project listed [the original public alias](https://workspace-portfolio-nine.vercel.app/) on that deployment. The alias returned HTTP 404 with `DEPLOYMENT_NOT_FOUND`, and the immutable deployment and branch URL redirected to protected access. The public navigation correction and the originally reported sidebar Search issue were unverified at that review.

## Changed files and private evidence

- [Workspace shell](../components/workspace-shell.tsx), [enhanced Contact link](../components/contact-link.tsx), [Overview](../components/overview-page.tsx), [command palette](../components/command-palette.tsx), and [command inventory](../lib/command-inventory.ts) connect the entry points and manage focus.
- [Contact Drawer](../components/contact-drawer.tsx), [email chooser](../components/contact-email-options.tsx), [draft builder](../lib/contact-draft.ts), and [shared styles](../app/globals.css) implement the dialog, composer and responsive layout.
- [Contact browser tests](../tests/e2e/contact-drawer.spec.ts), [portfolio regressions](../tests/e2e/portfolio.spec.ts), and [draft unit tests](../tests/unit/contact-draft.test.ts) cover the changed behavior.
- Private originals and SHA-256 hashes are available for the [drawer](../.private-review/contact-drawer/before/SHA256SUMS.txt) and the [handoff correction](../.private-review/email-handoff/before/SHA256SUMS.txt).
- [Continuous walkthrough](../.private-review/contact-drawer/evidence/contact-drawer-walkthrough.webm) shows opening Thinkbox from Projects, preserving the article scroll position, copying the email, drafting an email locally, reopening with the palette and opening the mobile sheet.
- Screenshots include [light drawer on Thinkbox](../.private-review/contact-drawer/evidence/desktop-light-case-study.png), [dark drawer](../.private-review/contact-drawer/evidence/desktop-dark.png), [mobile sheet](../.private-review/contact-drawer/evidence/mobile-sheet.png), [expanded composer](../.private-review/contact-drawer/evidence/expanded-composer.png), [keyboard-constrained mobile composer](../.private-review/contact-drawer/evidence/mobile-composer-constrained.png), [palette handoff](../.private-review/contact-drawer/evidence/palette-opened-drawer.png) and [clipboard confirmation](../.private-review/contact-drawer/evidence/clipboard-confirmation.png).

## Original drawer verification

- ESLint, TypeScript and the Next.js production static build passed. The build still exports thirteen content routes, nine project case studies and three experience entries. The command inventory still contains 23 commands.
- Unit tests passed 46/46, static-server tests 9/9, default SEO checks 8/8 and isolated release-fixture SEO checks 8/8. The default non-indexable export was rebuilt after the fixture test. `robots.txt` serves `Disallow: /`.
- The full Chromium suite passed 81/81. It exercised the Contact entry points, no-JavaScript fallback, typed drafts, platform clipboard behavior, keyboard focus, mobile layout at 320, 375, 390, 430 and 768px, and a 690 × 360 landscape-style viewport. Axe reported zero WCAG 2.1 A/AA violations in the expanded drawer under light, dark and system preferences.
- The representative Firefox and WebKit run passed 80 checks, including route reloads and palette focus. One clipboard readback test in each browser failed during Playwright’s permission setup before exercising the application. A separate native clipboard probe activated the actual Copy button in both browsers and observed success feedback after the write, without granting permissions. Clipboard readback was verified in Chromium.
- Earlier WebKit runs recorded intermittent same-origin prefetch exceptions during reload. The final reload assertions passed. The supplemental Firefox and WebKit navigation probe recorded zero failed prefetch requests and zero uncaught exceptions in its Thinkbox → Experience → About sequence. See the [Stage 7C as-built assessment](STAGE-7C-AS-BUILT-PRODUCT-ASSESSMENT.md) and the [private cross-browser probe](../.private-review/contact-drawer/cross-browser-probe.json).
- The mobile keyboard evidence uses a reduced browser viewport. Behavior with a physical phone keyboard and the mail-client handoff remain manual review items.
