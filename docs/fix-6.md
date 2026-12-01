# Fix-6 (from S2-6, live main a352236). Verdict: ready to go. These are polish only; none block launch. Ranked.

R1. "Good to know" label is vague and hides refund and renewal terms (product pages, weekly). Keep it closed (owner: no fine print) but name it.
- OLD: <summary>Good to know</summary>
- NEW: <summary>Refunds, tax, and your files</summary>  (weekly: "Refunds, tax, and how it works")
- Weekly only: the 7-day refund and the "joins mid-month" rule live only in that closed box (and FAQ). Keep this visible line under the button, already there: "Renews monthly until you cancel. Cancel by email anytime." Optionally add "New members: 7 days to cancel for a full first-month refund." Owner call; it's a plain-words trust line, not fine print.

R2. Desktop home previews crop the top of the cut-and-paste page (half a row, glue boxes) and dice page; 1280 shows them at ~370×200 each. css/styles.css `.kids-shots img` (≥768px, height 260px) → set `object-position:center 20%` for the first image (cut-and-paste header + first row) and `center 5%` for the dice image. At 390 the crops are fine, leave as is.

R3. Desktop home: the teal "worksheet fan" band touches the next block ("In the Beginner guide…") with no gap. Add `margin-bottom:24px` to `.kids-line`/#kids .wrap.

R4. Desktop product cover slide still letterboxed with empty cream above and below (1280, shots6/crops/products_k-addition-beginner-1280-0.png). Make `.gallery:not(:has(.slide.page)) .slide.cover{aspect-ratio:4/3}` at ≥1024, or show the 1x1 cover. Also ~100px blank between thumbnails and "What's inside".

R5. Desktop home weekly card fills ~60% of width with an empty right side; and "How we teach" paragraphs stop at ~500px. Let `.plan-card` be `max-width:none` at ≥1024 or center it. Cosmetic.

R6. og-share.png is text only. Optional: add the three pack covers.

R7. Owner items still open (not fails): maker sentence on About; Payhip links + final PDFs; remove "Checkout opens soon. No payment is taken yet." from hero, buyboxes and sticky bars when links go in (the hero line is in the first screen, so it must go the moment checkout is live); confirm weekly "at least 30 days" matches the Payhip members area; sitemap/lastmod refresh after launch.
