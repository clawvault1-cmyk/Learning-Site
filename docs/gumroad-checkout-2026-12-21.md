# Proud Little Learners | Gumroad checkout handoff | December 21, 2026

Internal developer brief. Start from current `main`. Open a pull request and do not merge it; we QA the PR first. No redesign and no changes to unrelated copy.

The four products are published on the Proud Little Learners Gumroad account:

| Offer | Price | Gumroad URL |
|---|---|---|
| Beginner: Adding within 5 (`k-add-beginner`) | $3.99 one-time | https://proudlittlelearners.gumroad.com/l/adding-within-5 |
| Intermediate: Adding within 10 (`k-add-intermediate`) | $3.99 one-time | https://proudlittlelearners.gumroad.com/l/adding-within-10 |
| Advanced: Story problems within 10 (`k-add-advanced`) | $3.99 one-time | https://proudlittlelearners.gumroad.com/l/story-problems-within-10 |
| Weekly Kindergarten Math Plan (membership) | $3.99/month | https://proudlittlelearners.gumroad.com/l/weekly-kindergarten-math-plan |

Buyer library / sign-in: https://app.gumroad.com/library

## 1. assets/config.js

- Change the header comments from Payhip to Gumroad. Say the file holds the Gumroad checkout links and the Meta Pixel ID, and that a full https Gumroad URL opens that offer while "" keeps it closed.
- Set:
  - `"k-add-beginner": "https://proudlittlelearners.gumroad.com/l/adding-within-5"`
  - `"k-add-intermediate": "https://proudlittlelearners.gumroad.com/l/adding-within-10"`
  - `"k-add-advanced": "https://proudlittlelearners.gumroad.com/l/story-problems-within-10"`
  - `subscriptionUrl: "https://proudlittlelearners.gumroad.com/l/weekly-kindergarten-math-plan"`
  - `storeSignInUrl: "https://app.gumroad.com/library"`
- Keep `metaPixelId: ""`.

## 2. assets/app.js

- Replace `payhipKey` / `payhipHref` with a small `checkoutHref(raw)` that returns the trimmed value only when it is a full `https://` URL, and "" otherwise. Buttons link straight to that URL.
- Use it everywhere `payhipHref` is used now (`checkoutLive`, `weeklyLive`, catalog status, `liveFor`, `armBuy`, the JSON-LD availability switch).
- For the Pixel `content_ids`, use the last path segment of the URL (for example `adding-within-5`).
- Keep the existing show/hide logic for `data-live`, `data-soon`, `data-hold`, the buy bar and the sign-in button.
- After this change, with all four URLs set:
  - The homepage shared notice "You can preview the activities now. Purchases aren't open yet." is hidden, and neither "Preview only · Checkout opens soon" line shows.
  - No "Checkout isn't open yet" prelaunch block shows on the three pack pages or /weekly.html.
  - Pack pages show their buy buttons (and sticky buy bar) with the exact labels "Buy Adding within 5 — $3.99", "Buy Adding within 10 — $3.99", "Buy Story problems within 10 — $3.99".
  - /weekly.html shows "Subscribe for $3.99 a month".
  - The details blocks hidden with `data-live` ("Downloads, printing and refunds", FAQ "How do I get my addition pack?", FAQ "What happens if I join in the middle of the month?") show.

## 3. Payhip to Gumroad wording

