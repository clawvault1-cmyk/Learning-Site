# Fix-5 (from S2-5, live main 5616983). Ranked by impact. Copy = old line → new line, word for word. Layout = exact CSS/markup.
Copy chief owns words; these are minimal edits in the owner's voice rules (simple, warm, no promises, no "deserve", plain prices).

## A. Wording (sell the problem and the benefit)

C1. Home hero sub: say who it's for (owner t35 ask) — index.html line 13
- OLD: We made the printable pages, easy to harder, with the words to say. First up: kindergarten math.
- NEW: No time to make worksheets? We did it for you: short pages, easy to harder, with the words to say. First up: kindergarten math.
- Why: the first screen still talks about the product. This names the busy parent's problem in 5 words. Moves Mom/Skeptic from "implied" to "for me".

C2. Product pages: benefit before fine print (see L2 for the move). products/*.html line 13 benefit lines stay; ADD the "How this helps" sentence directly under the benefit line in the buybox and delete the lower "How this helps" section (line 22), so the page reads: name → problem → how it helps → who it's for → price.
- Beginner moved line: "You get the words to say. Your child gets one small step, easy to harder."
- Intermediate moved line: "You get the words to say when a bigger total feels stuck. Your child moves from pictures toward the number sentence, easy to harder."
- Advanced moved line: "You don't have to invent the lesson. On most pages you show one, do one together, then your child tries the rest."
- Beginner then drops its now-repeated tail "On most pages you show one, do one together, then your child tries the rest." (it's on the home page and How we teach).

C3. Home: put the worksheet-hater hook back on the previews — index.html line 50
- OLD: Early math skills are a strong sign of how kids do later in school. Each pack builds them one small step at a time.
- NEW: Not a worksheet fan? Each pack has a cut-and-paste page and a dice game. Early math skills are a strong sign of how kids do later in school.
- Why: S2-4's passing line was dropped; the two pictures now have no caption that says what they are. Worksheet-hater 8 → 9.

C4. Home "Why not free worksheets?" right column: benefits, not features — index.html lines 29-34
- OLD h3: Our packs → NEW: With our pages
- OLD: Pages in order, from easy to harder → NEW: Your child goes one small step at a time
- OLD: The words to say when your child gets stuck → NEW: You know what to say when they get stuck
- OLD: An answer key for every practice page → NEW: You can check every practice page with the key
- OLD: A tracker and a clear "move up" rule → NEW: You both see when they're ready for the next pack

C5. Home How we teach: name the standard (teacher persona; owner t44 asked for national methods) — index.html line 135
- OLD: The pages practice kindergarten goals: adding within 5, adding within 10, making 10, and short story problems.
- NEW: The pages practice Common Core kindergarten math goals: adding within 5, adding within 10, making 10, and short story problems.
- (Terms already say outside organizations have not endorsed us. Don't add "aligned", "approved" or "certified".)

C6. Product "What's inside" tile: exact count wording — products/k-addition-{beginner,intermediate,advanced}.html line 25
- OLD: An answer key for every page
- NEW: An answer key for every practice page

C7. Home weekly card: lead with the problem, drop the pack-vs-plan explainer (it's in FAQ) — index.html line 115
- OLD: A clear plan, so you are not guessing the next page. Packs: one skill, start to finish, yours to keep. The plan: a new topic every Monday.
- NEW: No time to plan math each week? A new topic every Monday, about 10 minutes a day.
- (Same words as the weekly page lead, so it stays consistent.)

C8. Home "Which one fits?" sub — index.html line 71 (low)
- OLD: Start with the hardest one your child can do. Our first packs: kindergarten math.
- NEW: Pick the last question your child can say yes to. Our first packs: kindergarten math.
- Same logic as FAQ "Start with the hardest pack your child can do"; change the FAQ line to match: "Pick the last question your child can say yes to."

C9. Owner items (don't invent): one true maker sentence for About (teacher persona). Confirm weekly "at least 30 days" in members area matches Payhip setup.

## B. Layout (precise)

L1. Desktop home hero: art beside the headline, not below the comparison — css/styles.css @media(min-width:1024px) (around line 313-317)
- Add: `.hero-copy{grid-column:1;grid-row:1}` `.hero-art{grid-column:2;grid-row:1}` `.fold-problem{grid-column:1 / -1;grid-row:2}`
- Now (1280): right half of the first screen is empty; the 3 covers sit under "Why not free worksheets?". See shots5/crops/home-1280-0.png.

L2. Product + weekly buybox: move fine print out of the buy area — products/*.html lines 18-20, weekly.html lines (refund/renew, sales tax, "PDF may show your email")
- Keep under the button only: "Instant printable PDF. Yours to keep." (weekly: "Renews monthly until you cancel. Cancel by email anytime.")
- Move the rest into a closed `<details><summary>Good to know</summary>…</details>` after "What's inside" (same text, word for word). Owner rule: no fine print by the price.

L3. Product + weekly first screen @390: show name + benefit above the sticky bar
- Now: gallery is 411px tall, H1 at 637px, benefit line ~880px hidden under the sticky bar (shots5/products_k-addition-beginner-390-fold.png).
- Change: `@media(max-width:767px){.slide{aspect-ratio:4/3}.slide.cover img{padding:0;object-fit:cover}}` or cap `.gallery-main{max-height:300px}`. Target: H1 ≤ 460px and benefit line fully visible at 390×844.
- Cover slide also letterboxes a 4:3 image in a 3:4 frame (big empty bands at 390 and 1280). Use the cover-1x1-600 image for slide 1, or let the cover slide be 4:3.

L4. Desktop home previews: readable size — css/styles.css lines 146-150 and duplicate 344-348
- Now @1280: 508×120 strips (only one row of the page shows). @390: 155×120 (OK).
- Change: `@media(min-width:768px){.kids-shots img{height:260px}}`; and fix the selector bug: `.kids-shots img:first-child` / `:last-child` match both images (each img is the only child of its <a>), so both use `center 32%`. Use `.kids-shot:first-child img{object-position:center 82%}` `.kids-shot:last-child img{object-position:center 32%}`. Delete the duplicate block at 344-348.

L5. Gallery controls @390: 10 dots wrap to 2 rows with "1 / 10" floating right (shots5/products_k-addition-beginner-390-fold.png). Change `.dots{flex-wrap:nowrap;gap:6px}` and dot size 8px, or hide dots below 768px and keep the "1 / 10" counter. Desktop thumbs: 6 of 10 visible, the 6th cut off with no scroll hint (crops/products_k-addition-beginner-1280-0.png): `.thumbs{flex-wrap:wrap}` (2 rows of 5) at ≥1024.

L6. Low: robots.txt lists internal file names (/LEGAL-REVIEW-NOTES.md, /make_pdf.py, /packs/*.py…). They 404 now; remove those Disallow lines so the names aren't advertised.
L7. Low: og-share.png is text only. Fine (not cut off). Optional: add the 3 pack covers on the right.
L8. Low: home weekly card image is loading="lazy" and shows a blank cream box until it scrolls in (seen in fast full-page captures). Drop loading="lazy" or give the .mock a background.

## Not a fail (pre-launch)
"Checkout opens soon. No payment is taken yet." in hero, buyboxes and sticky bars. Remove when Payhip links go in.

## Re-test target
After C1-C7 + L1-L4: re-run S2-6. Expect worksheet-hater 9/9 (C3), teacher 9/9 if C5+C6 and owner maker line land (9/8 without the maker line).
