# Fix-8 (from S2-8, live main c5727c8). Polish only; nothing blocks launch. Ranked.

G1. Finish F2: give visitors a contact route on the home page (index.html, right after the FAQ "More questions" link)
- ADD: `<p class="fine">Still have a question? Email <a class="site-email" href="mailto:hello@proudlittlelearners.com">hello@proudlittlelearners.com</a>.</p>`
- (When the owner's maker line arrives, restore `<section id="maker">` with the line first, then "Questions? Email …", and drop this fine line.)

G2. Phone length: the scene worksheet is ~560px of mostly white space. Use a purpose-made crop that ends after problem 4 (keep title "How many in all?", I do / We do, problems 1-4). Create packs/k-add-beginner/preview-practice-05-top.{png,webp} from the existing page-5 image, crop to the top ~62% (about 1200×960), and set:
- index.html scene img: src → preview-practice-05-top.webp, keep alt, width="1200" height="960"
- CSS stays `height:auto`. Saves about 190px on phone (home back to ≈8,450px, below S2-7).
- Also put the packs earlier on phones: no copy change needed, but consider moving "How it works" (#how) directly under #scene so the "find the starting page" step comes before the 1,500px "Built on" research block; the hero button then lands right after the research block. (Optional, order only.)

G3. Desktop #why layout (css/styles.css @media(min-width:1024px)):
- OLD: `#why .wrap{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;max-width:1120px} #why h2{grid-column:1 / -1}`
- NEW: `#why .wrap{display:block;max-width:760px;margin-inline:auto} #why .pull{margin-bottom:16px} #why h2{margin-bottom:16px}` (quote, then the "That's a finding about skills…" note directly under it, same as phone). The floating small note at the right and the big gap under the H2 go away.

G4. Scene image legibility: the page-5 picture shows tiny apples. Render at 1600px wide (not 1200) and keep `sizes="(min-width:1024px) 420px, 100vw"` so the pictures stay crisp on 2x phones.

G5. Owner items (not fails): maker line; Payhip links; delete the hero line "Checkout opens soon. No payment is taken yet." the day checkout is live; a real person's name or signed note is still the biggest gain for the "is it legit?" reader.

## Re-test
Not required. Optional S2-9 only after the maker line and live checkout are in.
