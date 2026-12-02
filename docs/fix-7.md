# Fix-7 (from S2-7, live main e5bf106). Ranked by impact on the S (legit) and W personas. None block launch except F1-F2, which a skeptic can spot.

F1. Scene image doesn't match the scene (D2): index.html line 63
- OLD: <img src="packs/k-add-beginner/preview-practice-07.webp" alt="A Beginner practice page with I do and We do labels" …>
- NEW: <img src="packs/k-add-beginner/preview-practice-05.webp" alt="Beginner practice page 5, How many in all?, with I do and We do labels" …>
- Render page 5 (PDF page 8 of dist/k-add-beginner/proud-little-learners-adding-within-5.pdf) through the same watermark pipeline as preview-practice-07 and add packs/k-add-beginner/preview-practice-05.{png,webp}. Reference render (unwatermarked, only to check the crop): s2/fix7-assets/preview-practice-05-unwatermarked.png. Show the whole page top (title "How many in all?", I do / We do labels, problems 1-4).
- If you'd rather keep page 7: change the scene sentence "They count, and they write 2 + 1 = 3 on their own." to "They count, and they write the total on their own." and "On problem 4" stays true. (Copy chief decision; page 5 is the v6 spec.)
- CSS so it isn't cut mid-row: `.scene-shot img{width:100%;height:auto;aspect-ratio:auto;object-fit:contain}` and remove any fixed height/overflow:hidden on `.scene-shot`.

F2. Orphan "Questions? Email" band (D1): index.html lines 189-193 (section#maker)
- OLD: <section id="maker" class="sec"><div class="wrap maker"><p>Questions? Email <a class="site-email" …>hello@proudlittlelearners.com</a>.</p></div></section>
- NEW: delete the whole section until the owner's maker line exists, and put the email under the FAQ list instead: after the "More questions" link add `<p class="fine">Still have a question? Email <a class="site-email" href="mailto:hello@proudlittlelearners.com">hello@proudlittlelearners.com</a>.</p>`
- When the maker line arrives: `<section id="maker" class="sec"><div class="wrap maker"><p>[ONE TRUE SENTENCE]</p><p>Questions? Email …</p></div></section>` and add `.maker{padding:32px 0}` (current band is 190px tall at 390 for one line).

F3. FAQ page out of step with home (D3): faq.html
- OLD summary: "I'm not a teacher. Can I do this?" / answer "Yes. You don't have to know what to say. Every practice page has an answer key, and the guide is 2 short pages in plain words."
- NEW: "I'm not a math person. Can I do this?" / "Yes. That's who we made it for. The guide gives you one line to say for each kind of page, and every practice page has an answer key."
- ADD the two home entries, word for word, right after it: "Will this put my child ahead?" ("We can't honestly promise that, and we'd be wary of anyone who does. What you get is the right next step each day, and a clear sign when your child is ready for more.") and "My child is 4 (or 6). Will it fit?" ("Go by the toy questions, not age. The packs are made for ages 5 to 6, and the guide tells you when to move up or go back.")
- OLD: "Is it on a screen?" "No. You print it, and your child uses a pencil." → NEW: "No. You print it. Your child uses a pencil and crayons, and sometimes scissors and dice."
- OLD: "My child doesn't like worksheets. Will this help? One page can stay short, about 10 minutes, then stop while your child is still willing. Each pack has cut-and-paste and a dice game." → NEW: "…then stop while your child still wants more. Each pack has a cut-and-paste page, a dice game, color-by-number, and a little story book you read aloud."

F4. How we teach page is thinner than the home summary (D4): our-educational-approach.html, "Where these ideas come from" list
- Add the same 5 sources as home, each linked (IES guide; Common Core K via the CCSSO PDF; Pearson & Gallagher 1983; Dunlosky et al. 2013; Duncan et al. 2007) and the honesty line "These are practice pages. They're not a test, and they're not a promise of a particular result."
- Replace the thecorestandards.org link (returns 511 from our box) with https://learning.ccsso.org/wp-content/uploads/2022/11/ADA-Compliant-Math-Standards.pdf in: our-educational-approach.html, resources/addition-within-5-vs-addition-within-10.html, resources/how-to-help-your-child-practice-without-frustration.html, resources/how-to-know-if-your-kindergartener-is-ready-for-addition.html. (Recheck on a phone first; may be only a network gate.)

F5. Desktop looks unfinished: right half empty in several sections. css/styles.css, add inside @media(min-width:1024px):
- `#why .wrap, #why-not .wrap, #problem .wrap{max-width:760px}` and center their H2/blocks (`margin-inline:auto`), OR make #why a 2-col grid: `#why .wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}` with the pull-quote left and the "That's a finding about skills…" note right.
- `#plans .plan-card{max-width:none;width:100%}` (weekly card is ~60% wide with empty right).
- `#built-on ol{column-gap:48px}` already 2-col; set `#built-on .wrap>p, .sources, .honesty{max-width:none}` so the strip lines match the column width.

F6. Not-a-worksheet-kid sits at the halfway point on phone. Move section #kids (Not a worksheet kid?) directly after "What ten minutes can look like" (#scene) and before "Built on how young children learn math". The research block then reads as proof after the story and the worksheet-hater meets previews by ~2,600px instead of 4,388px. (Order change only; copy untouched.)

F7. Preview captions flush to the card edge: css/styles.css `.kids-shot .cap{display:block;padding:8px 12px;font-weight:600}` (captions currently touch the card's bottom-left border).

F8. Long phone page: reduce vertical padding between sections on phone from the current ~80-100px to 56px: `@media(max-width:767px){.sec{padding-top:48px;padding-bottom:48px}.sec h2{margin-bottom:16px}}`. Saves about 600px (8,462 → ~7,800).

F9. Low: pack-page small line "Follows the U.S. Department of Education's early-math guide (IES) and the Common Core kindergarten goal of adding within 5." → "Built on the U.S. Department of Education's early-math guide (IES) and matched to the Common Core kindergarten goal of adding within 5." (same pattern for Intermediate, Advanced, Weekly). Terms already say these organizations don't endorse us.

F10. Low: @320 the sticky buy bar covers the pack subline and price until scroll. `@media(max-width:360px){.sticky-buy{display:none}}` until the in-page button scrolls out of view, or reduce its height to a single line.

Owner items (not fails): maker line; Payhip links; remove hero "Checkout opens soon. No payment is taken yet." the moment checkout is live; a real person/face or signed note is the single biggest L/B gain for S.

## Re-test target
After F1-F4 (+F6): S should move to L 9, B 9 (still bounded by no maker line and no live checkout). Re-run S2-8.
