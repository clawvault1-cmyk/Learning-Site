# Final launch QA fixes (Dec 16, 2026, night before launch)

Independent QA of the live site after PR #44. Please make only these three fixes. Do not change any wording, prices, offers, product names or the prelaunch notices ("Checkout isn't open yet…" stays until the owner adds Payhip links).

## 1. /products.html returns 404
Add a root file `products.html` that redirects to `/index.html#packs`, the same way `products/index.html`, `kindergarten-math.html` and `free-printables.html` already do:
- `<meta http-equiv="refresh" content="0;url=/index.html#packs">`
- `<script>location.replace("/index.html#packs");</script>`
- `<meta name="robots" content="noindex">`, `<link rel="canonical" href="https://proudlittlelearners.com/#packs">`
- title "Page moved | Proud Little Learners", and a visible fallback link "See the packs" to /index.html#packs.
- Use root-relative asset paths (`/css/styles.css`, `/favicon.svg`, `/favicon.ico`).
Also check that `/products.html#anything` still redirects.

## 2. Tablet widths (641px to 1023px): product and weekly pages open on a giant cover image
On phones up to 640px the product name and the problem text come before the gallery (CSS near the end of css/styles.css, `@media(max-width:640px)` block with `.product-top .buybox{display:contents}` and `order`). From 641px to 1023px the layout is still one column, but the gallery comes first, so the first screen is only the cover.
From 768px to 1023px it is worse: the slides keep `aspect-ratio:3/4` while the cover image is 4:3, so the gallery is a tall box with large empty bands above and below the cover, and the H1 is completely below the fold at 768x1024 and 820x1180. This affects the three pack pages and weekly.html.

Fix:
- Extend the existing "H1 and problem text before the gallery" ordering so it applies to every width where `.prod-top` is a single column, i.e. up to 1023px (change the `@media(max-width:640px)` rule to `@media(max-width:1023px)`, or duplicate it). Keep the breadcrumb at the top.
- For 768px to 1023px, give the gallery slides the same 4:3 aspect ratio and cover treatment used at 767px and below (`.gallery .slide` / `.gallery:has(.slide.page) .slide {aspect-ratio:4/3}`), so there are no empty bands.
- Leave desktop (1024px and up, two columns) and phones (up to 640px) exactly as they are now.

## 3. Tap targets under 44px
At 390px these standalone links are only 17px tall:
- all footer links (Explore, About and Help lists, plus Privacy · Terms · Refund policy),
- the "Addition packs" breadcrumb on the product pages.
The header logo link is 36px tall.
Make each of these at least 44px tall on touch widths (at least up to 1023px), e.g. `display:inline-flex;align-items:center;min-height:44px` on footer links and the breadcrumb link, with the list item margins adjusted so the footer doesn't get huge gaps. Inline links inside sentences are fine as they are.

## Checks before opening the PR
- /products.html redirects to /index.html#packs.
- At 641, 700, 768, 820 and 1023px the product and weekly pages show the H1 and problem text first, then the gallery, with no empty bands. 320, 390 and 1280 look unchanged.
- No sideways scroll at 320, 390, 768, 1024, 1280.
- Footer links and breadcrumb are at least 44px tall at 390.
- No console errors.

Open a PR titled "Final launch fixes: products.html redirect, tablet product layout, tap targets" against main. Do not merge it; we will review the preview first.
