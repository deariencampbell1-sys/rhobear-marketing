# Claims on the light-look pages of rhobear.ai, with a source for each

Written by `_src/light/build.py` from the same list the pages are built from; the build fails
if a page holds any text that is not in this list. Rule (DIRECTION, "WHAT LEADS", Neo 2026-12-10): every claim on a
public page (price, model, limit, feature, what is included) traces to a line in `l0/DIRECTION.md` or to a live buy
page. If it does not trace, it does not ship: it comes out, or it is a TODO for L0 in this sheet. No TODO is ever
written on a page. A TODO marked BEFORE LIVE must be true before that page goes live (brief addendum 8).

## Sources

| Key | Source | What |
|---|---|---|
| MCP | https://api.rhobear.ai/buy/mcp | live buy page, read 2026-12-11 03:00Z |
| API | https://api.rhobear.ai/buy/api | live buy page, read 2026-12-11 03:00Z |
| BUY | https://api.rhobear.ai/buy | live server checkout, read 2026-12-11 03:00Z |
| LEADS | l0/DIRECTION.md | section "WHAT LEADS (Neo 2026-12-10, overrides any bundle wording)" |
| SELL | l0/DIRECTION.md | section "What we sell (launch as soon as possible: today, tomorrow)" |
| PRICES | l0/DIRECTION.md | section "Launch prices (L0 decision 12-09 under Neo's "stop asking, get it done"; from ~/work/pricing-review/REVIEW.md; reversible)" |
| VOICE | l0/DIRECTION.md | section "Voice products (Neo 12-08)" |
| GORHO | l0/DIRECTION.md | section "GoRho (Neo 12-09: start now)" |
| GORHOIS | l0/DIRECTION.md | section "GoRho, what it is (Neo 12-10)" |
| HOWWE | l0/DIRECTION.md | section "How the crew works now" |
| CATALOG | docs/catalog-rows.md | an extract of cloud/models.json in rhobear-builds at 562bceb: the name, id, vendor line and routes of each model |
| TOOLS | docs/FORGE-TOOL-INVENTORY.md | the Forge tool inventory DIRECTION names (Morpheus, forge-mcp, 2026-12-10): only a tool that is built AND has an MCP tool is listed |
| TERMS | https://rhobear.ai/terms.html | the live terms of service, read 2026-12-11 03:00Z |
| RULING | ~/work/marketing-light/sources/l0-2026-12-10-ruling.md | L0 (Trinity) to Worker (marketing-light), board event E-1210-234251-9295, answering CLAIMS.md questions 17, 20 and 21; not a public source |
| SELLABLE | /home/builder/lanes/_telegram/l0/SELLABLE.md | SELLABLE row 7, Standard voice: switch ON in prod 12-11 04:00Z at $4.00/M chars, live and on sale; not a public source |
| A_COMPUTER | ~/work/marketing-light/sources/COMPUTER-README.md | README of rhobear75/rhobear-computer, copied 12-11 for the free MCP section (marketing#27); not a public source |
| A_HOME | ~/work/marketing-light/sources/CONTENT-home.md | content audit of the home page (rhobear-marketing#33); not a public source |
| A_FORGE | ~/work/marketing-light/sources/CONTENT-forge.md | content audit of the Forge page (rhobear-marketing#34); not a public source |
| A_GORHO | ~/work/marketing-light/sources/CONTENT-gorho.md | content audit of GoRho (rhobear-marketing#40); not a public source |
| A_VOICE | ~/work/marketing-light/sources/CONTENT-voice.md | content audit of the Voice page (rhobear-marketing#35); not a public source |
| A_CATALOG | ~/work/marketing-light/sources/CONTENT-catalog.md | content audit of the catalog page (rhobear-marketing#36); not a public source |
| A_HERALD | ~/work/marketing-light/sources/HERALD-CONTENT.md | what Herald really does and the words for its pages (rhobear-marketing#32); not a public source |
| A_MCP | ~/work/marketing-light/sources/CONTENT-mcp.md | content audit of the MCP hub (rhobear-marketing#37); not a public source |
| A_TOOLS | ~/work/marketing-light/sources/CONTENT-tools.md | content audit of the tools page (rhobear-marketing#38); not a public source |
| A_COMMUNITY | ~/work/marketing-light/sources/CONTENT-community-support.md | content audit of community and support (rhobear-marketing#41); not a public source |
| L0 | ~/work/BRIEF-marketing-light-2.md | brief addenda 4 to 8 (Morpheus relaying Neo, 2026-12-10 and 12-11); not a public source, so a line whose only source is L0 is also a TODO below |

## Home page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR: our tools, inside your AI | MCP | Our tools, inside your AI. |
| 2 | Page title and description | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in. Pick a monthly pack of calls and see every call you make. | MCP | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in. Pick a monthly pack of calls and see every call you make. |
| 3 | MCP connectors (the default hero) | 3D models | MCP | 3D models / Live |
| 4 | MCP connectors (the default hero) | Speech to text | MCP | Speech to text / Live |
| 5 | MCP connectors (the default hero) | Our tools, inside your AI. | MCP<br>LEADS | Our tools, inside your AI.<br>MCP connectors lead ... by default rhobear.ai opens on the MCP connectors |
| 6 | MCP connectors (the default hero) | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in. Pick a monthly pack of calls and see every call you make. | MCP | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in. Pick a monthly pack of calls and see every call you make. |
| 7 | Connect | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address and keep sign-in on OAuth. | MCP | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address, keep sign-in on OAuth. |
| 8 | Connect | On claude.ai open Settings, then Connectors, then Add custom connector. Name it RHOBEAR, paste the server address, then Connect and sign in. | MCP | On claude.ai: Settings, then Connectors, then Add custom connector. Name it RHOBEAR and paste the server address, then Connect and sign in. |
| 9 | Connect | On gemini.google.com open Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. | MCP | On gemini.google.com: Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. |
| 10 | Connect | Run claude mcp add --transport http rhobear https://api.rhobear.ai/mcp, then /mcp to sign in. | MCP | Claude Code: claude mcp add --transport http rhobear https://api.rhobear.ai/mcp , then /mcp to sign in. |
| 11 | Connect | https://api.rhobear.ai/mcp | MCP | Server address https://api.rhobear.ai/mcp |
| 12 | Connect | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. | MCP | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. |
| 13 | Connect | Paste the address. Sign in. | MCP | Connect / Paste the server address, then sign in with this account |
| 14 | Connect | Paste the server address into your AI app, then sign in with your RHOBEAR account. | MCP | Paste the server address, then sign in with this account ... Sign in with your RHOBEAR account. |
| 15 | MCP packs | $2.99 / month | MCP<br>PRICES | MCP Starter / $2.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 16 | MCP packs | 1,000 tool calls a month | MCP | MCP Starter / $2.99 / month / 1,000 tool calls a month |
| 17 | MCP packs | $7.99 / month | MCP<br>PRICES | MCP Plus / $7.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 18 | MCP packs | 5,000 tool calls a month | MCP | MCP Plus / $7.99 / month / 5,000 tool calls a month |
| 19 | MCP packs | $19.99 / month | MCP<br>PRICES | MCP Pro / $19.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 20 | MCP packs | 15,000 tool calls a month | MCP | MCP Pro / $19.99 / month / 15,000 tool calls a month |
| 21 | MCP packs | A monthly pack of calls. | MCP | Pick a monthly pack of calls |
| 22 | MCP packs | When a pack runs out, the next call asks you to move up. Cancel any time. | MCP | No surprise charges: when a pack runs out, the next call asks you to move up. / Cancel any time |
| 23 | MCP packs | 3D models are charged at our cost + 20%, never from the pack. | MCP<br>PRICES | Make, see and find / at our cost + 20%, never from the pack<br>Tools that pay upstream (search, scrape, image, 3D, vision) are charged in credits at cost x1.2 per call. |
| 24 | Voice | Your words, read aloud. | LEADS | our voices reading text, custom fine-tuned voices |
| 25 | Voice | Type something and hear one of our voices read it. | LEADS | type your own words, hear it streamed |
| 26 | Voice | Standard voices are $4 per million characters. | SELLABLE<br>SELLABLE | Trinity approved $4/M<br>$4.00/M chars |
| 27 | Speech to text | Send audio. Get the transcript. | MCP | Speech to text / Live / Send an audio file and get the transcript, on our own speech recognition. |
| 28 | Speech to text | Speech to text runs on our own speech recognition, on your API key, by the second of audio. | API<br>API | Speech to text  Our own speech recognition, on the same key<br>per second of audio |
| 29 | Speech to text | From $0.0003 a minute of audio. | API | Audio files: / rhobear-asr-fast / (English, fastest) / $0.0003 / $0.018 |
| 30 | Herald | A phone number for your agent. | LEADS | give your agent a phone number |
| 31 | Herald | A local number from us. Your agent calls you from it, and you can call the number to reach your agent while it is connected. | A_HERALD<br>A_HERALD<br>A_HERALD<br>A_HERALD<br>LEADS | A local business number from us<br>Your own AI calls<br>You call your number and reach your agent<br>only when your own AI is connected<br>buy a phone number for your business straight from us |
| 32 | Forge | Turn a picture into a 3D model. | LEADS<br>MCP | an image or link from any AI becomes a 3D model<br>Make a 3D model from a picture or a prompt. |
| 33 | Forge | Bring a picture from any AI. Your agent has Forge resize it, split it to fit your printer, or make it a cup cozy. We run the engine, so you install nothing. | TOOLS<br>TOOLS<br>TOOLS<br>LEADS | forge.part_transform<br>forge.fit_bed<br>The fitted holder makes can sleeves<br>the app is the engine and the Forge MCP is us hosting that engine's compute ... nobody has to install the engine |
| 34 | API | One key for open models. | API | Open models, one API key. |
| 35 | API | Pay as you go: you pay our price per token. | LEADS<br>API | buying API tokens = the visitor accepts our marketplace price at the point of sale and we charge the card. No monthly, no credits.<br>pay per token at the prices below |
| 36 | Servers | A small server, set up for you. | SELL<br>LEADS | Managed cloud computer: a small server (from 1 GB) we pre-configure with a harness and our MCP connectors<br>the servers page says we set it up and manage it |
| 37 | Servers | We set it up with a harness and our MCP connectors, and we manage it. You can shell in. Pi is the default harness. | SELL<br>LEADS<br>LEADS<br>BUY | we pre-configure with a harness and our MCP connectors ... Customers may shell in. ... Default harness: Pi<br>the servers page says we set it up and manage it<br>where a page says Pi, link the word to https://pi.dev<br>Pi installed as your harness |
| 38 | Servers | From $12.99 a month for the whole 1 GB server. | BUY<br>PRICES | Starter / $12.99 / month / A whole 1 GB server of your own<br>Starter 1 GB = $12.99 |
| 39 | Reviews | AI code reviews on your pull requests. | BUY | Reviews / AI code reviews on your GitHub pull requests, dashboard at reviews.rhobear.ai |
| 40 | Reviews | Reviews of your GitHub pull requests, with a dashboard at reviews.rhobear.ai. $19 a month. | BUY<br>PRICES | Reviews / $19.00 / month / AI code reviews on your GitHub pull requests, dashboard at reviews.rhobear.ai<br>Reviews: $19/month, live. |
| 41 | Each product stands alone | from $2.99 / month | MCP<br>PRICES | MCP Starter / $2.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 42 | Each product stands alone | pay as you go per token | LEADS | buying API tokens = the visitor accepts our marketplace price at the point of sale and we charge the card. No monthly, no credits. |
| 43 | Each product stands alone | from $12.99 / month | BUY<br>PRICES | Starter / $12.99 / month / A whole 1 GB server of your own<br>Starter 1 GB = $12.99 |
| 44 | Each product stands alone | Buy only what you use. | LEADS | Every product stands alone and they can be combined. |
| 45 | Each product stands alone | MCP packs, API usage and servers are sold separately, and they work together. | LEADS | The managed server is bought on its own; API usage (keys, credit packs ...) is bought on its own; MCP packs are bought on their own. |
| 46 | Who we are | We host our own speech recognition and 3D. | API<br>CATALOG | Speech to text  Our own speech recognition, on the same key<br>3D generation / asset-generate / RHOBEAR compute |
| 47 | Who we are | We run our own speech recognition and 3D generation. Every change is reviewed and tested before it ships. | A_HOME<br>API<br>CATALOG<br>HOWWE | We run our own speech recognition and 3D generation<br>Speech to text  Our own speech recognition, on the same key<br>3D generation / asset-generate / RHOBEAR compute<br>Merge gate: Astra 0 CRITICAL / 0 HIGH at the exact head plus a passing runner |
| 48 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Home page: TODOs for L0 (kept in this sheet only; never on a page)

- **MCP packs:** How a pay-per-use tool is paid. /buy/mcp says "charged from your RHOBEAR credit"; DIRECTION says credits belong only to Subscription, so the pages say what a tool costs and leave the word out. The buy page and the pages need one answer (CHECKOUT-MAP.md gap 5).
- **Speech to text:** Calls: the band is gone. The only calling MCP rings the owner's own confirmed numbers, on a Herald number; nobody else can be rung (CONTENT-home.md rows 28 and 29). It returns if Calls becomes a product, or folds into Herald.
- **Forge:** GORHO_LIVE: the GoRho band is off the home page until gorho.rhobear.ai answers and the download is public (CONTENT-gorho.md, CONTENT-home.md rows 34 and 35). When it returns, drop "open-source" (the repo is private) and "our web editor" (the light editor is local and view-only): CONTENT-gorho.md has the words.
- **API:** BEFORE LIVE: API is pay as you go on the page (DIRECTION), but /buy/api still sells "$10 of credit" packs. The buy page has to change to card-at-checkout wording before the site converts (CHECKOUT-MAP.md gap 4; rhobear-builds, not this repo).
- **Servers:** BEFORE LIVE: /buy sells the $12.99 Starter (live since 12-11, SELLABLE row 6), but the same page lists the Shell plans and a top-up beside it, which DIRECTION forbids next to servers (CHECKOUT-MAP.md gap 6). The servers page of its own ("we set it up and manage it") is not drawn yet; the band says it.
- **Reviews:** Reviews gets a product page like Forge and Voice: a picture or demo of a real review. Not drawn yet; it needs a real review to show.
- **Each product stands alone:** Subscription (the monthly plans) has no band or tile: it stays off the public page until the checkout sells the plans and the list of what one unlocks is approved (L0 E-1210-183900-de3a, brief addendum 4). The plans draft is on main in docs/design-study only.
- **Each product stands alone:** Free and open source: the band is gone. Every repo it named is private and there is no download (CONTENT-home.md rows 48 to 53). It returns when a repo is public with a licence, with Neo's line "We built the tooling so you don't have to. All open source, yours to upgrade and change as you please." The TRELLIS line moved to Who we are.
- **Who we are:** WHO WE ARE needs Neo's words: "how we build the site, and what we do best" (DIRECTION) has no fact I can cite beyond the review-and-test gate, and "what we do best" is his to say. The band states only what has a source.
- **Who we are:** No "coming soon" band (Neo 12-11, brief addendum 8, replacing the earlier one). The OpenRho app and Rho are not on the page until they ship.

### Home page: labels (state nothing: product names, buttons, section labels)

“API”, “Buy what you need”, “Catalog”, “ChatGPT”, “Child safety”, “Claude”, “Claude Code”, “Community”, “Connect”, “Contact us”, “Copied”, “Copy”, “Follow”, “Forge”, “Gemini”, “Get Reviews”, “Get a server”, “Get an API key”, “GitHub”, “Hear the voices”, “Herald”, “How Forge works”, “How Herald works”, “How to connect”, “Instagram”, “Law enforcement”, “MCP Plus”, “MCP Pro”, “MCP Starter”, “MCP connectors”, “MCP packs”, “Menu”, “More”, “Open Reviews”, “Pick a pack”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “See models and prices”, “Servers”, “Speech to text”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Usage policy”, “Voice”, “Who hosts each model”, “Who we are”, “X”.

## Forge page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR Forge: turn a picture into a 3D model | LEADS | an image or link from any AI becomes a 3D model |
| 2 | Page title and description | Forge is a 3D engine. The Forge MCP is that engine running on our computers, so there is nothing to install. | LEADS | the app is the engine and the Forge MCP is us hosting that engine's compute ... nobody has to install the engine |
| 3 | Hero | Turn a picture into a 3D model. | LEADS<br>TOOLS | an image or link from any AI becomes a 3D model<br>forge.make ... prompt ... image_url |
| 4 | Hero | Forge is a 3D engine, and the Forge MCP is that engine running on our computers, so you install nothing. | LEADS | the app is the engine and the Forge MCP is us hosting that engine's compute ... nobody has to install the engine |
| 5 | Hero | 3D generation runs on TRELLIS. | LEADS | 3D generation on TRELLIS |
| 6 | How it goes | Ask ChatGPT, or any AI, for a picture. | LEADS<br>L0 | an image or link from any AI<br>ask ChatGPT for a picture |
| 7 | How it goes | Your agent passes the picture's link to Forge through our MCP. | TOOLS<br>L0 | forge.make ... prompt ... image_url<br>your agent passes the link through our MCP |
| 8 | How it goes | Forge turns it into a 3D model. | LEADS<br>TOOLS | an image or link from any AI becomes a 3D model<br>forge.make ... prompt ... image_url |
| 9 | How it goes | Ask for a cup cozy, and Forge makes a fitted sleeve for a can or a pint. | TOOLS<br>LEADS | The fitted holder makes can sleeves ... and a tapered pint sleeve ... forge.part_add ... with a fitted template<br>an image or link from any AI becomes a 3D model ... a cup cozy |
| 10 | How it goes | A picture. A model. A cup cozy. | LEADS<br>TOOLS<br>TOOLS | an image or link from any AI becomes a 3D model ... a cup cozy<br>forge.make ... prompt ... image_url<br>The fitted holder makes can sleeves ... and a tapered pint sleeve ... forge.part_add ... with a fitted template |
| 11 | How it goes | Your agent uses Forge's tools from any chat: make, shape, fit and export. | A_FORGE | Your agent uses Forge's tools from any chat: make, shape, fit and export. |
| 12 | What your agent can do | From a prompt, or from a picture by its link. | TOOLS | forge.make ... prompt ... image_url |
| 13 | What your agent can do | Cut to your printer's bed with keyed or dowel joins, or split a part into colour bands. | TOOLS<br>MCP | forge.fit_bed ... (cut to the bed, keyed/dowel)<br>forge.part_bands · Split a part into colour bands |
| 14 | What your agent can do | Resize, rotate, mirror, lay flat. Twist, taper, bend, smooth. | TOOLS | forge.part_transform ... (resize, scale, rotate, move, mirror, lay flat, place) ... forge.part_reshape ... (inflate, twist, taper, smooth, bend) |
| 15 | What your agent can do | Can cozies and a tapered pint sleeve. | TOOLS | The fitted holder makes can sleeves ... and a tapered pint sleeve ... forge.part_add ... with a fitted template |
| 16 | What your agent can do | Knurl, ribs, waves and dots. Text on a part. | TOOLS<br>TOOLS | knurl, ribs, waves, dots ... forge.part_texture<br>text wrapped on a round part ... and 3D text are built ... forge.part_text |
| 17 | What your agent can do | Join two parts, or cut one out of the other. | TOOLS | Join / Cut two parts (CSG) ... forge.part_combine |
| 18 | What your agent can do | Finds thin walls and holes, then thickens the part or prints it bigger. | TOOLS | Print check and fixes (thin walls, holes; thicken or print bigger) ... forge.print_check ... forge.print_fix |
| 19 | What your agent can do | Paint by brush, and set a filament for each part. | TOOLS | Paint by brush, filament per part, AMS colour match ... forge.part_filament ... forge.part_paint |
| 20 | What your agent can do | Render a picture. Export 3MF or STL. | TOOLS | Render a picture, export 3MF/STL ... forge.render ... forge.export |
| 21 | What your agent can do | Make, shape, fit and export. | A_FORGE | Your agent uses Forge's tools from any chat: make, shape, fit and export. |
| 22 | Price | Charged per model. | MCP | 3D models / Charged from your credit per model. |
| 23 | Price | 3D models are charged at our cost + 20%, never from an MCP pack. | MCP<br>PRICES | Make, see and find / at our cost + 20%, never from the pack<br>Tools that pay upstream (search, scrape, image, 3D, vision) are charged in credits at cost x1.2 per call. |
| 24 | Connect | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address and keep sign-in on OAuth. | MCP | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address, keep sign-in on OAuth. |
| 25 | Connect | On claude.ai open Settings, then Connectors, then Add custom connector. Name it RHOBEAR, paste the server address, then Connect and sign in. | MCP | On claude.ai: Settings, then Connectors, then Add custom connector. Name it RHOBEAR and paste the server address, then Connect and sign in. |
| 26 | Connect | On gemini.google.com open Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. | MCP | On gemini.google.com: Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. |
| 27 | Connect | Run claude mcp add --transport http rhobear https://api.rhobear.ai/mcp, then /mcp to sign in. | MCP | Claude Code: claude mcp add --transport http rhobear https://api.rhobear.ai/mcp , then /mcp to sign in. |
| 28 | Connect | https://api.rhobear.ai/mcp | MCP | Server address https://api.rhobear.ai/mcp |
| 29 | Connect | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. | MCP | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. |
| 30 | Connect | Paste the address. Sign in. | MCP | Connect / Paste the server address, then sign in with this account |
| 31 | Connect | Paste the server address into your AI app, then sign in with your RHOBEAR account. | MCP | Paste the server address, then sign in with this account ... Sign in with your RHOBEAR account. |
| 32 | Connect | An MCP pack, from $2.99 a month. 3D models are charged per model. | MCP<br>MCP | MCP Starter / $2.99 / month<br>3D models / Charged from your credit per model. |
| 33 | Get it (the one buy flow) | With Apple, Google or a link we email you. | MCP<br>BUY | Sign in with Apple / Email me a sign-in link / Continue with Google<br>Sign in the way you sign in to RHOBEAR (an email link, Google or Apple) |
| 34 | Get it (the one buy flow) | Stripe takes the payment. Cancel a monthly plan any time. | BUY<br>MCP | Payments are handled by Stripe. Cancel any time<br>Cancel any time |
| 35 | Get it (the one buy flow) | Three steps, one account. | API | The same RHOBEAR account you use everywhere else. |
| 36 | Get it (the one buy flow) | The same RHOBEAR account works for everything you buy from us. | API | The same RHOBEAR account you use everywhere else. |
| 37 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Forge page: TODOs for L0 (kept in this sheet only; never on a page)

- **Hero:** The hero picture is a real Forge delivery (the production dragon make of 12-10, SELLABLE row 3), cut out of its black-ground preview. SELLABLE is not a public source, so the page says nothing about the picture. A render on a light ground replaces it.
- **Hero:** A picture for each step of the story (the picture asked for, the model, the cup cozy) and for each tool card. They must be real Forge output, not drawn; none exists yet, so the story is told in words.
- **What your agent can do:** Left off because the inventory says not built or not reachable: helmet, shelf, a candle-jar preset, hanging hooks (the code exists but is hidden). SELLABLE row 3 lists new tools in review (hanger, puzzle, cut, mold, stamp, flexi, cozies, potion, shelf sitter, clicker, wearable, MyFit); each joins the page when forge-mcp's inventory marks it built and live.
- **What your agent can do:** Left off although the inventory lists an MCP tool, because L0's list of 12-10 does not name them: infill per part, plates and estimates, mesh repair and inspect, assembly steps, the design record, measured parts, the plain-words edit (forge.edit), MakerWorld links, colour bands, area edits, and the read-only printer tools (off by default). Say which of these join the page.
- **What your agent can do:** The Forge app: the band and the Get the app link are gone. rhobear75/forge is private with no releases, so there is nothing to download, and no Forge app price is in DIRECTION or on a buy page (CONTENT-forge.md row 23). They return with a public build.
- **Price:** What one model costs. SELLABLE row 3 records $0.372 a make (re-measure ~12-17), but that is not in DIRECTION or on a buy page. And what the other Forge tools cost a call, if anything.
- **Held back:** The live Forge page (mcp/forge.html) says this, with no source: Printable models at the height you ask for.
- **Held back:** The live Forge page (mcp/forge.html) says this, with no source: One Forge job per account at a time.
- **Held back:** The live Forge page (mcp/forge.html) says this, with no source: Trying Forge in the testing grounds.
- **Held back:** The live Forge page (mcp/forge.html) says this, with no source: The line “Say it. Hold it.”, because it promises a print.

### Forge page: labels (state nothing: product names, buttons, section labels)

“API”, “Ask for a picture”, “Catalog”, “ChatGPT”, “Child safety”, “Claude”, “Claude Code”, “Community”, “Connect”, “Contact us”, “Copied”, “Copy”, “Fitted sleeves”, “Follow”, “Forge”, “Gemini”, “Get it”, “Get the model”, “GitHub”, “Herald”, “How it goes”, “How to connect”, “Instagram”, “Join and cut”, “Law enforcement”, “MCP connectors”, “MCP packs”, “Make a model”, “Menu”, “More”, “Paint per part”, “Pass the link”, “Pay”, “Pick”, “Pick a pack”, “Price”, “Print check and fix”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Render and export”, “Report a concern”, “Resize and reshape”, “Reviews”, “Safety and legal”, “Servers”, “Sign in”, “Speech to text”, “Split”, “Support”, “Terms”, “Testing grounds”, “Texture and text”, “Then a cup cozy”, “Tools”, “Usage policy”, “Voice”, “What your agent can do”, “X”, “forge.fit_bed, forge.part_bands”, “forge.make”, “forge.part_add”, “forge.part_combine”, “forge.part_paint, forge.part_filament”, “forge.part_texture, forge.part_text”, “forge.part_transform, forge.part_reshape”, “forge.print_check, forge.print_fix”, “forge.render, forge.export”.

## Voice page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR Voice: your words, read aloud | LEADS | our voices reading text |
| 2 | Page title and description | Type your own words and hear them streamed back. | LEADS | type your own words, hear it streamed |
| 3 | Hero and the try-it box | Your words, read aloud. | LEADS | our voices reading text, custom fine-tuned voices |
| 4 | Hero and the try-it box | Type something and listen as it is spoken back to you. Trying it takes a quick free sign-in. | LEADS<br>LEADS | type your own words, hear it streamed<br>Trying it needs a quick free sign-in to prove you are human |
| 5 | Speakers | Our own voices, on our own servers. | MCP | Standard voices on our own servers, and Premium voices with delivery direction and your own voice (with consent). |
| 6 | Speakers | $4 / million characters | SELLABLE<br>SELLABLE | Trinity approved $4/M<br>$4.00/M chars |
| 7 | Speakers | Takes direction on how to say it. | MCP | Standard voices on our own servers, and Premium voices with delivery direction and your own voice (with consent). |
| 8 | Speakers | Hear our speakers. | LEADS | the speakers, cloning, instructable delivery, and a try-it box |
| 9 | Speakers | Standard voices run on our own servers. Premium voices take direction on how to say it. | A_VOICE | Standard voices run on our own servers. Premium voices take direction on how to say it. |
| 10 | Speakers | The Standard voices are alba, michael and fantine, from kyutai/tts-voices under CC BY 4.0. | SELLABLE<br>VOICE | voices list alba/michael/fantine at $4/M<br>Standard: our own CPU voices (Pocket TTS / Paradee) ... kyutai/tts-voices ... CC BY 4.0 |
| 11 | Delivery | Tell it how to say it. | LEADS<br>VOICE | the speakers, cloning, instructable delivery, and a try-it box<br>CustomVoice presets with delivery instructions |
| 12 | Delivery | Premium voices follow your delivery instructions. | VOICE<br>MCP | CustomVoice presets with delivery instructions<br>Standard voices on our own servers, and Premium voices with delivery direction and your own voice (with consent). |
| 13 | Get it | An API key. Standard voices are $4 per million characters. | SELLABLE<br>SELLABLE<br>SELLABLE | Trinity approved $4/M<br>$4.00/M chars<br>prepaid speech at api.rhobear.ai |
| 14 | Get it (the one buy flow) | With Apple, Google or a link we email you. | MCP<br>BUY | Sign in with Apple / Email me a sign-in link / Continue with Google<br>Sign in the way you sign in to RHOBEAR (an email link, Google or Apple) |
| 15 | Get it (the one buy flow) | Stripe takes the payment. Cancel a monthly plan any time. | BUY<br>MCP | Payments are handled by Stripe. Cancel any time<br>Cancel any time |
| 16 | Get it (the one buy flow) | Three steps, one account. | API | The same RHOBEAR account you use everywhere else. |
| 17 | Get it (the one buy flow) | The same RHOBEAR account works for everything you buy from us. | API | The same RHOBEAR account you use everywhere else. |
| 18 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Voice page: TODOs for L0 (kept in this sheet only; never on a page)

- **Hero and the try-it box:** BEFORE LIVE: the try-it box is rhobear-builds#287's widget (api.rhobear.ai/try/widget.js), embedded the way its contract says (cloud/docs/FREE-TRIES.md "The widget"). It draws only once #287 and rhobear-voice#1 are merged and deployed with RHOBEAR_TRY_ENABLED=true; until then the page's own box says trying is closed. The widget's own words (the tries meter, the voices, the sign-in notice) are #287's and its claims list, not this sheet.
- **Hero and the try-it box:** BEFORE LIVE: the privacy page needs #287's "Free tries on rhobear.ai" section at anchor #free-tries and the retitle to "RHOBEAR Privacy Policy" (FREE-TRIES.md "Privacy"; L0's answers of 12-10). The widget links there. That change is in this repo, in the legal-pages PR.
- **Speakers:** The speakers and their recorded examples come from the widget (#287: 29 examples, our six voices, the Standard voices with their CC BY credits, the partner voices); the page names none itself. Licences decide the list (DIRECTION, Voice products).
- **Speakers:** Voice cloning: the band is gone. #287's /v1/try/clone answers 501 (a mock), so a Premium voice cannot speak as you (CONTENT-voice.md rows 9 and 10). It returns with a real clone path and a stored consent record: "Clone your own voice. We clone only a consenting person's own voice, and we keep a record of that consent."
- **Get it:** BEFORE LIVE: the call box draws only once RHOBEAR_TRY_CALL_ENABLED is on with a public wss:// call server (FREE-TRIES.md "What is not real yet"). Whether a call spends free tries: yes, one (#287).
- **Get it:** Voice shows the Standard price only ($4 a million characters, SELLABLE row 7: switch ON 12-11 04:00Z, live and on sale). Premium has no price (on HOLD) and is not on sale; the page describes it without one. The Standard voices' CC BY credit line is in the page's note. /buy/api gets its Voice section with builds#314; until then the buy step is the API key, which the voice route uses.
- **Get it:** Was: voice prices are on HOLD. /buy/mcp still says "Voice (text to speech): Coming soon"; the page says neither. The Voice page has no buy step until a voice price is set (CHECKOUT-MAP.md).

### Voice page: labels (state nothing: product names, buttons, section labels)

“API”, “Catalog”, “Child safety”, “Community”, “Connect”, “Contact us”, “Delivery”, “Follow”, “Forge”, “Get an API key”, “Get it”, “GitHub”, “Herald”, “How to connect”, “Instagram”, “Law enforcement”, “Loading”, “MCP connectors”, “MCP packs”, “Menu”, “More”, “Pay”, “Pick”, “Premium”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “Servers”, “Sign in”, “Speakers”, “Speech to text”, “Standard”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Trying it here is closed right now”, “Trying it here needs JavaScript”, “Type your own words”, “Usage policy”, “Voice”, “X”.

## Herald page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR Herald: a phone number for your AI agent | LEADS | give your agent a phone number |
| 2 | Page title and description | Get a local phone number from us and connect your AI agent to it. Your agent calls you from your number, and you can call it to reach your agent while it is connected. | A_HERALD<br>A_HERALD<br>A_HERALD | Get a local phone number from us and connect your AI agent to it<br>Your own AI calls<br>only when your own AI is connected |
| 3 | Hero | A phone number for your agent. | LEADS | give your agent a phone number |
| 4 | Hero | A local business number from us. Your AI agent calls you from it, and you can call the number to reach your agent while it is connected. | A_HERALD<br>A_HERALD<br>A_HERALD<br>A_HERALD<br>LEADS | A local business number from us<br>Your own AI calls<br>You call your number and reach your agent<br>only when your own AI is connected<br>buy a phone number for your business straight from us |
| 5 | Hero | Monthly. | LEADS | straight from us (Telnyx, already set up), monthly, rates shown |
| 6 | Who it is for | No business needed | LEADS | No business needed: a sole proprietor signs up and gets it right away |
| 7 | Who it is for | On your own? You can still have one. | LEADS | No business needed: a sole proprietor signs up and gets it right away |
| 8 | Who it is for | A sole proprietor can have a number too. | LEADS | No business needed: a sole proprietor signs up and gets it right away |
| 9 | The agent | Works with the agent you use. | A_HERALD | Works with the agent you use. |
| 10 | The agent | Connect Claude Code, Codex or any MCP app. It can call you and wait for your reply while it keeps working. | A_HERALD<br>A_HERALD | Connect Claude Code, Codex or any MCP app<br>wait for your reply while it keeps working |
| 11 | Only your numbers | Only your numbers. | A_HERALD | Only your numbers. |
| 12 | Only your numbers | Your agent calls only the mobiles you confirm from that phone. Nobody else. | A_HERALD<br>A_HERALD | only the mobiles you confirm from that phone<br>Nobody else |
| 13 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Herald page: TODOs for L0 (kept in this sheet only; never on a page)

- **Hero:** BEFORE LIVE, RATES: DIRECTION says "monthly, rates shown". No rate is in DIRECTION or on a live page (the live Stripe links are $49 and $99 a month, texting add-on $30 + $39 setup: HERALD-CONTENT.md G1, not approved). The page shows no number until L0 gives the rates.
- **Hero:** BEFORE LIVE, THE BUTTON: Herald has no checkout on the site (SELLABLE row 10). The page has no button: Neo 12-11 says no coming soon, and HERALD-CONTENT.md 3.4 says no Notify me. L0 picks: put a Herald card in the site checkout and use Buy, or keep the page without a button.
- **Only your numbers:** Texts: no surface promises texting (home band, hero, agent band, title, description) until the RHOBEAR carrier campaign is approved (HERALD-CONTENT.md F8, G5); then update every surface together. A call is answered only while the owner's agent is connected (F6), and the copy says so.
- **Only your numbers:** Left off Herald until built (HERALD-CONTENT.md 3.1 and 3.4): an AI that answers your callers, picking the model or pasting your own API key, booking, payments, the contact book, porting, a list of numbers to choose from, and "put it on your site". Texts ("text your number and your agent answers") wait for the carrier campaign (G5); texting your customers waits for G6.
- **Only your numbers:** A picture of Herald at work (a real call answered, the number on a site). None exists; the page shows the house Herald icon as its mark.

### Herald page: labels (state nothing: product names, buttons, section labels)

“API”, “Catalog”, “Child safety”, “Community”, “Connect”, “Contact us”, “Follow”, “Forge”, “GitHub”, “Herald”, “How to connect”, “Instagram”, “Law enforcement”, “MCP connectors”, “MCP packs”, “Menu”, “More”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “Servers”, “Speech to text”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Usage policy”, “Voice”, “X”, “Your agent”, “Your numbers”.

## Catalog page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR Catalog: who hosts each model | LEADS | every model (text, voice, speech, image, 3D) shows who hosts it ... RHOBEAR-hosted, or a named provider |
| 2 | Page title and description | Text, speech and 3D. Each one is hosted by RHOBEAR or by the provider named beside it. | LEADS | every model (text, voice, speech, image, 3D) shows who hosts it ... RHOBEAR-hosted, or a named provider |
| 3 | Header | Models we host, then the marketplace. | A_CATALOG | Models we host, then the marketplace. |
| 4 | Header | Text, speech and 3D, each hosted by RHOBEAR or by the provider named beside it. The text models and speech to text work with one API key. | LEADS<br>API<br>API | every model (text, voice, speech, image, 3D) shows who hosts it ... RHOBEAR-hosted, or a named provider<br>one API key.<br>Speech to text  Our own speech recognition, on the same key |
| 5 | Rows | Qwen3-TTS 1.7B | VOICE | Qwen3-TTS 1.7B on our GPU |
| 6 | Rows | Premium voices · Alibaba | VOICE<br>CATALOG | Premium: Qwen3-TTS 1.7B on our GPU<br>Rho voice / rho-voice / Alibaba |
| 7 | Rows | RHOBEAR | VOICE | Qwen3-TTS 1.7B on our GPU |
| 8 | Rows | Pocket TTS | VOICE | Standard: our own CPU voices (Pocket TTS / Paradee) |
| 9 | Rows | Standard voices · Kyutai | VOICE | kyutai/tts-voices |
| 10 | Rows | RHOBEAR | VOICE | Standard: our own CPU voices |
| 11 | Rows | $4 / M characters | SELLABLE<br>SELLABLE | Trinity approved $4/M<br>$4.00/M chars |
| 12 | Rows | rhobear-asr-fast | API | rhobear-asr-fast / (English, fastest) |
| 13 | Rows | Audio files, English | API | Audio files: / rhobear-asr-fast / (English, fastest) |
| 14 | Rows | RHOBEAR | API | Our own speech recognition |
| 15 | Rows | $0.0003 / min | API | Audio files: / rhobear-asr-fast / (English, fastest) / $0.0003 / $0.018 |
| 16 | Rows | nemotron-en-0.6b | API | nemotron-en-0.6b / (English) |
| 17 | Rows | Live stream, English · NVIDIA | API | Live stream: / nemotron-en-0.6b / (English) |
| 18 | Rows | $0.0005 / min | API | Live stream: / nemotron-en-0.6b / (English) / $0.0005 / $0.03 |
| 19 | Rows | TRELLIS | LEADS | 3D generation on TRELLIS |
| 20 | Rows | 3D generation | LEADS | 3D generation on TRELLIS |
| 21 | Rows | RHOBEAR | CATALOG | 3D generation / asset-generate / RHOBEAR compute |
| 22 | Rows | Per model | MCP | 3D models / per model |
| 23 | Rows | GLM 5.3 Flash | API | GLM 5.3 Flash / glm-5.3-flash / $0.18 / $0.60 |
| 24 | Rows | glm-5.3-flash · Z.ai | API<br>CATALOG | GLM 5.3 Flash / glm-5.3-flash / $0.18 / $0.60<br>GLM 5.3 Flash / glm-5.3-flash / Z.ai / deepinfra |
| 25 | Rows | DeepInfra | CATALOG | GLM 5.3 Flash / glm-5.3-flash / Z.ai / deepinfra |
| 26 | Rows | $0.18 in · $0.60 out / M tokens | API | GLM 5.3 Flash / glm-5.3-flash / $0.18 / $0.60 |
| 27 | Rows | Gemma 3 4B | API | Gemma 3 4B / google/gemma-3-4b-it / $0.06 / $0.12 |
| 28 | Rows | google/gemma-3-4b-it · Google | API<br>CATALOG | Gemma 3 4B / google/gemma-3-4b-it / $0.06 / $0.12<br>Gemma 3 4B / google/gemma-3-4b-it / Google (via DeepInfra) / deepinfra |
| 29 | Rows | DeepInfra | CATALOG | Gemma 3 4B / google/gemma-3-4b-it / Google (via DeepInfra) / deepinfra |
| 30 | Rows | $0.06 in · $0.12 out / M tokens | API | Gemma 3 4B / google/gemma-3-4b-it / $0.06 / $0.12 |
| 31 | Rows | Mistral Small 3.2 24B | API | Mistral Small 3.2 24B / mistralai/Mistral-Small-3.2-24B-Instruct-2506 / $0.09 / $0.24 |
| 32 | Rows | mistralai/Mistral-Small-3.2-24B-Instruct-2506 · Mistral AI | API<br>CATALOG | Mistral Small 3.2 24B / mistralai/Mistral-Small-3.2-24B-Instruct-2506 / $0.09 / $0.24<br>Mistral Small 3.2 24B / mistralai/Mistral-Small-3.2-24B-Instruct-2506 / Mistral AI (via DeepInfra) / deepinfra |
| 33 | Rows | DeepInfra | CATALOG | Mistral Small 3.2 24B / mistralai/Mistral-Small-3.2-24B-Instruct-2506 / Mistral AI (via DeepInfra) / deepinfra |
| 34 | Rows | $0.09 in · $0.24 out / M tokens | API | Mistral Small 3.2 24B / mistralai/Mistral-Small-3.2-24B-Instruct-2506 / $0.09 / $0.24 |
| 35 | Rows | DeepSeek V4 Flash 0731 | API | DeepSeek V4 Flash 0731 / deepseek-ai/DeepSeek-V4-Flash-0731 / $0.072 / $0.216 |
| 36 | Rows | deepseek-ai/DeepSeek-V4-Flash-0731 · DeepSeek | API<br>CATALOG | DeepSeek V4 Flash 0731 / deepseek-ai/DeepSeek-V4-Flash-0731 / $0.072 / $0.216<br>DeepSeek V4 Flash 0731 / deepseek-ai/DeepSeek-V4-Flash-0731 / DeepSeek (via DeepInfra) / deepinfra |
| 37 | Rows | DeepInfra | CATALOG | DeepSeek V4 Flash 0731 / deepseek-ai/DeepSeek-V4-Flash-0731 / DeepSeek (via DeepInfra) / deepinfra |
| 38 | Rows | $0.072 in · $0.216 out / M tokens | API | DeepSeek V4 Flash 0731 / deepseek-ai/DeepSeek-V4-Flash-0731 / $0.072 / $0.216 |
| 39 | Rows | DeepSeek V4.1 Flash | API | DeepSeek V4.1 Flash / deepseek-ai/DeepSeek-V4.1-Flash / $0.24 / $0.72 |
| 40 | Rows | deepseek-ai/DeepSeek-V4.1-Flash · DeepSeek | API<br>CATALOG | DeepSeek V4.1 Flash / deepseek-ai/DeepSeek-V4.1-Flash / $0.24 / $0.72<br>DeepSeek V4.1 Flash / deepseek-ai/DeepSeek-V4.1-Flash / DeepSeek (via DeepInfra) / deepinfra |
| 41 | Rows | DeepInfra | CATALOG | DeepSeek V4.1 Flash / deepseek-ai/DeepSeek-V4.1-Flash / DeepSeek (via DeepInfra) / deepinfra |
| 42 | Rows | $0.24 in · $0.72 out / M tokens | API | DeepSeek V4.1 Flash / deepseek-ai/DeepSeek-V4.1-Flash / $0.24 / $0.72 |
| 43 | Rows | Qwen3 VL 30B | API | Qwen3 VL 30B / Qwen/Qwen3-VL-30B-A3B-Instruct / $0.18 / $0.72 |
| 44 | Rows | Qwen/Qwen3-VL-30B-A3B-Instruct · Alibaba Qwen | API<br>CATALOG | Qwen3 VL 30B / Qwen/Qwen3-VL-30B-A3B-Instruct / $0.18 / $0.72<br>Qwen3 VL 30B / Qwen/Qwen3-VL-30B-A3B-Instruct / Alibaba Qwen (via DeepInfra) / deepinfra |
| 45 | Rows | DeepInfra | CATALOG | Qwen3 VL 30B / Qwen/Qwen3-VL-30B-A3B-Instruct / Alibaba Qwen (via DeepInfra) / deepinfra |
| 46 | Rows | $0.18 in · $0.72 out / M tokens | API | Qwen3 VL 30B / Qwen/Qwen3-VL-30B-A3B-Instruct / $0.18 / $0.72 |
| 47 | Rows | Nemotron 3.5 Lightning | API | Nemotron 3.5 Lightning / nvidia/NVIDIA-Nemotron-3.5-Lightning / $0.072 / $0.192 |
| 48 | Rows | nvidia/NVIDIA-Nemotron-3.5-Lightning · NVIDIA | API<br>CATALOG | Nemotron 3.5 Lightning / nvidia/NVIDIA-Nemotron-3.5-Lightning / $0.072 / $0.192<br>Nemotron 3.5 Lightning / nvidia/NVIDIA-Nemotron-3.5-Lightning / NVIDIA (via DeepInfra) / deepinfra |
| 49 | Rows | DeepInfra | CATALOG | Nemotron 3.5 Lightning / nvidia/NVIDIA-Nemotron-3.5-Lightning / NVIDIA (via DeepInfra) / deepinfra |
| 50 | Rows | $0.072 in · $0.192 out / M tokens | API | Nemotron 3.5 Lightning / nvidia/NVIDIA-Nemotron-3.5-Lightning / $0.072 / $0.192 |
| 51 | Rows | Gemma 4 31B turbo | API | Gemma 4 31B turbo / google/gemma-4-31B-it-turbo / $0.108 / $0.408 |
| 52 | Rows | google/gemma-4-31B-it-turbo · Google | API<br>CATALOG | Gemma 4 31B turbo / google/gemma-4-31B-it-turbo / $0.108 / $0.408<br>Gemma 4 31B turbo / google/gemma-4-31B-it-turbo / Google (via DeepInfra) / deepinfra |
| 53 | Rows | DeepInfra | CATALOG | Gemma 4 31B turbo / google/gemma-4-31B-it-turbo / Google (via DeepInfra) / deepinfra |
| 54 | Rows | $0.108 in · $0.408 out / M tokens | API | Gemma 4 31B turbo / google/gemma-4-31B-it-turbo / $0.108 / $0.408 |
| 55 | Rows | DeepSeek V4 Pro | API | DeepSeek V4 Pro / deepseek-ai/DeepSeek-V4-Pro / $1.56 / $3.12 |
| 56 | Rows | deepseek-ai/DeepSeek-V4-Pro · DeepSeek | API<br>CATALOG | DeepSeek V4 Pro / deepseek-ai/DeepSeek-V4-Pro / $1.56 / $3.12<br>DeepSeek V4 Pro / deepseek-ai/DeepSeek-V4-Pro / DeepSeek (via DeepInfra) / deepinfra |
| 57 | Rows | DeepInfra | CATALOG | DeepSeek V4 Pro / deepseek-ai/DeepSeek-V4-Pro / DeepSeek (via DeepInfra) / deepinfra |
| 58 | Rows | $1.56 in · $3.12 out / M tokens | API | DeepSeek V4 Pro / deepseek-ai/DeepSeek-V4-Pro / $1.56 / $3.12 |
| 59 | Rows | GLM 5.3 | API | GLM 5.3 / zai-org/GLM-5.3 / $1.08 / $4.80 |
| 60 | Rows | zai-org/GLM-5.3 · Z.ai | API<br>CATALOG | GLM 5.3 / zai-org/GLM-5.3 / $1.08 / $4.80<br>GLM 5.3 / zai-org/GLM-5.3 / Z.ai (via DeepInfra) / deepinfra |
| 61 | Rows | DeepInfra | CATALOG | GLM 5.3 / zai-org/GLM-5.3 / Z.ai (via DeepInfra) / deepinfra |
| 62 | Rows | $1.08 in · $4.80 out / M tokens | API | GLM 5.3 / zai-org/GLM-5.3 / $1.08 / $4.80 |
| 63 | Rows | Kimi K3.1 Pro | API | Kimi K3.1 Pro / moonshotai/Kimi-K3.1-Pro / $2.40 / $12.00 |
| 64 | Rows | moonshotai/Kimi-K3.1-Pro · Moonshot AI | API<br>CATALOG | Kimi K3.1 Pro / moonshotai/Kimi-K3.1-Pro / $2.40 / $12.00<br>Kimi K3.1 Pro / moonshotai/Kimi-K3.1-Pro / Moonshot AI (via DeepInfra) / deepinfra |
| 65 | Rows | DeepInfra | CATALOG | Kimi K3.1 Pro / moonshotai/Kimi-K3.1-Pro / Moonshot AI (via DeepInfra) / deepinfra |
| 66 | Rows | $2.40 in · $12.00 out / M tokens | API | Kimi K3.1 Pro / moonshotai/Kimi-K3.1-Pro / $2.40 / $12.00 |
| 67 | Rows | Text prices are per million tokens, in and out. Pay as you go. | API<br>LEADS | Models and prices  Per million tokens<br>buying API tokens = the visitor accepts our marketplace price at the point of sale and we charge the card. No monthly, no credits. |
| 68 | Built on | Qwen3-TTS | VOICE | Qwen3-TTS 1.7B on our GPU |
| 69 | Built on | Our Premium voices. | VOICE | Premium: Qwen3-TTS 1.7B on our GPU |
| 70 | Built on | Our Standard voices, with voices from kyutai/tts-voices under CC BY 4.0. | VOICE | Standard: our own CPU voices (Pocket TTS / Paradee) ... kyutai/tts-voices ... CC BY 4.0 |
| 71 | Built on | Our live English speech recognition. | API | Live stream: / nemotron-en-0.6b / (English) |
| 72 | Built on | Our 3D generation. | LEADS | 3D generation on TRELLIS |
| 73 | Built on | The default harness on our servers. | SELL | Default harness: Pi |
| 74 | Built on | We build on open source. | LEADS | credit every open-source project we build on |
| 75 | Built on | These projects make what we host possible. Thank you to the people behind them. | LEADS | credit every open-source project we build on |
| 76 | Built on | An API key. You pay our price per token. | LEADS | buying API tokens = the visitor accepts our marketplace price at the point of sale and we charge the card. No monthly, no credits. |
| 77 | Get it (the one buy flow) | With Apple, Google or a link we email you. | MCP<br>BUY | Sign in with Apple / Email me a sign-in link / Continue with Google<br>Sign in the way you sign in to RHOBEAR (an email link, Google or Apple) |
| 78 | Get it (the one buy flow) | Stripe takes the payment. Cancel a monthly plan any time. | BUY<br>MCP | Payments are handled by Stripe. Cancel any time<br>Cancel any time |
| 79 | Get it (the one buy flow) | Three steps, one account. | API | The same RHOBEAR account you use everywhere else. |
| 80 | Get it (the one buy flow) | The same RHOBEAR account works for everything you buy from us. | API | The same RHOBEAR account you use everywhere else. |
| 81 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Catalog page: TODOs for L0 (kept in this sheet only; never on a page)

- **Rows:** HOSTS, known: the eleven text rows are hosted by DeepInfra (cloud/models.json in rhobear-builds at d90fae7f: every row routes to deepinfra first; SELLABLE row 4: "DeepInfra route only"); their prices are the live /buy/api prices. Qwen3-TTS runs on our GPU (DIRECTION). Speech: both engines and their prices are on /buy/api. Pocket TTS (Standard voices) runs on our CPU node.
- **Rows:** HOSTS, open (for L0): (1) Image: models.json names FLUX.2 Klein "on RHOBEAR compute" as the generator; Neo ruled Qwen-Image with the two LoRAs is the generator. The row says Qwen-Image. Imagine is not on sale (SELLABLE row 9), so no price. (2) 3D runs on rented compute (Modal): is "RHOBEAR" the right host name? (3) No row is hosted by Novita today. (4) Frontier models: not on /buy/api, so no row; they join with a price when the buy page sells them.
- **Rows:** ADDENDUM 7, what is not listed and why: free third-party models (models.json's vision-free on Z.ai, luna on OpenRouter, the MiMo partner voices on DeepInfra's free route) are not sold on any buy page, so they have no price to show and no way to buy; they join when /buy/api lists them. No listed model is left out for undercutting one we self-host. Voice prices are on HOLD, so the voice rows show no price; the Standard voices also need their CC BY credit lines where they are sold (DIRECTION).
- **Built on:** Built on: each project links to its own public home. Check the six links resolve before live: the CI link check covers only links inside the site, not these. Paradee (named beside Pocket TTS in DIRECTION) has no public home I can cite, so it is not listed.

### Catalog page: labels (state nothing: product names, buttons, section labels)

“3D”, “API”, “All”, “Built on”, “Catalog”, “Child safety”, “Community”, “Connect”, “Contact us”, “Follow”, “Forge”, “Get an API key”, “Get it”, “GitHub”, “Hear it”, “Herald”, “Hosted by”, “How to connect”, “Instagram”, “Kind”, “Law enforcement”, “MCP connectors”, “MCP packs”, “Menu”, “Model”, “More”, “NVIDIA Nemotron”, “Pay”, “Pi”, “Pick”, “Pocket TTS”, “Price”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “Servers”, “Sign in”, “Speech”, “Speech to text”, “Support”, “TRELLIS”, “Terms”, “Testing grounds”, “Text”, “Tools”, “Usage policy”, “Voice”, “X”.

## MCP page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR MCP: one connector for your AI app | A_MCP | One connector for your AI app. |
| 2 | Page title and description | Add one address to ChatGPT, Claude, Gemini or any app that speaks MCP, and sign in once with your RHOBEAR account. | MCP<br>MCP | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in.<br>Sign in with your RHOBEAR account. |
| 3 | Hero | One connector for your AI app. | A_MCP | One connector for your AI app. |
| 4 | Hero | Add one address to ChatGPT, Claude, Gemini or any app that speaks MCP, and sign in once with your RHOBEAR account. | MCP<br>MCP<br>MCP | Use RHOBEAR in ChatGPT, Claude and Gemini with one sign-in.<br>Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE.<br>Sign in with your RHOBEAR account. |
| 5 | Live now | Make 3D models. Turn audio into text. | MCP<br>MCP | 3D models / Live<br>Speech to text / Live |
| 6 | Live now | A 3D model from words or a picture, then resize, reshape and cut it to your printer's bed. | MCP<br>TOOLS<br>TOOLS<br>TOOLS | 3D models / Live / Make a 3D model from a picture or a prompt.<br>forge.part_transform<br>forge.part_reshape<br>forge.fit_bed ... (cut to the bed, keyed/dowel) |
| 7 | Live now | Send an audio file and get the transcript, on our own speech recognition. | MCP | Speech to text / Live / Send an audio file and get the transcript, on our own speech recognition. |
| 8 | Connect | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address and keep sign-in on OAuth. | MCP | On chatgpt.com open Plugins, then +, then Add custom MCP server. Name it RHOBEAR, paste the server address, keep sign-in on OAuth. |
| 9 | Connect | On claude.ai open Settings, then Connectors, then Add custom connector. Name it RHOBEAR, paste the server address, then Connect and sign in. | MCP | On claude.ai: Settings, then Connectors, then Add custom connector. Name it RHOBEAR and paste the server address, then Connect and sign in. |
| 10 | Connect | On gemini.google.com open Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. | MCP | On gemini.google.com: Settings, then Developer mode, then Create new, and paste the server address. Sign in when Gemini opens the RHOBEAR page. |
| 11 | Connect | Run claude mcp add --transport http rhobear https://api.rhobear.ai/mcp, then /mcp to sign in. | MCP | Claude Code: claude mcp add --transport http rhobear https://api.rhobear.ai/mcp , then /mcp to sign in. |
| 12 | Connect | https://api.rhobear.ai/mcp | MCP | Server address https://api.rhobear.ai/mcp |
| 13 | Connect | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. | MCP | Any other MCP client: Streamable HTTP at the server address, OAuth 2.1 with dynamic registration and PKCE. |
| 14 | Connect | Paste the address. Sign in. | MCP | Connect / Paste the server address, then sign in with this account |
| 15 | Connect | Paste the server address into your AI app, then sign in with your RHOBEAR account. | MCP | Paste the server address, then sign in with this account ... Sign in with your RHOBEAR account. |
| 16 | MCP packs | $2.99 / month | MCP<br>PRICES | MCP Starter / $2.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 17 | MCP packs | 1,000 tool calls a month | MCP | MCP Starter / $2.99 / month / 1,000 tool calls a month |
| 18 | MCP packs | $7.99 / month | MCP<br>PRICES | MCP Plus / $7.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 19 | MCP packs | 5,000 tool calls a month | MCP | MCP Plus / $7.99 / month / 5,000 tool calls a month |
| 20 | MCP packs | $19.99 / month | MCP<br>PRICES | MCP Pro / $19.99 / month<br>MCP: $2.99 / $7.99 / $19.99 packs |
| 21 | MCP packs | 15,000 tool calls a month | MCP | MCP Pro / $19.99 / month / 15,000 tool calls a month |
| 22 | MCP packs | A monthly pack of calls. | MCP | Pick a monthly pack of calls |
| 23 | MCP packs | When a pack runs out, the next call asks you to move up. Cancel any time. | MCP | No surprise charges: when a pack runs out, the next call asks you to move up. / Cancel any time |
| 24 | MCP packs | 3D models are charged at our cost + 20%, never from the pack. | MCP<br>PRICES | Make, see and find / at our cost + 20%, never from the pack<br>Tools that pay upstream (search, scrape, image, 3D, vision) are charged in credits at cost x1.2 per call. |
| 25 | Testing grounds | Run a tool from your browser. | MCP<br>TOOLS | Sign in with your RHOBEAR account.<br>forge.make ... prompt ... image_url |
| 26 | Testing grounds | Sign in with your RHOBEAR account, and a 3D model with Forge runs right on the page. | MCP<br>MCP | Sign in with your RHOBEAR account.<br>3D models / Live / Make a 3D model from a picture or a prompt. |
| 27 | Testing grounds | An MCP pack, from $2.99 a month. 3D models are charged per model. | MCP<br>MCP | MCP Starter / $2.99 / month<br>3D models / Charged from your credit per model. |
| 28 | Get it (the one buy flow) | With Apple, Google or a link we email you. | MCP<br>BUY | Sign in with Apple / Email me a sign-in link / Continue with Google<br>Sign in the way you sign in to RHOBEAR (an email link, Google or Apple) |
| 29 | Get it (the one buy flow) | Stripe takes the payment. Cancel a monthly plan any time. | BUY<br>MCP | Payments are handled by Stripe. Cancel any time<br>Cancel any time |
| 30 | Get it (the one buy flow) | Three steps, one account. | API | The same RHOBEAR account you use everywhere else. |
| 31 | Get it (the one buy flow) | The same RHOBEAR account works for everything you buy from us. | API | The same RHOBEAR account you use everywhere else. |
| 32 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### MCP page: TODOs for L0 (kept in this sheet only; never on a page)

- **Live now:** The hub lists only what a pack account can use today: Forge and speech to text. Designs (no tool exists), Search and Imagine ("Not available yet"), Teams (not in a pack) and World Builder (the game is off) are left off with no teaser (CONTENT-mcp.md). Each joins the day a pack account can call it.
- **Live now:** BEFORE LIVE (COMPUTER_LIVE): the band links rhobear75/rhobear-computer, which is PRIVATE with only draft releases (Astra on #47). Turn it on when the repo is public and a non-draft release exists. #27 had it live on the site already; this PR takes it off until then. Also restore #27's "never counted against a plan or pack" once a source says it for the desktop program (the README says no account is needed on the same computer; the pack page is separate).
- **MCP packs:** How a pay-per-use tool is paid. /buy/mcp says "charged from your RHOBEAR credit"; DIRECTION says credits belong only to Subscription, so the pages say what a tool costs and leave the word out. The buy page and the pages need one answer (CHECKOUT-MAP.md gap 5).

### MCP page: labels (state nothing: product names, buttons, section labels)

“API”, “Catalog”, “ChatGPT”, “Child safety”, “Claude”, “Claude Code”, “Community”, “Connect”, “Contact us”, “Copied”, “Copy”, “Follow”, “Forge”, “Gemini”, “Get it”, “GitHub”, “Herald”, “How to connect”, “Instagram”, “Law enforcement”, “Live now”, “MCP Plus”, “MCP Pro”, “MCP Starter”, “MCP connectors”, “MCP packs”, “Menu”, “More”, “Open the testing grounds”, “Pay”, “Pick”, “Pick a pack”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “See Forge”, “See speech to text”, “Servers”, “Sign in”, “Speech to text”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Usage policy”, “Voice”, “X”.

## Tools page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR tools, for your AI app | A_TOOLS | Our tools, for your AI app. |
| 2 | Page title and description | They're MCPs. Add one address to Claude Code, Codex, ChatGPT, Claude or Gemini and sign in once. | A_TOOLS | They're MCPs. Add one address to Claude Code, Codex, ChatGPT, Claude or Gemini and sign in once. |
| 3 | Hero | Our tools, for your AI app. | A_TOOLS | Our tools, for your AI app. |
| 4 | Hero | They're MCPs. Add one address to Claude Code, Codex, ChatGPT, Claude or Gemini and sign in once. | A_TOOLS | They're MCPs. Add one address to Claude Code, Codex, ChatGPT, Claude or Gemini and sign in once. |
| 5 | Forge | A printable model from words or a picture. | A_TOOLS | A printable model from words or a picture, then resize, reshape, cut to your printer's bed and lay out on plates. |
| 6 | Forge | Then resize, reshape, cut to your printer's bed and lay out on plates. | A_TOOLS | A printable model from words or a picture, then resize, reshape, cut to your printer's bed and lay out on plates. |
| 7 | Speech to text | Send an audio file. Get the transcript. | MCP | Speech to text / Live / Send an audio file and get the transcript, on our own speech recognition. |
| 8 | Speech to text | Speech to text is live on the connector and on the API. | A_TOOLS<br>MCP | Speech to text** (live on the MCP and the API)<br>Speech to text / Live / Send an audio file and get the transcript, on our own speech recognition. |
| 9 | Speech to text | An MCP pack, from $2.99 a month. 3D models are charged per model. | MCP<br>MCP | MCP Starter / $2.99 / month<br>3D models / Charged from your credit per model. |
| 10 | Get it (the one buy flow) | With Apple, Google or a link we email you. | MCP<br>BUY | Sign in with Apple / Email me a sign-in link / Continue with Google<br>Sign in the way you sign in to RHOBEAR (an email link, Google or Apple) |
| 11 | Get it (the one buy flow) | Stripe takes the payment. Cancel a monthly plan any time. | BUY<br>MCP | Payments are handled by Stripe. Cancel any time<br>Cancel any time |
| 12 | Get it (the one buy flow) | Three steps, one account. | API | The same RHOBEAR account you use everywhere else. |
| 13 | Get it (the one buy flow) | The same RHOBEAR account works for everything you buy from us. | API | The same RHOBEAR account you use everywhere else. |
| 14 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Tools page: TODOs for L0 (kept in this sheet only; never on a page)

- **Speech to text:** Neo kept /tools as the page listing every MCP (11-27). Today that list has two entries. Imagine, Search, Designs and World Builder are off; Spaces and Teams exist in code but are not in a pack; RHOBEAR Computer (free) and GoRho join on the day each is public (marketing#27 and #24 carry them). The example prompts that named real characters (Pikachu, Johnny 5) and the "Open the Forge app" links are gone (CONTENT-tools.md).

### Tools page: labels (state nothing: product names, buttons, section labels)

“API”, “Catalog”, “Child safety”, “Community”, “Connect”, “Contact us”, “Follow”, “Forge”, “Get it”, “GitHub”, “Herald”, “How to connect”, “Instagram”, “Law enforcement”, “MCP connectors”, “MCP packs”, “Menu”, “More”, “Pay”, “Pick”, “Pick a pack”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “See Forge”, “See speech to text”, “Servers”, “Sign in”, “Speech to text”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Try them in the testing grounds”, “Usage policy”, “Voice”, “X”, “forge.fit_bed”, “forge.make”, “forge.part_reshape”, “forge.part_transform”, “forge.plates”.

## Support page: claims

| # | Where | On the page | Source | The source's words |
|---|---|---|---|---|
| 1 | Page title and description | RHOBEAR support | A_COMMUNITY | Questions? Write to support@rhobear.ai. |
| 2 | Page title and description | Questions? Write to support@rhobear.ai. Ask the community at community.rhobear.ai. | A_COMMUNITY<br>A_COMMUNITY | Questions? Write to support@rhobear.ai.<br>Ask the community: community.rhobear.ai |
| 3 | Hero | Questions? We read every one. | A_COMMUNITY | Questions? Write to support@rhobear.ai. |
| 4 | Hero | Write to support@rhobear.ai. | A_COMMUNITY | Questions? Write to support@rhobear.ai. |
| 5 | Community | Ask the community. | A_COMMUNITY | Ask the community: community.rhobear.ai |
| 6 | Community | community.rhobear.ai | A_COMMUNITY | Ask the community: community.rhobear.ai |
| 7 | Guides | Connect your AI app. | A_COMMUNITY | Link the connection guides that already exist on the live buy pages (the MCP connect steps on /buy/mcp, and the API first call on /buy/api) |
| 8 | footer | RHOBEAR is made by Sun Sponge LLC. | TERMS | Sun Sponge LLC (operator of RHOBEAR.AI and RHOBEAR Blueprints) |

### Support page: TODOs for L0 (kept in this sheet only; never on a page)

- **Guides:** Support is one honest line until a ticket queue exists (CONTENT-community-support.md): no "Open a ticket", no support chat (the live bot answers from the old desktop product's facts), no blog. The page links community.rhobear.ai, whose tagline still talks about the game and whose two topics are staff posts: L0 retunes and seeds the forum before this page goes live.

### Support page: labels (state nothing: product names, buttons, section labels)

“API”, “Catalog”, “Child safety”, “Community”, “Connect”, “Connect to the MCP”, “Contact us”, “Follow”, “Forge”, “GitHub”, “Guides”, “Herald”, “How to connect”, “Instagram”, “Law enforcement”, “MCP connectors”, “MCP packs”, “Make your first API call”, “Menu”, “More”, “Privacy”, “Products”, “RHOBEAR”, “RHOBEAR home”, “Report a concern”, “Reviews”, “Safety and legal”, “Servers”, “Speech to text”, “Support”, “Terms”, “Testing grounds”, “Tools”, “Usage policy”, “Voice”, “X”.

## Changed in round 3 (Neo's notes on round 2; brief addenda 3 and 4; DIRECTION as of 2026-12-10 19:00Z)

- **Names.** "MCP packs" stays. The product is **API**, never "API credit". "Managed server" is **Servers** in the top
  bar, the band, the tile and the footer. **Subscription** is the name for the monthly plans.
- **No note to L0 on a page.** A TODO lives in this sheet only: the build cannot put one on a page, and it fails if
  a page holds the word TODO or a retired name.
- **Servers are $12.99.** "From $12.99 a month for the whole 1 GB server." $23.99 is the Builds "Shell" plan and is
  never shown as the server price (the build fails on it). The button is "Notify me" until the checkout sells the
  server.
- **API is pay as you go.** "You pay our price per token, accepted at checkout and charged to your card." No month
  and no credit in the API band or its tile. The word "credit" is off the home, Forge and Voice pages altogether
  (the build fails on it); it appears only on the plans draft, where credits belong.
- **Voice, Speech to text and Calls** are three products with a band each. Voice and Calls carry no price.
- **Product pages show what the product does.**
  - **Forge** tells the story (a picture, a model, a cup cozy), then lists nine tool cards. Every card is a tool the
    inventory (`docs/FORGE-TOOL-INVENTORY.md`) marks built AND with an MCP tool, with its tool ids. Helmet, shelf, a
    candle-jar preset and hanging hooks are not built, so they are not on the page. Then: the same tools free in
    the app, the price line, how to connect.
  - **Voice** has its own page: the try-it box, the speakers, voice cloning, delivery, and "Try a live call with
    Rho". The try-it box, the sign-in sheet, the tries meter and the sample players are mocks (`mock.js`).
- **Free tries.** The Voice mock shows the sign-in and "10 of 10 free tries left this month". It goes on the site
  only once it is built.
- **Coming soon.** One quiet band near the end of the home page, no date, no button: the open-source harness and
  its tooling (the Builds app and Rho).
- **Plans draft** (`plans.html`): a mockup only. Nothing links to it, and the browser check proves that.
- **Models line.** "Open models and frontier models, one API key." No frontier provider or model brand is named as
  a product. The Connect band still names ChatGPT, Claude and Gemini: those are the apps you paste our address
  into, not our models.
- **Order.** Unchanged: MCP connectors first; the remembered product leads silently. "Each product stands alone"
  and Reviews stay.

## Added in round 4 (brief addendum 5: the community and support page)

- **Three new mock pages:** the community home (`community.html`: a feed of posts with a product on each, product
  chips, "Ask a question", "Follow a product"), a post with comments (`post.html`), and the blog (`blog.html`).
- **A ticket being opened from a question:** "Open a ticket" under a comment opens a sheet that quotes the
  question and says only that it goes into the queue our team and agents work through.
- **The support chat on every page:** a Help pill, bottom right, opens one floating glass panel. The Forge page
  shows a sample talk in it.
- **Community is in the top bar and the footer.** It is a place, not a product: visiting it does not change the
  remembered product (checked in the browser).
- **Nothing is built.** `mock.js` draws the likes, follows, chips, the ticket sheet and the chat; nothing is sent
  or stored.
- **No invented post.** Every post title and line is a sentence that already has a source above. The names (Ana,
  Jordan), the two questions and the counts are sample filler, listed per page as "sample content"; the builder
  keeps them apart from claims (`S(...)`), and they state no product fact.
- **What we already have for the backend** is in `design-study/light-mockups/COMMUNITY-NOTES.md`: the forum
  (Discourse at community.rhobear.ai), a docs-trained support chat (rhobear-herald), the account service and a
  forum sign-in bridge. No ticket queue exists in our repos; Discourse can be one. Its last section is the
  questions for L0.

## Changed after round 6 (L0's answers, E-1210-234251-9295)

- **GoRho rests on DIRECTION now** ("GoRho, what it is", Neo 12-10): an open-source game design editor, at home or in
  our web editor, GitHub storing the project, edit by hand alongside the agent. One clause still rests on Neo's note
  only: the chat editing and saving to a cloud workspace (TODO).
- **Notify me on Herald and GoRho.** Herald has no checkout yet, so its page button is "Notify me": "Sign in and we
  let you know when Herald numbers are on sale." GoRho's band button is "Notify me" until the build is public, then a
  free Download: "GoRho will be a free download. Sign in and we let you know when it is ready."
- **The Forge app band** cites DIRECTION's "Forge works the same way".
- **The Voice and Calls icons are merged** (rhobear-design#4); GoRho's mark is rhobear-design#6.

## Changed in round 6 (Neo's note on round 5, 12-10 ~3:45 PM PT; Astra's review of #25 at 176fe6a)

- **Our own words, not Neo's.** No headline or title is his sentence any more. Twenty-five headlines, titles and
  leads that repeated DIRECTION or the brief were rewritten from what they mean: "Put your agent on the phone.",
  "A phone line your agent answers.", "Turn a picture into a 3D model.", "One key for open and frontier models.",
  "Buy only what you use.", "Tools you can run yourself.", "Watch your agent work, and work with it.", "What a
  monthly plan gets you.", "See who hosts each model.", "Try our tools here, free." The sources still prove each
  line; they are no longer the copy. The build now fails on a headline or title that repeats four of Neo's words in
  a row (DIRECTION, the brief or his notes); our live buy pages are our own copy and may be reused.
- **GoRho says what it is.** "Design a game alongside your agent." GoRho is an open-source game design editor: the
  agent builds in Godot and Blender while you watch and make your own edits; play it on your own computer, or build
  in our web editor, where the chat edits and saves to a cloud workspace and your GitHub keeps the project. These
  words come from Neo's note, so they are TODO until DIRECTION carries them.
- **GoRho has its own mark** in the frosted family: a floating game level with an editor's move handle, drawn by
  ChatGPT for this round (rhobear-design PR to follow, like calls and speaker).
- **Forge works alongside you.** The Forge page's app band now says what Neo said Forge and GoRho share: watch each
  step, make edits by hand, take the controls when you want.
- **The checks got stricter** (Astra on #25): every word on a page, its head and its read-aloud text must come
  through a claim or a label for that page; a label may not state a price, a number or a sentence; each quoted
  piece is checked whole, a price must sit in its model's row, and a DIRECTION key reads only its own section.
  That found one brief quote that was not in the brief; it now cites DIRECTION. The Herald and GoRho "we email
  you" lines had no source and are gone with their Notify me buttons.

## Changed in round 5 (Neo's notes on round 3; brief addendum 6; DIRECTION as of 2026-12-10 22:34Z)

- **GoRho, never "World Builder".** GoRho has a band on the home page ("Control Godot from anywhere."), a place in
  the top bar and the footer, and is a product the site can remember. The build fails if "World Builder" is on any
  page. Its button is "Notify me" until gorho.rhobear.ai is open. It has no picture yet.
- **Herald has its own page** (`herald.html`): "Give your agent a phone number." Buy a number from us, monthly; no
  business needed, a sole proprietor signs up and gets it right away; the agent runs on your own API key or a model
  from our catalog. No rate is shown, because none is in DIRECTION or on a live page, and the button is "Notify
  me", because Herald has no checkout. Nothing about text messages: the texting campaign is still in carrier review.
- **Free and hosted, in Neo's words.** One band: "We built the tooling so you don't have to. All open source, yours
  to upgrade and change as you please." Free is the Builds harness, RHOBEAR Computer and the tools; hosted is what
  you cannot easily self-host, like 3D generation on TRELLIS. The Forge page names TRELLIS too. The build fails on
  "comes with the plan".
- **Top-ups and Builds plans are nowhere near servers.** The server band shows one price, $12.99 (checked in the
  browser). The build fails on "Shell plan", "Shell Plus" and $23.99 anywhere, and on "top-up" anywhere but the
  plans draft, where one line says a top-up adds AI usage to a subscription and is never sold with a server.
- **The catalog** (`catalog.html`) shows who hosts each model: the eleven text rows of the live `/buy/api` page,
  each hosted by DeepInfra (from `cloud/models.json`, extracted to `light-mockups/sources/catalog-rows.md`), and
  four rows hosted by RHOBEAR: Qwen3-TTS (voice), speech to text, Qwen-Image (image) and TRELLIS (3D). Chips
  filter by kind. Only the text rows carry a price. On a phone each model is a block, so the host is on screen
  without scrolling sideways (checked).
- **Pi is linked.** The word Pi in the servers band goes to https://pi.dev.
- **Who we are.** One band with what has a source: our voices run on our own GPU, 3D generation runs on our
  compute, and every change is reviewed and tested before it ships. It links the catalog.
- **LoRAs on the testing grounds** (`testing.html`): the Imagine anime style, with a real plain picture beside a
  real one in our style (Qwen-Image with the Lightning-8 and Cute Cartoon Redmond LoRAs), and the voice fine-tune
  with a sample player. Both try-it boxes are mocks behind the free sign-in.
- **Marks.** The Forge page shows the Forge mark once, above its name, and nowhere else on the page; the Herald
  page does the same with the Herald mark. The top bar keeps the RHOBEAR wordmark alone.
- **Voice and Calls have their own pictures.** A loudspeaker for Voice and a handset for Calls, drawn by ChatGPT
  in the frosted family (rhobear-design#4). The microphone stays with Speech to text.

## Taken out since the first mockups (no source in DIRECTION or on a buy page)

From the home page:
- "The connector comes with a RHOBEAR plan" and the whole plans grid sold as one bundle (Free $0, the included AI
  usage of $14.40 and $39.60, "Adds $9.99 of AI usage to any paid plan"). DIRECTION: nothing "comes with a plan".
- "Needs an active RHOBEAR plan or an MCP pack."
- "Every tool shows its price before it runs" and "a call that never ran costs nothing."
- "it acts as you, on your account, and you can remove it any time."
- The Builds band (Builds is tabled in DIRECTION; it is now named in the coming-soon band only), the Designs band,
  the Teams band, the Search band (the buy page says search is not available yet), and the Herald and Regent
  tiles. Their pages keep their footer links.
- "Monthly. US only, 18+" and the support and server-access line.
- Round 3: every "credit" line ("Credit from $10", "charged from your credit"), "From $23.99 a month", "Voice (text
  to speech) is coming soon", "then leave it alone" in the server band, and "OpenAI-compatible" in the API band.

From the Forge page: the printer-tools band of round 2 (the read-only printer tools are off by default and not on
L0's list), and every line in the Forge TODO list above.

Not on any page because DIRECTION holds them: voice prices, the Claude, Gemini and Qwen 3.8 Flash rows, Servury US.
Not on any page because the buy page says "not available yet": Imagine, Sight, Search. Not on any page because it
is not launched: the phone remote.

## Questions for L0 (each one blocks a sentence)

1. **The buy pages now disagree with the site in four places** (they are in rhobear-builds, not this repo):
   `/buy/api` sells "$10 of credit" where the site says pay as you go; the server checkout sells no $12.99 server;
   `/buy/mcp` says tools are "charged from your RHOBEAR credit" and "A Builds plan ... already includes the MCP";
   `/buy` says "models from your bank". The site cannot convert ahead of them without sending a visitor to a page
   that says something else.
2. **Voice and Calls: live or not.** The pages describe them, as ruled. `/buy/mcp` still says "Voice (text to
   speech): Coming soon" and has no line about Calls. The pages say neither "live" nor "coming soon". Which is true
   on the day the site converts?
3. **Frontier models.** "Open models and frontier models, one API key" (DIRECTION). `/buy/api` lists 11 open
   models and no frontier model today.
4. **Servers: "manage" or "leave alone".** DIRECTION "Names" (12-10) says the servers page says we set it up and
   manage it. DIRECTION "What we sell" (12-08) says we "then leave alone" and "do not run their box for them". The
   band follows the newer line.
5. **DIRECTION's Forge line** still names a helmet, a shelf and hanging features. The inventory says they are not
   built, so the page leaves them off; DIRECTION needs the same correction.
6. **Which other Forge tools join the page.** The inventory lists more MCP tools than L0's list names (see the
   Forge TODOs). And what a Forge tool call costs besides a make.
7. **"OpenAI-compatible".** `/buy/api` says it. The home band leaves the word out, because DIRECTION says to name
   no frontier provider on our pages. Say if a compatibility line is fine.
8. **Where "Sign up" goes.** Calls links to `/buy/mcp`, the page where a RHOBEAR account is made today.
9. **Subscription.** The pairing on the plans draft, the plan names, how many credits and what they buy.
10. **Speech to text price.** The page says "by the minute of audio" with no number, because no number is in
    DIRECTION or on a buy page.
11. **Reviews, Builds and Regent pages.** Reviews has a sourced band and needs a product page with a real review on
    it. Builds and Regent have no source for any sentence; their pages stay linked from the footer until L0 says
    keep, rewrite or retire. (Herald has its page since round 5.)
12. **Privacy page.** It must say what a sign-up keeps and how we use it before the try-it box collects anything
    (DIRECTION), and it does not mention the remembered product's browser storage.
13. **Herald: rates, checkout, and what it does today.** DIRECTION says "monthly, rates shown"; no rate is approved
    (the old Frontman prices are not), and there is no checkout. The page claims only what DIRECTION says. Texts
    wait on the carrier review.
14. **Catalog hosts.** (a) Image: `models.json` still names FLUX.2 Klein as the generator; the page follows Neo's
    ruling (Qwen-Image). (b) Our image and 3D compute is rented: is "RHOBEAR" the right host name for it? (c) No
    model is hosted by Novita today. (d) No frontier row, because `/buy/api` has none. (e) Standard voices are left
    out until their licence line is settled. (f) No voice, speech, image or 3D price.
15. **Who we are.** "How we build the site, and what we do best" needs Neo's own words; the band holds only what has
    a source.
16. **Free and open source.** Which pieces can be downloaded today, and where. The band has no link, and the Builds
    app and Rho are also in the coming-soon band.
18. **The voice fine-tune.** "It matched full training" has only the brief as its source; the measurement and a
    real recording are needed before that band ships.
19. **Marks (addendum 6, item 9).** I read it as: the Forge mark goes on the Forge page, once. The Builds desktop
    mockup is Worker (builds-app-v2)'s file in rhobear-design, where the claw already sits top left; the site has
    no Builds page in the new look (Builds is tabled and named only in the coming-soon band).

Settled since round 6 (L0, E-1210-234251-9295): GoRho's lines are in DIRECTION (17); there is no product called API
credit, and the try-it box's "Add API credit" button is being changed (20); Herald gets a Notify me, and GoRho gets
Notify me until its build is public, then a free Download (21).

Settled since round 2: the server price ($12.99, with notify-me until checkout sells it), and Subscription staying
off the public pages (L0, E-1210-183900-de3a).

## Pictures

- The icons are the house frosted family (a read-only copy of `rhobear-design/icons`, which has no tag yet). The
  family had one audio icon, the microphone; Speech to text keeps it. Round 5 adds a handset for Calls and a
  loudspeaker for Voice, drawn by ChatGPT in the family on L0's order (E-1210-183900-de3a) and sent to
  `rhobear-design/icons` as rhobear-design#4.
- The two testing-grounds pictures are real: the "plain" and "lightning8 + cutecartoon" tiles of the 2026-10-22
  taste test Neo picked the style from, 300 px each. Full-size pairs made with today's Imagine replace them.
- GoRho's mark is new in round 6: a floating game level with an editor's move handle, drawn by ChatGPT in the family
  (1254 px original, transparent, fitted to the family's 512 frame). The Herald page shows the house Herald icon as
  its mark.
- The Forge hero is a real Forge delivery: the production dragon make of 2026-12-10, cut out of its black-ground
  preview. Every other Forge picture (the cup cozy, each tool's result) still has to be made with Forge.
- The waveforms on the Voice page are drawn bars, not recordings.

## The remembered product

`remember.js` reuses `readInterest` and `rememberInterest` from `~/work/ms-environmental/public/app.js` as they are
at 3ab6181 (the silent version), with its service list swapped for our ten products (MCP connectors, Voice,
Speech to text, Calls, Herald, Forge, GoRho, API, Servers, Reviews). It is silent, as DIRECTION "WHAT LEADS" rules: no consent
banner, no "we remembered" line, no reset text. Neither page has a word about it, so it adds no claim to this
sheet. It keeps only the product id and a date, in this browser's localStorage, for 90 days, and makes no request.
A product page sets the interest (`<body data-product="forge">`), and so does a click on a product link. On the
home page the remembered product's band moves to the top and takes the hero's headline size and button. With no
JavaScript, or on a first visit, the page stays in its written order: MCP connectors, then Voice, Speech to text
and Calls, Herald, then the other products.