Facts to use (from Gumroad's help center):
- Gumroad runs checkout and is the Merchant of Record. It processes payments and handles sales tax/VAT.
- After paying, the buyer sees a download page and gets an email receipt from Gumroad with a link to the files.
- Buyers can get their files again from their Gumroad Library (https://app.gumroad.com/library) or from the link in their receipt email. Emailing hello@proudlittlelearners.com still works.
- Members cancel from "Manage membership", reached from their Gumroad Library or from "Subscription settings" / "Manage membership" in their receipt email. They can also email us.
- **On Gumroad, a canceled membership stays active until the end of the billing period already paid for.** The current copy says access ends immediately, which was written for Payhip and is wrong for Gumroad. Fix every place that says it. Canceling still stops future charges, and there is no partial refund for the rest of the month.
- Do not promise a download limit, a reset of a download limit, or a specific failed-payment retry schedule.

Exact replacements (keep the warm, plain tone):

**weekly.html**
- "Cancel anytime by email or through your Payhip account. Access ends as soon as your plan is canceled. Save the packets you want to keep first." → "Cancel anytime by email or from your Gumroad Library. Canceling stops future charges, and you keep access until the end of the month you've paid for."
- "You can find the files in your Payhip members area." → "You'll find the files in your Gumroad Library or through the link in your Gumroad receipt email."
- "How long can I keep them?" paragraph: "While you're subscribed, each packet stays in the members area for at least 30 days after release. Download the ones you want to keep. You can still use your saved copies after you cancel." → "Download each packet and save it. Saved copies are yours to keep, even after your plan ends."
- "Canceling ends access immediately." → "Canceling stops future charges. You keep access until the end of the month you've paid for."

**faq.html**
- "Download the PDF after checkout or use the link in your Payhip receipt." → "Download the PDF after checkout or use the link in your Gumroad receipt email. You can also find it in your Gumroad Library."
- Link text "Cancel by email or through Payhip." → "Cancel by email or through Gumroad." Then "Once canceled, billing and members-area access end immediately." → "Canceling stops future charges, and you keep access until the end of the month you've paid for."

**cancel.html**
- Intro: "Save any packets you want to keep before you cancel. Billing stops and access to the members area ends as soon as your cancellation takes effect. You can keep using the files you've downloaded." → "When you cancel, future charges stop. You keep access to your packets until the end of the month you've paid for, and you can keep using the files you've downloaded."
- Heading "Cancel through Payhip" → "Cancel through Gumroad". Paragraph → "Open your Gumroad Library, or use \"Subscription settings\" or \"Manage membership\" in your Gumroad receipt email. Choose your Weekly Kindergarten Math Plan, then \"Manage membership\" and \"Cancel membership\"."
- Add a visible button after that paragraph: `<a class="btn" data-signin href="https://app.gumroad.com/library">Open your Gumroad Library</a>`. If this creates a stray empty note, leave the note element out.

**products/k-addition-{beginner,intermediate,advanced}.html**
- "After checkout, download the PDF and save it. Your Payhip receipt also includes a download link." → "After checkout, download the PDF and save it. Gumroad also emails you a receipt with a download link, and you can find the file again in your Gumroad Library."

**terms.html**
- "Payhip collects and pays US sales tax for our sales." → "Gumroad, our checkout provider, handles sales tax for our sales."
- "Checkout is run by Payhip. Payments are processed by Stripe or PayPal. Your bank statement may show Payhip, Stripe, or PayPal." → "Checkout is run by Gumroad, which processes payments as the seller of record. Your bank statement may show Gumroad."
- "right after you pay, you get a download page and an email receipt from Payhip (sent from contact@payhip.com) with your download link." → "right after you pay, you get a download page and an email receipt from Gumroad with a link to your files."
- "Re-downloading: use the link in your receipt. Each link allows a limited number of downloads (currently 10). If it stops working, email ... and we will reset it or resend it" → "Re-downloading: use the link in your receipt email, or sign in to your Gumroad Library. If you can't get your file, email ... and we will help, free, within 1 business day."
- Section 6 "in your Payhip members area. Packets stay there for at least 30 days after release. Download and save each one to keep it." → "in your Gumroad Library and through the link in your Gumroad receipt email. Download and save each one to keep it."
- "If you have a Payhip account, you can also cancel there." → "You can also cancel through Gumroad (see below)."
- The Payhip cancel steps paragraph → "You can also cancel through Gumroad. Open your Gumroad Library (https://app.gumroad.com/library), or use \"Subscription settings\" or \"Manage membership\" in your Gumroad receipt email. Choose the plan, click \"Manage membership\", then \"Cancel membership\"."
- "Billing stops right away. You will not be charged again." → "Future charges stop. You will not be charged again."
- "Your access to the members area also ends right away. This is how our checkout provider works. ..." → "You keep access to your packets until the end of the month you've already paid for. After that, access ends. Packets you already downloaded are yours to keep under the license in section 4."
- "Updating your card: sign in to your Payhip customer account and update your payment details there." → "Updating your card: open \"Manage membership\" from your Gumroad Library or your receipt email and update your payment details there."
- "If a payment fails: our payment provider will retry the charge and email you up to three times over about 20 days so you can update your card. You keep access during that time. If the payment still fails, the plan is cancelled automatically." → "If a payment fails: Gumroad emails you so you can update your card. If the payment still can't be completed, the plan may be canceled."
- Update "Last updated" to December 21, 2026.

**privacy.html**
- Short version: "When you buy, Payhip runs the checkout and sends your files. Card payments go through Stripe or PayPal." → "When you buy, Gumroad runs the checkout, processes the payment, and delivers your files." Keep the sentence about never seeing card numbers.
- Table: email/name → "Gumroad"; payment details → "Gumroad and its payment processors. We do not receive your full card number."; billing location → "Gumroad, to work out sales tax"; order record → "Gumroad; we see it in our Gumroad dashboard"; password row → "A Gumroad account, if you create one to use your Library" / "Gumroad. We cannot see your password."
- Section 4 Payhip bullet → "**Gumroad** (Gumroad, Inc., United States) runs our checkout, processes payments as the seller of record, delivers our files, and hosts the Library where buyers find their purchases. Gumroad also handles sales tax for our sales. Gumroad's privacy policy: https://gumroad.com/privacy"
- Remove the separate Stripe and PayPal bullet, because Gumroad processes the payments.
- Pixel text (hidden): "Payhip's checkout pages also use our Pixel ID" → "Gumroad's checkout pages may also use our Pixel ID".
- "Payhip keeps its own transaction records under its policy." → "Gumroad keeps its own transaction records under its policy."
- Section 10: remove "the United Kingdom" if it was only there for Payhip.
- Update "Last updated" to December 21, 2026.

**refund-policy.html**
- "resend your download link or reset your download limit" → "resend your download link".
- Weekly: "See the Terms for how to cancel by email." can stay. "When you cancel, access to the members area ends right away, so download any packets you want to keep first." → "When you cancel, you keep access until the end of the month you've paid for. Download any packets you want to keep before then."
- "We send them through Stripe or PayPal, the companies that processed your payment." → "We send them through Gumroad, which processed your payment."
- Update "Last updated" to December 21, 2026.

**assets/packs.json**
- Each "delivery" → "After you pay, Gumroad shows a download page and emails a receipt with a link to your files. You can also find them later in your Gumroad Library."

## 4. Done when

- `rg -i payhip` finds nothing in the site files (docs/ may keep history).
- The checks in section 2 pass at 390px and 1280px, with no sideways scroll and no console errors.
- The PR description lists every file changed.
