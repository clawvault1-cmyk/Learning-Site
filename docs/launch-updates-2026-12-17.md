# Proud Little Learners | December 16, 2026

Developer handoff for the updated [website](https://proudlittlelearners.com/). Apply only the edits below to the current release. This supersedes the earlier homepage recommendations. No redesign needed.

Blockquotes and the button labels in section 6 contain customer-facing text. Render them as normal headings, paragraphs, captions and links as indicated. Leave the rest of this document internal.

## 1. Homepage opening · / and /index.html

Replace the headline beginning “Know what to say” and the paragraph below it. Keep the age label, worksheet preview and both button destinations. Shorten the details line to leave room for a research link immediately below the buttons. Keep the first button visually dominant.

Small line above the heading, unchanged

> Kindergarten math at home · Ages 5–6

H1

> Give your child a strong start in math.

Body

> Help your child go from counting to adding with confidence. Our printable activities show you where to start, what to say when they get stuck and when to move on.

Details line

> About 10 minutes a day · No teaching experience needed

Buttons, in order

> [Try a free lesson](#lesson)
>
> [Find the right addition pack](#packs)

New text link below both buttons, before the worksheet preview on mobile. Use regular underlined text instead of another button or badge.

> [See the research behind our teaching strategies](#research)

Keep the current parent prompt with the worksheet. On desktop leave it with the preview in the right column. Do not repeat it in the left column.

### Why here

The current headline and the very next lesson both start with a child struggling. Lead with what the parent wants for the child. Keep the moment of frustration in the lesson, where the parent immediately learns what to do. The research link should be visible without interrupting the explanation or competing with the two actions.

## 2. Free lesson · #lesson

Keep the current lesson heading, groups of stars, parent prompt, follow-up turn and advice about stopping. Two small edits will make the lesson easier to read aloud and connect it to the paid guide.

Replace the sentence beginning “Now write” with

> Write 2 + 1 = 3. Point to the 2 and ask, “Which two stars go with this number?” Then point to the 1 and ask, “Can you find the other star?”

Replace the closing caption beginning “Try this at home” with the following paragraph. Put it immediately before the existing beginner pack link.

> The counting prompt comes from the parent guide for Adding within 5. The guide also shows you which page to try again if your child is still guessing.

Keep the link

> [See the full beginner pack](/products/k-addition-beginner.html)

## 3. Explain the research · homepage #research

Replace the current “Why start with pictures?” section in its existing position, directly after the practice routine and before the two purchase options. Add id="research" to the section. Account for the sticky header so the heading stays visible when approached from the new text link.

H2

> Why counting comes before adding

Body

> Your child might be able to count three stars and still wonder what 2 + 1 means. When you draw two stars beside one more, they can see how the numbers fit together.
>
> That’s one way we put early math research into practice. We start with a skill your child already knows and use it to teach the next one.

Link

> [Explore the teaching strategies and research](/our-educational-approach.html#sources)

This explains a specific teaching choice in language parents can use. Skip a separate research banner, a second list of methods or a statistic about later school achievement.

## 4. Teaching page · /our-educational-approach.html

Keep the practical examples and existing opening. Set id="sources" on the section now titled “What guides our approach?” Replace that heading and its paragraphs with the following. Keep the current free lesson link below it.

H2

> How research shapes our activities

First paragraph

> The Institute of Education Sciences recommends teaching number skills in a sequence that builds on what children can already do. In our addition packs, children start by counting small groups, then put groups together and use numbers to show what happened.

Source link directly below

> [Read Teaching Math to Young Children](https://ies.ed.gov/ncee/wwc/PracticeGuide/18)

Second paragraph with inline link

> [Research on spaced practice](https://pubmed.ncbi.nlm.nih.gov/26173288/) supports revisiting a skill over several days. We suggest about 10 minutes at a time so practice can fit into your day. Stop sooner if your child needs a break.

Separate subheading and standards link

> What kindergarten skills do we cover?
>
> The addition packs give children practice combining groups, finding different ways to make 10 and solving simple stories with totals up to 10.
>
> [See the kindergarten math standards](https://learning.ccsso.org/wp-content/uploads/2022/11/ADA-Compliant-Math-Standards.pdf)

Short note

> The research guides how we design the activities. It hasn’t established how much progress a child will make with these packs.

Button

> [Try a free lesson](/index.html#lesson)

## 5. Make the level guide easier to use · #packs

The current instructions say to start at the top, but the three choices can sit side by side. Use numbered cards in a fixed reading order. Keep the current product names, prices, counts, descriptions, links and fallback for children working on counting to five. Replace the instructions and questions only.

Intro

> Start with question 1. Choose the first question you can answer “yes” to. Your child can use toys and count them one at a time.

Card 1 · Advanced

> 1. Can your child work out how many toys there are when you put 4 toys and 5 more together?

Card 2 · Intermediate

> 2. Can your child work out how many toys there are when you put 2 toys and 3 more together?

Card 3 · Beginner

> 3. Can your child count 5 toys?

Update the answer to “Which addition pack should we start with?” on /faq.html to match.

> [Try these three questions with toys.](/index.html#packs) Start with question 1 and choose the first one you can answer “yes” to. If your child is still learning to count 5 toys, practice counting together before buying a pack.

## 6. Before checkout opens

At review, all three packs and the weekly plan displayed a closed-checkout notice. The homepage presents prices before that notice appears. If all four offers are still closed, insert the following once below “What would help your family right now?” and above the two options.

> You can preview the activities now. Purchases aren’t open yet. [Try a free lesson](#lesson)

Remove the shared notice as soon as any offer is available. If availability is mixed, put a notice only on the affected card.

> Preview only · Checkout opens soon

On closed individual packs, replace the immediate download instruction with

> Printable PDF · One-time purchase · No subscription

Keep the free lesson available. When an offer is actually ready, remove its preview notice, enable its checkout and use the appropriate button below. Preserve all billing, renewal, cancellation and refund disclosures. Keep one-time prices separate from monthly billing.

| Page | Exact button text |
| --- | --- |
| /products/k-addition-beginner.html | Buy Adding within 5 — $3.99 |
| /products/k-addition-intermediate.html | Buy Adding within 10 — $3.99 |
| /products/k-addition-advanced.html | Buy Story problems within 10 — $3.99 |
| /weekly.html | Subscribe for $3.99 a month |

## 7. Verification before publishing

- Keep the current lesson, pack comparison, weekly plan explanation and genuine teaching examples. No further rewrite of the About page or product introductions is needed for this update.
- Check the revised headline and links at 390 px and 1280 px widths. The current page fit both widths before these edits. Confirm the primary button remains easy to reach and the new text link does not overlap the image.
- Follow the new research link from the hero, then the teaching-page link and both research citations. Confirm each destination loads and headings are visible. Check keyboard navigation and the browser Back button.
- Verify the guide excerpt, repeat-page guidance and progression described above against the final PDFs. Confirm the parent instructions accompany the relevant activities.
- The [IES guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/18) rates teaching number and operations in a developmental progression as supported by moderate evidence. The [IES toolkit](https://ies.ed.gov/ncee/rel/math-young-children/intro) illustrates how children can act out addition with objects. These are sources for teaching choices. Avoid claims that buyers’ children will outperform peers, that 10 minutes is scientifically optimal, or that IES endorses these products.
- Test the correct file, receipt and price for each pack in a test checkout. For the subscription, check current-month access, Monday delivery, monthly renewal and cancellation. The public review did not verify fulfillment or paid access.
