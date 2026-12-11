# Where each product is bought today, and the gaps to one checkout (brief addendum 8, Neo 12-11)

Neo's rule: every product page ends in the same buy flow. Sign in (Apple, Google, GitHub or email, through
auth.rhobear.ai), pick, pay (card, Apple Pay or Google Pay through Stripe), done, landing on the account page.
His standing rulings still hold: servers never include AI usage; a top-up only adds to a Subscription; the API is pay as
you go at the marketplace price.

Names follow Neo's 12-11 rename: Builds is OpenRho (Shell and Space keep their names). Read 2026-12-11 03:00Z from the live pages (api.rhobear.ai/buy, /buy/api, /buy/mcp; copies in
`~/work/marketing-light/sources/live-1211/`) and `l0/SELLABLE.md`. The site side is this repo and is done in the light
pages: every page that sells something ends in the same "Get it" band (sign in, pick, pay) with one button to the place
below. Everything in "Gaps" is checkout code in rhobear-builds (or a Stripe setting) and goes to L0 as a list.

## In short

- **Three checkouts, not one.** `api.rhobear.ai/buy` (Servers, Subscription, Reviews), `/buy/api` (API and speech to
  text) and `/buy/mcp` (MCP packs). Each draws its own sign-in and its own page; a sign-in carries between them only
  inside one tab (the token is `sessionStorage` `rb_token` on api.rhobear.ai).
- **Sign-in is Apple, Google and an email link on all three. GitHub sign-in is on none.** GitHub appears only as
  "Connect GitHub" for Reviews.
- **After paying you land back on the page you bought from, not on an account page.** `api.rhobear.ai/account` exists
  (401 signed out) but no checkout returns there.
- **Apple Pay and Google Pay are not verified.** Stripe Checkout shows them only when they are on in the Stripe
  Dashboard; nobody has checked that (no paid test, no Dashboard read).
- **Three products have no checkout at all:** Herald, Voice and Calls. Their pages say what they are and end without a
  buy step (Herald has Notify me, per L0's ruling E-1210-234251-9295).

## The map

| # (SELLABLE) | Product | Where it is bought today | Sign-in there | After paying | Site page and its button |
|---|---|---|---|---|---|
| 2 | MCP packs ($2.99 / $7.99 / $19.99 a month) | api.rhobear.ai/buy/mcp (rhobear.ai/buy/mcp forwards, 301) | Apple, Google, email | back on /buy/mcp | Home (MCP band, packs band, Buy band), Forge (Get it) -> /buy/mcp |
| 3 | Forge (3D models, charged per model) | No checkout of its own: a pack on /buy/mcp, and each model is charged from the account's credit | Apple, Google, email | back on /buy/mcp | Forge page Get it -> /buy/mcp |
| 4 | API (pay as you go, per token) | api.rhobear.ai/buy/api ($10 / $25 / $50 / $100 packs) | Apple, Google, email | back on /buy/api | Home API band, Catalog Get it -> /buy/api |
| 5 | Speech to text | api.rhobear.ai/buy/api#speech, on the same key | Apple, Google, email | back on /buy/api | Home speech band -> /buy/api#speech |
| 6 | Servers (Starter, $12.99 a month, 1 GB) | api.rhobear.ai/buy, card `server_starter` | Apple, Google, email | back on /buy | Home Servers band and Buy band -> /buy |
| 1 | Reviews ($19 a month) | api.rhobear.ai/buy, card `reviews`; then Connect GitHub and the GitHub App | Apple, Google, email; GitHub only to connect | back on /buy | Home Reviews band -> /buy; Open Reviews -> reviews.rhobear.ai |
| - | Subscription (Shell, Shell Plus, Space; top-up $9.99) | api.rhobear.ai/buy | Apple, Google, email | back on /buy | Not on the public site (Neo, addendum 3); no button |
| 7, 8 | Voice (Standard, Premium) | Standard: api.rhobear.ai/buy/api, on the same key (switch ON in prod 12-11 04:00Z, $4 per million characters; its Voice section on /buy/api waits for builds#314). Premium: nowhere, price on HOLD | Apple, Google, email | back on /buy/api | Voice page: Get an API key -> /buy/api; the try-it box and live call are rhobear-builds#287's widget |
| 11 | Calls (live calls through the MCP) | Nowhere | - | - | Home Calls band -> /voice.html#rho (try a call) |
| 10 | Herald (a business number) | Nowhere on the site; Stripe payment links exist off-site (herald#6) | none | - | Herald page: Notify me (email) |
| 12 | GoRho | Nowhere yet (launch PRs builds#283, gorho#6, marketing#24 open) | - | - | Home GoRho band: Notify me (email) |
| 14 | RHOBEAR Computer | Free, nothing to buy | Its remote door has no Apple sign-in (SELLABLE) | - | Named in the home's Free band |
| 9 | Imagine | Closed to the public (safety scanner first) | - | - | Not sold on the site |

## Gaps for L0 (checkout code in rhobear-builds, or Stripe)

1. **One sign-in for every checkout, GitHub included.** Add GitHub sign-in on auth.rhobear.ai and show it on /buy,
   /buy/api and /buy/mcp next to Apple, Google and email. Keep the session across the three pages (today it is per tab).
2. **Land on the account page.** Every Stripe `success_url` (`/v1/billing/stripe/checkout`, `/v1/inference/checkout`,
   `/v1/mcp/packs/checkout`) returns to its own buy page; Neo wants the account page, showing what was bought.
3. **Apple Pay and Google Pay.** Check they are on in the Stripe Dashboard for the live account, and prove one on a
   phone. Until then the site says only "Stripe takes the payment", never "Apple Pay".
4. **/buy/api still says credit.** "Buy credit", "Your credit", "$26.08 of credit", "credit does not expire". Neo:
   the API is pay as you go at our price per token, charged to the card, no credits. The packs and the x1.1 bonus need
   a ruling (are they still sold, and under what words?).
5. **/buy/mcp says "A Builds plan (Shell, Shell Plus or Space) already includes the MCP"** (and "Builds" is OpenRho now, Neo 12-11) and "Charged from your
   RHOBEAR credit". Neo removed "comes with a plan" wording and "credit" outside Subscription.
6. **/buy puts Servers beside Shell, Space and the $9.99 top-up.** Neo: top-ups are not next to server prices, and
   servers never include AI usage. Starter should be bought on its own page (or its own section without the plans and
   the top-up button).
7. **/buy/mcp shows Voice as "Coming soon"** and three tools as "Not available yet". Neo 12-11: no "coming soon"
   anywhere. List only what is on sale, or describe it without the words.
8. **No checkout for Herald, Voice, Calls or GoRho.** Each needs a card in the one flow before its page gets a buy
   step. Herald also needs its monthly rates (DIRECTION says "rates shown"; none are approved).
9. **Forge has no line of its own.** A buyer picks an MCP pack, but a model is charged "from your credit": how a
   pack-only buyer funds a model (API balance? a top-up?) is not said on any buy page.

## What the site does until the gaps close

- Every "Get it" band says only what is true today on every checkout: sign in "with Apple, Google or a link we email
  you", pick, "Stripe takes the payment". It never says GitHub, Apple Pay, Google Pay or "lands on your account".
  When gaps 1 to 3 close, change the band's words in `_src/light/build.py` (`get_band`) and its sources.
- Each button goes to the checkout in the map, so nothing is a dead end.
