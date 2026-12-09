# DCS Remodel — Complete Site Build — Build Notes

**Built:** 2026-12-07 (Juan's order; remodel brief `dcs-website-remodel-brief-2026-12-07.md`; **no-phases ruling ~08:58 AKST — "I want everything done today. I don't want a Phase 2."** The phase schedule delivered 08:34 is WITHDRAWN and was not followed.)
**Builder:** Zeus (Seat 9). **Design authority:** Aphrodite — OPEN VOLUME (`design-direction-10x.md`, 2026-11-15).
**Checklist authority:** carryover inventory `~/workspace/zeus/dcs-remodel/carryover-inventory-2026-12-07.md` (132 items: 25 carry over, 57 needs work, 15 cannot carry over, 35 new, 6 raise-to-Juan).
**Location:** `~/workspace/zeus/dcs-remodel/phase1/` — the complete site, built in place on the Phase 1 scroll build.
**Status:** Complete preview build. NOT deployed, NOT pushed to any repo, NOT a live site. Demeter QA gate and Aphrodite design review still owed. Juan's watch (standing rule) still owed.

## File list (285,966 B total on disk, incl. these notes)

| File | Bytes | What it is |
|---|---|---|
| `index.html` | 59,499 | Complete home page: hero → proof strip → free teardown → commercial slot → samples → mockup gallery → built-sites network → services → video tiers → priced menu → care → add-ons → process → FAQ → how-this-site-works + reviews → conversion form |
| `styles.css` | 20,482 | OPEN VOLUME tokens; transform-only motion; zero opacity properties |
| `app.js` | 65,065 | Scroll journey, mouse-reactive depth, EN/ES toggle (293 keys, zero missing), quote-form submit to `/api/quote` |
| `towns/sitka.html` | 8,905 | Town page — Sitka |
| `towns/ketchikan.html` | 8,961 | Town page — Ketchikan |
| `towns/homer.html` | 8,810 | Town page — Homer |
| `towns/kodiak.html` | 8,846 | Town page — Kodiak |
| `towns/bethel.html` | 8,882 | Town page — Bethel |
| `links.html` | 9,711 | Links hub: 3 entry offers + 4 Fiverr gigs + flagged disclosure |
| `privacy.html` | 6,972 | Privacy, carried over (Oct 20, 2026), founding mentions stripped, hold note on stale facts |
| `terms.html` | 5,134 | Terms, carried over (Oct 20, 2026), founding mentions stripped |
| `i18n.js` | 37,156 | Shared EN/ES toggle for satellite pages (178 keys, zero missing, zero unused) |
| `satellite.css` | 5,109 | Shared satellite-page styles, OPEN VOLUME, transform-only, zero opacity |
| `sitemap.xml` | 1,047 | Launch-domain sitemap: home + 5 towns + links + privacy + terms |
| `robots.txt` | 82 | Allow all; points at the launch-domain sitemap |
| `llms.txt` | 2,489 | Machine-readable business + §15 price summary |
| `seo-drift-baseline.json` | 4,934 | SEO Drift baseline snapshot (title/meta/canonical/schema/robots per page) |
| `worker/quote-form.js` | 4,109 | Cloudflare Worker stub: POST /api/quote, server-side validation, Turnstile via env only |
| `worker/wrangler.toml` | 187 | Worker config (name dcs-quote-form, compatibility_date 2026-12-07, no secrets) |
| `_headers` | 569 | Cloudflare Pages headers: strict CSP + security headers |
| `assets/brand/` | 5,552 | Real Open Volume SVGs + favicon (ov-master-flat, ov-mineral-on-plum, ov-icon32, static-desk, static-phone) |
| `BUILD-NOTES.md` | — | This file |

**Route weight:** home page route ~142 KB (index + styles + app + brand assets), well under the ≤1 MB route budget. Whole directory 279 KB.

## Per-item checklist

Status key: **BUILT** = in the build, verified · **PENDING-ASSET** = needs a file that has not landed · **PENDING-ACCOUNT** = needs an off-site account/action · **PENDING-KEY** = needs a key/secret · **PENDING-RULING** = needs Juan's (or a named seat's) decision · **PENDING-GATE** = needs Demeter/Aphrodite.

| # | Item | Status | Evidence / note |
|---|---|---|---|
| 1 | Proof strip (real proof only) | **BUILT** | A Five + Beauty Luxe real case copy (problem/built, from the 10x prototype). No invented testimonials/reviews/numbers. Named-testimonial flag on the page: pending, Peitho sources. |
| 2 | Before/after mockup gallery + $60 mockup + Stripe pay button | **BUILT** | 3 concept before/after frames, honestly labeled CONCEPT; real captures pending client approval. Pay button uses the RECORDED door `https://buy.stripe.com/4gMbJ1347cQreCoeifdjO02` (old price, footnote on the page). No new door invented. |
| 3 | 5 town pages (Sitka, Ketchikan, Homer, Kodiak, Bethel) | **BUILT** | Distinct copy per town, no doorway copies. Each states honestly "No DCS client site in [Town] yet — be the first." Per-town proof: **PENDING-ASSET** (none exists on this VM). |
| 4 | Contact row (click-to-call, text, short quote form) | **BUILT** | tel:+19074147574, sms same, mailto on every contact surface. Form posts same-origin to `/api/quote` (Worker stub in `worker/`). Turnstile wiring: **PENDING-KEY** (placeholder note on the form, no key invented). |
| 5 | Free homepage teardown, top of funnel, ending at $60 mockup | **BUILT** | Teardown section after the hero + "Free homepage teardown" service option in the form. |
| 6 | Bookable call link next to every price and every "Get a quote" | **BUILT (tel) / PENDING-ACCOUNT** | Every price row carries a tel: book-a-call link. Online scheduling is a clearly-marked placeholder (`#book-call-pending` note on the menu): booking provider not connected. No booking URL invented. |
| 7 | Reviews strip + review-request automation skeleton | **BUILT (skeleton) / PENDING-ACCOUNT** | Strip shows the truth: 0 Google reviews. Automation skeleton documented on the page + in these notes: day 3 ask, day 10 nudge, day 30 final; first asks A Five (in person only) + Denali; Beauty Luxe EXCLUDED. "Leave a review" link: pending GBP connection. No reviews fabricated. |
| 8 | Built-sites network | **BUILT** | Denali, A Five (real link `https://mrjcarrazco.github.io/afivestar/`), True Owner Recovery, Armstrong Diesel Repair, Mat-Su Family Restaurant, Demaster Electric + Empire of Gods as a flagged R&D footnote (placement under review — raise-to-Juan #2). Real captures: **PENDING-ASSET**. No other URLs invented. |
| 9 | Technical SEO + GEO | **BUILT** | ProfessionalService + FAQPage JSON-LD on home; LocalBusiness/areaServed JSON-LD per town; canonical + og/twitter meta (launch domain); sitemap + robots; llms.txt; EN+ES parity (293 keys home, 178 keys satellite, zero missing). SEO Drift baseline snapshotted in `seo-drift-baseline.json`. |
| 10 | "How this site works" proof element | **BUILT** | Three honest proof cards (scroll-film page, automation on DCS's own funnel, structured data) + the self-use case study (text-back, review requests, day 3/10/30 cadence on DCS's funnel). No internal systems or secrets exposed. |
| 11 | Security headers + strict CSP | **BUILT** | `_headers` (CSP: default-src 'self'; script/style/img/font/connect/form-action 'self'; frame-ancestors 'none'; object-src 'none'; + nosniff, referrer, permissions, frame-options). No secrets/keys/seat codes anywhere in code. Third-party scripts: none. |
| 12 | Single §15 prices, no founding/standard framing | **BUILT** | Price audit clean (see Verification). One price per line, EN+ES. |
| 13 | Button "Start Your Project Today" | **BUILT** | Header, hero, entry offers, form submit. 3× on the home page. |
| 14 | OPEN VOLUME | **BUILT** | Tokens mineral #F3F0E8 / plum #1C1425 / petrol #123F43 / champagne #D8BC84 / ultraviolet #7652CE / muted-ink #62596D throughout; real Open Volume brand assets. |
| 15 | Transform-only motion, phone-smooth, no scroll hijack | **BUILT** | Zero opacity properties in either stylesheet; masked slide-up reveals; mouse-reactive degrades to scroll/touch; no pinned sections. Physical-phone test: **PENDING-GATE** (no browser on this VM; Demeter's gate). |
| 16 | All facts in plain crawlable HTML under the motion | **BUILT** | Every section's facts are live HTML text; schema mirrors them. |
| 17 | links.html hub | **BUILT** | 3 entry offers at §15 + 4 Fiverr gig links (verified URLs) + affiliate disclosure contradiction preserved inside a flagged "Disclosure — resolution pending" box (raise-to-Juan #5). |
| 18 | privacy.html / terms.html | **BUILT** | Carried over from the 10x prototype (Oct 20, 2026), founding mentions stripped. Privacy hold note on the page: the carried text still describes Google Fonts / `lang` key / FormSubmit; the truth is system fonts / `dcs-lang` / Worker stub. Wording kept verbatim pending Themis review. |
| 19 | Commercial slot + samples | **BUILT (slots) / PENDING-ASSET** | Slot + motion study and 3 sample slots honestly labeled pending. Thalia's commercial + 3 fresh samples NOT embedded (not landed). Retired November samples absent. |
| 20 | Live AI assistant + voice receptionist demo | **NOT USED** | Reason: fit + security (flagship 7, see below). Real integration needs a backend + keys — **PENDING-KEY** + Digy backend. No decorative fake. Contact block + book-a-call stand in. |
| 21 | Modern Web Guidance | **NOT INSTALLED** | Gated candidate, not an install order. No library installed. |
| 22 | Inventory sign-off: every CARRIES OVER item in its new home | **BUILT, except the flagged holds** | Pages/URLs, privacy/terms, brand mark, headline, trust terms, A Five/Beauty Luxe copy, contact routes, footer, Fiverr links, build/check tooling — all present. Redirects for the GitHub Pages → launch-domain move are a launch item (see Gaps). |
| 23 | Inventory sign-off: every NEEDS WORK item reworked | **BUILT, except prices pending the full sheet** | §15 reprice done on every surface the headlines cover. Pending the full §15/§17 sheet: custom-systems figure, bundle/extras dollar figures, GBP/social/review/SEO/email/analytics/booking/refresh add-on figures, rights-stack percentage confirmation. Those lines show "Price confirmed in writing" and are flagged, never priced by arithmetic. |
| 24 | Inventory sign-off: every CANNOT CARRY OVER item retired | **BUILT** | Retired samples, storyboard-seek films, v5 logo, dark theme, marquee, Google Fonts, "40+ products"/"58 reviews" claims, founding framing, FormSubmit activation flow — all absent from the build. |
| 25 | The 6 raise-to-Juan items | **PENDING-RULING** | (1) Stripe doors: old prices, new $60/$150/$60 doors minted on Juan's word, not silently swapped. (2) Empire of Gods placement: kept as a labeled R&D footnote pending his rule. (3) Booking-scope hold: booking add-on vs standalone install. (4) Ads-formula wording hold: disposition pending. (5) Links disclosure contradiction: flagged box on links.html. (6) Mockup revision/no-credit authority readback: still owed. |

## Flagship accounting (8 required — brief §"Flagship shortlist")

| # | Flagship | Verdict | Where / reason |
|---|---|---|---|
| 1 | Scroll-film page (AI Labs carrying-idea grammar) | **IN THE BUILD** | The whole home page. Sixteen sections, each a landing the scroll settles on; ends on conversion (`#start`). |
| 2 | SIGNAL FOUNDRY hero commercial | **PARTIAL — slot built, asset pending** | Commercial slot (`#commercial`, plum film stage, 16:9 desktop / 9:16-aware phone) with a scroll-driven motion study standing in, plays once, rest, explicit replay, pause stops all movement. The commercial asset itself is NOT in the build — Thalia's ~30–60 s asset has not landed. Slot is honestly labeled "The commercial lands here." |
| 3 | Scroll-controlled real 3D objects (Three.js, 3–5 beats) | **NOT USED as literal Three.js objects** | Reason: phone performance + route budget (route ≤1 MB, phone ≥30 fps). The same journey grammar is carried by the CSS 3D band sequence (3 sub-beats: website → vertical creative → presence) driven by scroll progress. |
| 4 | Mouse-reactive depth | **IN THE BUILD** | Pointer viewpoint + 3-layer parallax (`--mx`/`--my`, rAF-lerped). Touch/keyboard get the same content; pointer layer is `pointer:fine`-only and never gates a CTA. |
| 5 | Hover pop-up preview cards + tactile micro-interactions | **IN THE BUILD** | Network cards bloom a preview card at the cursor (transform + visibility only, no opacity fade); tap toggles on touch; Escape/blur/scroll dismiss. Buttons have physical press life (translateY + shadow shrink, 120 ms). |
| 6 | Transform-don't-dissolve + masked text | **IN THE BUILD** | Masked slide-up reveals (`translateY(112%)` → 0). Zero cross-dissolves: neither stylesheet contains an opacity property (one "opacity" hit in styles.css is the word in a comment). |
| 7 | Live AI assistant + voice receptionist demo | **NOT USED** | Reason: fit + security. A live assistant needs a backend and keys — no secrets/keys in client-side code (brief security rules) — and a decorative fake is forbidden by the design direction. The contact block + book-a-call route stands in. Real integration is backend work (Digy) + keys. |
| 8 | Saltline material standard | **APPLIED AS ADAPTED** | Volumetric-light/material language translated through Aphrodite's tokens (satin mineral faces, black-plum walls, petrol cut edges, champagne speculars) in CSS. No Saltline assets copied. |

**The other 26 inventory items:** the 34-item Brain feature inventory file (`dcs-brain-feature-inventory-2026-12-07.md`) is NOT on this VM, so the remaining items cannot be individually accounted for here. They are NOT silently dropped — they are **unverified**, listed under Gaps below. Demeter's gate check on the named-not-used list needs that file.

## Prices used — every one, with its brief source

All prices are the brief's **§15 single prices** (founding/standard schedule SCRAPPED 2026-12-07; no founding framing anywhere on the site). Source: remodel brief §"Full service menu" + Dec 7 decisions; tier/scope names from the 10x prototype source on this VM.

| Line | Price on page | Brief source |
|---|---|---|
| Starter Site | $2,500 | §15 Websites $2,500/$4,000/$7,500 |
| Growth Site | $4,000 | §15 Websites |
| Site + Automation | $7,500 | §15 Websites |
| Custom systems | Quoted after a free scoping call (no price) | §15 — no headline figure given |
| Landing page | $355+ | §15 Landing page $355+ |
| Homepage Mockup | $60 | §15 Mockup $60 |
| Ads setup | $500 | §15 Ads setup $500 |
| Ads management | $750/mo | §15 mgmt $750/mo |
| Ads video | $800/mo | §15 video $800/mo |
| UGC video | $150 / $250 / $375 | §15 UGC $150/$250/$375 |
| Faceless video | $60 / $130 / $270 | §15 Faceless $60/$130/$270 |
| AI Assistants | $359 / $599 / $959 | §15 Assistants $359/$599/$959 |
| Missed-Call Text-Back | $359 | §15 new line $359 |
| AI Phone Agent | $719 | §15 new line $719 |
| Monthly Content Pack | $599/mo | §15 new line $599/mo |
| Design Pack | $299 | §15 new line $299 |
| Branded Jingle / Audio Logo | $239 | §15 new line $239 |
| Care / Growth Care / Systems Care | $179 / $479 / $1,079 per mo | §15 Care $179/$479/$1,079/mo |
| Entry offers | Mockup $60 · UGC ≤30s $150 · Faceless ≤30s $60 | Brief "Entry offers with a working pay/quote route" |
| Sample-side prices | Mockup $60 · UGC from $150 · Faceless from $60 | Same §15 lines |
| Bundles / extras / add-ons | "Price confirmed in writing" (no figure) | §15/§17 sheet text NOT on this VM — never priced by arithmetic |

**Price audit:** grep across the whole directory for every superseded figure ($1,500 / $3,500 / $450 / $349 / $75 / $110 / $225 / $149 / $399 / $899 / $295, "founding", "January 8/9, 2027", "save $") returns **zero hits**. The single "$5,000" occurrences are the ad-spend threshold inside the source spend formula ("Once monthly ad spend passes about $5,000…"), not a price. **Derivations (not prices):** the contact-form budget bands (Under $2,500 / $2,500–$4,000 / $4,000–$7,500 / $7,500+) follow the §15 website tiers. The ES button "Empieza tu proyecto hoy" is the translation of the locked EN button text "Start Your Project Today" (language parity per the design direction).

## Assets — every one, with provenance

| Asset | Provenance |
|---|---|
| `assets/brand/ov-master-flat.svg` (258 B) | REAL — Open Volume flat master from `prototype-10x/assets/brand/` (Aphrodite's §3 geometry, 10x proofs). Header lockup + hero mark. |
| `assets/brand/ov-mineral-on-plum.svg` (296 B) | REAL — same source. Commercial-stage mark. |
| `assets/brand/ov-icon32-plum-on-mineral.png` (183 B) | REAL — same source. Favicon (32px; the 16px icon referenced by the prototype does not exist in `assets/brand/`, so only the 32px icon is referenced). |
| `assets/brand/static-phone.svg` (2,399 B) | REAL — static-equivalent render from the 10x proofs. Commercial-stage poster (shown before play / no-JS). |
| `assets/brand/static-desk.svg` (2,416 B) | REAL — same source. Copied for completeness; not referenced by the page yet (desktop poster spare). |
| Commercial-stage sequence | BUILT GRAPHIC — CSS 3D band cards (website / vertical creative / presence). No video file. Honestly labeled a motion study standing in for Thalia's commercial. |
| Sample slots (3× 9:16) | BUILT GRAPHIC — typographic frames. No video file. Labeled SAMPLE, "Fresh cut pending from Thalia". |
| Mockup gallery frames (3× before/after) | BUILT GRAPHIC — typographic concept frames. Labeled CONCEPT. Real before/after captures land with client approval. |
| Built-sites cards (6) + proof cases (2) | TYPOGRAPHIC + REAL COPY — case copy from the 10x prototype; no captures exist on this VM (see Gaps). No stock photos anywhere on the site. |
| Town pages (5) | BUILT COPY — distinct local copy per town; no client proof exists for any of them (stated on each page). |
| Fonts | System stack only (design direction: licensed fonts only after local license verification). |

**NOT used, deliberately:** the Nov 15 storyboard-seek proof films — REJECTED by Juan as the standard ("kind of basic, kind of lame"). The three retired sample videos (Beauty Luxe before-after, A Five Drywall UGC, Hades MuseTalk hook) — retired by the Dec 7 decisions. The DCS walkthrough shelf video ("From Online Brochure to Working Website," 5:21) — **not on this VM**, so no rehearsal film is embedded.

## Real facts reused from the site source (all verified on disk)

- Contact: (907) 414-7574, sms same, digitalconsultingstudios@gmail.com, Wasilla AK, Mon–Fri 09:00–18:00, socials facebook/instagram/tiktok/youtube @digitalconsultingstudios — from `prototype-10x/index.html` schema + contact block.
- A Five Drywall live link: https://mrjcarrazco.github.io/afivestar/ — from the 10x work section. Beauty Luxe AK: https://beautyluxeak.com (GlossGenius booking) — same source. Empire of Gods demo: https://mrjcarrazco.github.io/eog/ — same source.
- Entry-offer Stripe doors (recorded links from the 10x prototype): mockup https://buy.stripe.com/4gMbJ1347cQreCoeifdjO02 · UGC https://buy.stripe.com/fZu9AT3476s38e0eifdjO00 · faceless https://buy.stripe.com/fZu7sL0VZ7w7gKw7TRdjO01. **Flagged:** these doors were recorded under the old pricing; the pages show the §15 prices beside them and carry a footnote that amounts are confirmed against §15 before launch. No checkout was tested (no purchase in this build).
- Fiverr gig links (verified, from prototype links.html): landing page, business website, homepage mockup, AI assistant + booking — 4 gigs under mr_carrazco89, with the "orders placed there are made, paid and handled through Fiverr" note.
- Quote form: posts same-origin to `/api/quote` (Worker stub). The old FormSubmit route is retired and does not appear in the form. Service options now include the §15 lines (AI Assistant, Missed-Call Text-Back, AI Phone Agent, Free homepage teardown). Budget bands re-banded to §15. Sensitive-data warning and no-newsletter note carry verbatim.
- Headline "One studio. Every surface." / ES "Un estudio. Cada punto de contacto." — design direction §4 candidates. The niche sentence ("For Mat-Su trade and service businesses") is the brief's gap-#3 candidate; **Juan confirms it at build review** — flagged, not presented as approved copy.

## Security

- `_headers`: strict CSP (default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none') + X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (camera/microphone/geolocation off), X-Frame-Options DENY. Stripe doors are outbound links, not form actions, so no Stripe origin is in the CSP.
- No secrets, keys, or seat codes anywhere in code or repo files. Third-party scripts: none (system fonts only, no external assets).
- Quote form: same-origin POST to `/api/quote`; Worker stub validates server-side (required name/email/message, email format, length caps, rejects URLs/passwords/card-like strings in the message); Turnstile verify via env `TURNSTILE_SECRET_KEY` only — no value anywhere; returns 503 `{error:"quote endpoint not configured — Turnstile key pending"}` when the key is absent. Inbox delivery is a TODO at deploy. Worker smoke-tested in Node: GET → 404, bad JSON → 400, missing fields → 400, URL in message → 400, valid body with no key → 503.
- Security audit pass (Cloudflare security-audit skill) + Demeter independent verification: **PENDING-GATE** — owed before launch, not claimed here.

## Testing performed (on this VM)

- `node --check app.js` — clean. `node --check i18n.js` — clean. `node --check worker/quote-form.js` — clean.
- Node logic tests — PASS: clamp/lerp/progress/beat helpers; i18n completeness home (293 keys, zero missing in EN or ES; 4 code-used keys — commercial.resume, form.sent-ok, form.sent-err, stage.beat — are set from JS, not data-i18n attributes); i18n completeness satellite (178 keys, zero missing, zero unused).
- HTML parse (python `html.parser`) — home + all 8 satellite pages: no unclosed tags, no mismatches; every `#anchor` target exists.
- CSS — braces balanced (styles.css 213/213); zero opacity properties in either stylesheet.
- Price audit — clean (see above).
- JSON-LD (towns/links/privacy), sitemap.xml, seo-drift-baseline.json — all parse. Baseline corrected during verification: the index entry originally recorded "(none on page)" for canonical — index.html DOES carry `<link rel="canonical" href="https://digitalconsultingstudios.com/">` (line 9) and FAQPage schema; the baseline now records both.
- Served over `python3 -m http.server` — all 22 checked paths return **200** (home, both stylesheets, both JS files, 5 town pages, links, privacy, terms, sitemap, robots, llms.txt, baseline, _headers, worker files, both brand assets). Served HTML contains the CTA 3×.
- Weight — home route ~142 KB, whole directory 279 KB, well under the ≤1 MB route budget (no film file in the route).

## NOT tested — owed to the parent / Demeter

- **No browser exists on this VM** (no Chromium/Firefox binary; no Playwright). The pages have NOT been opened in a browser by this build: no rendered screenshots, no measured LCP/CLS/fps, no live exercise of scroll/pointer/toggle/controls/form, no 360 px overflow check in a real viewport. The parent agent must exercise it in the live browser and produce the playable capture. CSS was audited for overflow (`overflow-x: clip`, `max-width: 100%` on media, single-column phone layout, stacked tables on phone), but that is not a rendered check.
- No form submission against a live endpoint (Worker is a stub, not deployed), no Stripe checkout test (no purchases in this build).
- No physical-phone test (design direction §9 requires a named physical phone).
- EGM iterations 05–10 have not run (01–04 logged in the 10x evidence; 05 has a capture but no verdict). The ten-iteration loop must finish before the Demeter gate.

## Gaps — needs assets, accounts, keys, rulings, or gates (never invented)

1. **Thalia's DCS commercial (~30–60 s)** — not landed. The slot + motion study stand in.
2. **Thalia's three fresh samples** (before-and-after showcase, trades UGC, short hook — 9:16, ≤30 s, burned-in captions) — not landed. Slots are honestly labeled pending.
3. **Real build captures** (Denali Quality Homes, True Owner Recovery, demo homepages; A Five Drywall has a live link but no capture file on this VM) — the brief's quality requirement #1 (real proof imagery) cannot be satisfied until captures exist. Network cards are typographic in the meantime.
4. **Denali / True Owner Recovery / demo-homepage URLs** — not on this VM (no links in the site source). Cards carry no link rather than an invented one.
5. **Brain 34-item feature inventory** (`dcs-brain-feature-inventory-2026-12-07.md`) — not on this VM. Only the 8 flagships (named in the brief) are accounted for above; the other 26 are unverified, not dropped.
6. **Full §15/§17 pricing-sheet text** — not on this VM. Prices use the brief's §15 headlines only. **Invoice processing** is named in the commercial's full-menu scope but has no §15 headline price in the brief, so it is not a priced line on the page. Bundle/extras/add-on dollar figures and the rights-stack confirmation wait on the sheet.
7. **DCS's own jingle audio file** — not on this VM. The commercial slot notes the jingle as the score when the commercial lands; no audio is embedded (no score exists to embed).
8. **Burst #12 Matteo card / AI Labs codex / Goldie & MiladiCode video contents** — title-only survey entries on this VM; patterns applied from the brief's descriptions only, nothing copied.
9. **Aphrodite design review + Demeter QA gate** — owed, not claimed. The niche sentence, the Stripe-door amounts, the budget-band derivation, and the privacy hold (stale Google Fonts/FormSubmit wording pending Themis) are all flagged for their review.
10. **Turnstile keys** — pending; the Worker returns 503 until they land. **Booking provider** — not connected; the online book-a-call link is a placeholder. **Google Business Profile** — not connected; no GBP data, no review link, no directory listings claimed (Clutch, DesignRush, Expertise, BestProsInTown, The Manifest are launch-companion account actions, not code). **Named testimonials** — pending from Peitho; none shown. **2026-11-08 SEO audit + action plan** — host path only, not on this VM; the pre-launch re-run needs the files. **Launch-domain redirects** (GitHub Pages preview → digitalconsultingstudios.com) — a launch item, not built here. **AI assistant / voice receptionist backend** — pending Digy + keys.

## Capture fixes — 2026-12-08 ~07:40 AKST (Zeus, from the playable-capture run)

The capture run found and fixed three defects in `styles.css` (all verified in the re-run;
the capture video evidences the result):
1. `.stage-scene` and `.stage-poster`: `pointer-events: none` — both decorative layers covered
   the commercial stage's Play button while playing; a normal click now succeeds mid-playback.
2. Mobile (≤860px): `.band span { display: none; }` — the hero figure's "Website" label
   crossed the hero sub line at rest on a 390px viewport. Bands keep their color blocks;
   the sub reads clean in EN and ES. One rule, easily reverted if Aphrodite rules otherwise
   at her design gate.

## Plan build — 2026-12-09 (Beat-the-Best Plan, items 2–10 + Juan's corrections)

Built to `beat-the-best-plan-2026-12-09.md` on the design-K re-skin. Item 1 (§15 prices, zero founding) was DONE and HELD before this pass.

- **Item 2 — hero film act + scroll choreography.** Beat settle-in (transform-only, no opacity fade) on every `.beat` heading/lead; hero scroll-hint now reads "Scroll — Act I · the film is the page." The commercial stage's scroll-driven beats + auto-play are the film act; Thalia's film is NOT faked — the honestly-labeled motion study stays in the slot. **Mobile quirk FIXED:** at ≤860px the hero is now a column (copy first, 3D figure below in flow) — the band blocks no longer cross the hero sub text on a 390px phone. Verify in the capture.
- **Item 3 — proof band + case studies.** Proof grid is 3 columns (A Five, Beauty Luxe, Denali), each tagged "Client build" with business → built → what-it-does. Network cards tagged client build / demo homepage. Empire of Gods moved OUT of Selected Work into the #how systems-proof block, labeled "In-house system" (plan §5 item 5). **Live links (Juan-verified, 2026-12-09):** Denali https://denaliqualityhomes.com (HTTP 200 from this VM); Beauty Luxe https://beautyluxeak.com (HTTP 200); A Five https://afivedrywall.com (Juan-verified; see the VM-side note below). The former A Five github.io URL is REMOVED from the build — the direct afivedrywall.com URL is linked instead.
- **Item 4 — samples grid.** One playable tile (the motion study, gold-bordered, "Play the motion study" jumps to the commercial slot and plays it). Hook headlines per tile. **Thalia's three sample slots do NOT render** — no pending tiles, no placeholder text (plan §4 point 12; Juan's correction). Slots fill when Thalia's samples land.
- **Item 5 — estimator + booking.** JS estimator (pages × features × automation → §15 tier; `estPick` node-tested 12/12) with tier price + "Start Your Project Today" + tel: book-a-call. Add-ons listed at §15 prices, NEVER summed into the tier price. Booking is tel: at every price (58 tel: links); online scheduling stays a visitor-facing "Online scheduling is coming — call or text to book now" placeholder. **Booking provider still owed** (provider decision).
- **Item 6 — numbered houses.** Services restructured to 01 Websites · 02 Automation · 03 Content & Video, each with its §15 priced list (no services cut; advertising lives in House 03). Menu fixed: Custom "from $7,500" (was "Quoted after a free scoping call"), Landing "$355 / $595 / $955" (was "$355+"), Invoice Processing added ($600 setup + from $200/mo). Add-on dollar figures in (GBP $300 / from $119/mo; SMM from $479/mo; Review from $119/mo; Local SEO from $179/page; Email $360 / from $239/mo; Analytics from $119/mo; Online Booking from $359; Site & Photo Refresh from $119/round). Video extras figures in (hook $30; raw $40; extra video $100; script $35; aspect $20). Bundles stay method-only (3-pack −10%, 5-pack −15%; no rounded totals asserted). Town-page menus updated the same way (Custom from $7,500; Invoice Processing added). **NOT in the public menu:** Remodel Lead Engine ($720/mo + $120/appointment + $450 setup) — it is a §17 line but NOT in plan §3's table and is Themis-gated for external use; omitted deliberately, flagged here.
- **Item 7 — FAQ.** "Why is this cheaper than an agency?" DELETED from the visible FAQ, the FAQPage JSON-LD, and the i18n dict (EN+ES). Replaced by "Why does a build cost what it costs?" with the composed-parts framing (Site + Automation $7,500 = cinematic design system + automation stack + pages + launch). JSON-LD re-validated.
- **Item 8 — proof of life.** "Latest from the studio" feed with exactly two dated, real deliverables (Dec 7 full remodel; Dec 9 design-K re-skin). Review engine stays armed-but-empty (0 reviews shown truthfully; no reviews fabricated; the two client asks are NOT the site's job).
- **Item 9 — seams + crest.** Footer is a colophon (crest seal + "set in the kingdom palette" line). Designed `404.html` added (satellite skeleton, EN/ES, way home + call). Crest wired: header mark (all 8 pages), favicon `favicon-crest-32.png` + apple-touch 180 (all 8 pages), og/twitter share image = the crest JPEG on the custom domain (resolves at launch), footer seal. Derivatives are downscales only (no recolor/redraw). Form fields already styled in palette; Turnstile placeholder stays (no keys). **og:image note:** it points to `https://digitalconsultingstudios.com/assets/logo-dcs-crest.jpeg` (the launch address) — it resolves when the build goes live on the custom domain, not from the github.io preview.
- **Item 10 — speed.** No webfont (system fonts only — display face is Aphrodite's call). No video asset exists (the motion study is browser-built CSS/JS, nothing to compress). Assets total 300K; the page loads only small crest derivatives (header 6.4K, seal 25K, favicon 2K); the 206K full crest is og:image only, never loaded by the page. Phone check via capture (see below).

## Juan's corrections — 2026-12-09 ~01:26 AKST (folded into this build)

1. **Live links** — Denali https://denaliqualityhomes.com (200), Beauty Luxe https://beautyluxeak.com (200), A Five https://afivedrywall.com (Juan-verified). **VM-side flag:** `https://afivedrywall.com` did NOT resolve from this VM (curl 000, both at check and at deploy); `http://afivedrywall.com` DID resolve (200) via the redirect from the former github.io afivestar URL (301 → http://afivedrywall.com/). The link is kept exactly as Juan gave it (https://afivedrywall.com) — re-check from a non-VM network. The former afivestar URL is removed from the build wherever it appeared as a live link.
2. **Internal working notes REMOVED from all visitor-facing pages** (audit 2026-12-09): ads-formula "disposition pending" note; the 3 "Fresh cut pending from Thalia" tiles; the retired-samples note; the testimonials-pending note; the reviews-process notes (0 reviews still shown truthfully); the Stripe-door / pay-door notes; the rights/figures "confirmed against §15/§17 before launch" notes; the booking scope-hold note; the "leave a review" GBP note; the §15/§17 jargon in visitor copy (now "the price on the menu"); the "Real capture lands with the commercial" hover notes; the privacy-page internal hold (see below). **These holds are tracked HERE, not on the page:** ads-formula wording (launch ruling #4, unanswered); booking scope add-on vs standalone (ruling #3, unanswered); affiliate-disclosure contradiction (ruling #5, unanswered — the whole disclosure box was REMOVED from links.html pending Juan's ruling; the page currently shows no affiliate disclosure); Stripe doors at old amounts (ruling #1, unanswered — the three recorded doors still charge $50/$75/$50).
3. **Privacy page corrected 2026-12-09:** the internal hold note is removed AND the two false facts it named are corrected — the page no longer claims Google Fonts (this build uses system fonts; language key is "dcs-lang", not "lang") or FormSubmit (the form is configured for the site's own Cloudflare Worker endpoint). Date updated to December 9, 2026. **Themis review of the privacy wording is still owed.**
4. **FAQ agency line** — deleted from visible FAQ + JSON-LD (item 7, verified 0 matches on disk; must be confirmed on the live preview after deploy).
5. **Preview address** — the ONLY live address is https://mrj89carrazco.github.io/dcs-remodel-preview/ (the root github.io address 404s; never hand it out). Live must go on digitalconsultingstudios.com, not github.io.

## Still owed (inputs, not on this VM)

- Thalia's films LANDED + INTEGRATED 2026-12-09 ~13:22 AKST (build 2f46b4b — see FILM INTEGRATION). Still owed: three fresh samples (owner-chased; slots do not render until they land) + the DCS jingle.
- Booking provider decision (online scheduling placeholder stays tel:-only).
- Turnstile site key + secret (Worker 503s until they land).
- Display face (Aphrodite's call — system fonts kept).
- Aphrodite design gate + Demeter QA/security gate (not claimed).
- Six launch rulings (unanswered): Stripe doors, Empire of Gods placement (resolved by the plan move to systems proof, but the ruling itself is still open), booking scope, ads-formula wording, links disclosure, mockup revision/no-credit.
- Real build captures (Denali, True Owner Recovery, demos) + named testimonials (Peitho).
- Full C41 run log / provenance; Board remainder (460,495 B); daily-digest-state.json.

## DEPLOY — plan build live 2026-12-09 ~01:40 AKST
- Pushed to MrJ89Carrazco/dcs-remodel-preview, main: cc5bb96..29dfcb0 (commit 29dfcb0a99f6fc4108c54b37b82e21605349376f). Work copy: ~/workspace/zeus/dcs-remodel-preview-work/ (kept for the next push).
- Live verified by curl: preview 200 (67,539 B), CTA "Start Your Project Today" x4, crest-header-160 x1, founding 0, agency line 0, Denali x2, A Five x2, theme-color #0E0714, 404.html 200 (designed, crest seal), estimator id + feed id + "Latest from the studio" present, "fresh cut pending"/"disposition pending" 0.
- New phone capture: preview-assets/dcs-remodel-capture-plan-build-2026-12-09.mp4 — 7,139,478 B, SHA-256 c75b0720a8da919712e9190a4e6afff9b55906df5d1cce3e802d2911c73bb260, H.264 780x1688 @30fps + silent AAC, faststart, 30.4s. Source webm: capture-tool/captures/page@cf33de44d2a669e37098aaa6bd17f66f.webm (4,345,634 B). Capture run: title correct, page height 35096, stage auto-plays on scroll + play tap OK, ES toggle works (html lang es), zero console errors. Stills in capture-tool/captures/ (01-hero-en, 02-hero-es, proof, feed, estimator, commercial-playing, samples, work, services, menu, entry-offers, 99-bottom).
- Hero quirk: FIXED — 390px still shows copy in a column above the figure; no band crosses the hero sub text. RESIDUAL (for Aphrodite): the gold disc + purple sphere of the 3D figure sit behind the hero copy's edges (gold behind headline right, purple behind sub-text first lines left); text stays fully legible (white on gold/purple). Not a band crossing; design-polish call at her gate.
- afivedrywall.com — CORRECTED per Juan 2026-12-09 ~01:38 AKST: the domain RESOLVES AND LOADS from his side, certificate warning and all. The VM's curl 000 is a my-side network fact, NOT a domain problem — the domain is not suspect and the link stands in the proof band as planned. The certificate warning is real; the cert fix is owed on the afivedrywall repo as a SEPARATE item, NOT part of this build — do not try to fix it here. Dead github.io afivestar link (404) removal stands.
- NOTE: the BUILD-NOTES.md copy in the preview repo is the pre-deploy snapshot (synced at push time); this file (phase1/) is the record of record.
- DESIGN GATE CALLED 2026-12-09 ~01:38 AKST: Juan formally called it on the floor to Aphrodite, both builds named with honest states + gate standard. This build goes to her the moment the crest build stands at the preview address and Juan re-verifies it (crest present, notes gone, agency line gone, prices/CTA/both languages intact) — re-checked standing 01:41 AKST (preview 200, 67,539 B, CTA x4, crest-header x1, founding 0, agency line 0, afivedrywall x2, pending/disposition 0, theme #0E0714). Hades's build is COMPLETE and in the same gate. First one past her ships.

## ELEVATION PASS — 2026-12-09 ~01:48 AKST ("MORE" — Juan's order + five specifics)

Plan: `~/workspace/zeus/dcs-remodel/elevation-pass-plan-2026-12-09.md` (759 lines, §0–§13). Applied in full except where noted below. The plan build (29dfcb0) is the baseline; this pass adds craft on top of it. No prices, no proof links, no FAQ, no notes changed by this pass except the rule-5 rewords (R2–R7).

### Site captures — BLOCKED on this VM (all three, not just A Five)
`capture-tool/capture-sites.mjs` ran 2026-12-09 ~01:50 AKST. **All three sites FAILED in Chromium** (`net::ERR_TUNNEL_CONNECTION_FAILED` on HTTPS, `ERR_EMPTY_RESPONSE` on plain HTTP) — the VM's egress proxy refuses Chromium's tunnel while curl succeeds (Denali 200, Beauty Luxe 200 from this VM, same run). Both Playwright's bundled Chromium and `/opt/meta-chromium/chrome` (refuses to start: "Hatch WebGL domain policy is required for browser startup") fail. A Five additionally does not resolve from this VM (curl 000; Juan verified it loads from his side). **No capture files exist** (`phase1/assets/captures/` is empty). Consequences, per the plan's fallbacks:
- **Proof cards:** text + live link only, NO `<img>` (plan §6B: include only where a file exists). The link IS the proof — a buyer can open the site.
- **Work tiles:** the three tiles (Denali, A Five, Beauty Luxe) stay as openable text + live-link tiles, NO `<img>`. **DEVIATION from plan §6B's tile rule** ("no tile without both capture + live link"): that rule assumed Denali/Beauty Luxe captures would succeed. Deleting the whole examples grid would have removed the openable examples Specific 3 orders ("more of them, and real — each one openable") and the parent task's "Selected Work → 3 openable tiles". The tiles remain provable via their live links; the images are owed, not faked.
- **Hero bands:** solid plum colours (no background-image url) — the plan's fallback colour, without a 404 asset request.
- **Captures OWED** from a network where a browser can reach the sites (parent's live browser / Juan / Hades): Denali, Beauty Luxe, A Five — desktop 1280×800 + phone 390×844, JPEG q72, into `phase1/assets/captures/`. When they land, wire them per plan §6B (proof-img, net-img, band backgrounds) and re-run §11. The retired A Five UGC poster/video found in the old prototypes (`dcs-site-scratch/*/assets/media/afive-drywall-the-catch-that-wasnt-ugc-9x16.*`) are RETIRED samples — never used as site captures.

### Per-direction / per-specific status
- **§1 Scroll choreography:** DONE. Staggered settle-in (grids follow heading/lead by 120ms, transform-only); hero scroll parallax (`--hero-scroll` drives figure +48px, copy −24px, blobs ∓30/20px); reduced-motion extended (`.hero-in` + stagger selectors to `transform: none`).
- **§2 Motion, more life:** DONE. Motion study 3 → 5 beats (`beatFor` 1..5, STAGE_MS 18000, stage.beat "Beat {n} of 5", two new scene cards + i18n for all five); House 01 lift + row nudge (CSS); House 02 "Watch it answer" text-back demo (scripted 4-bubble exchange, labelled as a demo, Replay after run); House 03 ad-samples player link ("See the samples play"); estimator tier-change settle (§2C); primary-button shine, tile hover lifts, stage playing cue (§2D).
- **§3 Richer surfaces:** DONE. Layered section backgrounds (proof/services/menu/estimator/how/teardown; gold ≤0.10 glow, hairlines only); card top highlight; footer colophon 96px gold-ringed seal + glow + hairline.
- **§4 Crest as seal:** DONE. Hero seal (crest replaces the Open Volume mark in the figure; tap-to-spin, pointer-only); proof-band seal (56px beside the heading); footer seal (§3C); estimator-result seal (44px, tier line padded). Entry offers: NO seal (deliberate, §12).
- **§5 Two "clever" moments before the prices:** DONE. Moment 1 — hero (pointer-reactive figure + scroll parallax + tappable seal + real-work bands); Moment 2 — estimator (tier settle + seal on the result). Third moment — proof band (openable live links; real captures owed).
- **§6 Better images:** PARTIAL — blocked on captures (see above). No image wired; nothing faked, nothing substituted. CSS for proof-img/net-img is in place for the drop-in.
- **§7 Examples:** DONE (3 openable tiles — Denali, A Five, Beauty Luxe NEW). Four unprovable cards REMOVED (see R1).
- **§8 Ad samples:** DONE (player + manifest). Three Thalia slots exist in code only — they render ONLY when a real file lands. Motion study stays the interim playable piece. Retired samples stay retired, unreferenced.
- **§9 Proof of everything (rule 5):** DONE. R1 — REMOVED True Owner Recovery, Armstrong Diesel Repair, Mat-Su Family Restaurant, Demaster Electric as work cards (no live link, no capture; reinstate the moment a live link or real capture exists; no "Also built" name list). R2 — feed.e2-p reworded (dropped "verified on disk"). R3 — commercial.note reworded ("will play here"). R4 — how.p1 reworded (dropped size-budget clause). R5 — how.p2 reworded (dropped the text-back/inbox claims from the card; the text-back is demonstrated by the House 02 demo instead, labelled as a demo). R6 — work.lead reworded (only promises what the grid delivers). R7 — beat counts "three" → "five" (commercial.note, samples.lead, samples.m-d, EN + ES "cinco actos").

### Implementation notes (deviations / fixes beyond the plan text)
- **Seal tap fix:** the hero figure sits in `.layer-mid`, which has `pointer-events: none` — without a fix the seal tap could never fire for a real visitor. Added `pointer-events: auto` to `.ov-mark` only (one line, §4A CSS). The tap now works; the rest of the layer still passes clicks through.
- **Work-tile deviation:** see "Site captures" above — tiles kept text+link, images owed.
- **Band backgrounds:** url() omitted where no capture exists (same visual fallback as the plan's background-color, no 404 asset request).
- **Drop-in path for Thalia's samples:** place files in `phase1/assets/samples/` (e.g. `thalia-ugc-01.mp4`, `thalia-faceless-01.mp4`, `thalia-hook-01.mp4`), set the matching `AD_SAMPLES` entry in `app.js` to `status: "ready"` with its `src`, and set the title/description keys (`samples.s1/s2/s3-h/d`) to the sample's real hook headline (the provisional keys in the dict are placeholders — the tile does not render until the file lands, so no provisional text is ever visible). Then re-run the §11 verification (node --check, parity, local-serve grep, capture) and push.
- **AD_SAMPLES manifest** lives in `app.js` (DOM-init IIFE, near the stage code); `renderAdSamples()` is called once at the end of the IIFE. Tiles render only when `status === "ready"` AND `src` is set. Videos are 9:16, `controls playsinline preload="none"`, no poster (first frame is the poster). Tile title/description/price come from the manifest keys (EN/ES).
- **i18n:** 367 keys EN / 367 keys ES after this pass (was 338/338 before — 29 new keys added in both dicts: stage.c1–c5 t/s, services.demo-*, services.c3s, samples.s1/s2/s3-*, work.bl). Parity must read zero missing in both directions (see Verification below).

### Thalia film status — UPDATED 2026-12-09 ~01:55 AKST (floor filings read by Zeus from /state)
Thalia DELIVERED tonight, after the plan was written — both film pieces, in the Drive folder "Thalia — Video Masters for Hades". Plan §13 is STALE on this point — the commercial and the scroll film are NO LONGER OWED.
- **SCROLL-HERO FILM** (Seat 16 filing, message 1796811655962-j4raqe): `DCS-Scroll-Hero-Film.mp4` — Drive ID `1LAElP-ebBC1U3R8UNowNULpR7KUrWlN4`, 10.00 s, 1080×1920, 30 fps, SILENT, faststart, SHA-256 `e5abfeb0134f…` (truncated in the filing). Plus `DCS-Scroll-Hero-Film.webp` — Drive ID `1XknvdzHaR35iKzMj2c1Lodp8TRYtmODz`, scroll-scrub sequence 720×1280 @15 fps, 4,808,024 bytes, under the ~6 MB spec cap. Both uploads verified (size + MD5 match the local masters). Concept A "Watch a Homepage Get Built": photoreal locked-off desk shot; blank page assembles hero block, three service blocks, call button; final page holds; reversible (backward scrub verified). No people, no page text, no prices in the film. One disclosure: the laptop's browser chrome carries tiny tab micro-text in the opening frames (tab reads "MacBook Pro") — browser UI, not page content.
- **FULL-MENU COMMERCIAL** (filed 01:46:03 AKST Dec 9, blocks cleared 01:33 AKST): `DCS-Full-Menu-Commercial.mp4` — Drive ID `1Av9wuIlkl9GvrVuPWmnU-d_khBk6M_Sn`, 46.50 s, 1080×1920, 30 fps, faststart, silent picture cut, no prices, six beats plus end card, QA decode/frames verified, SHA-256 `4d5c9e6231dd…` (truncated in the filing). Upload verified (size + MD5 match the local master).
- **STILL OWED (per Thalia's own filing):** DCS JINGLE audio — no jingle file exists in Seat 16's workspace; clears when whoever holds it routes it to the masters folder (or to Zeus direct). THREE REMODEL SAMPLES — no brief has reached Seat 16; clears the day the brief lands (Marco / Felix / June take them then).
- **FILES ARE NOT ON THIS VM** (checked 2026-12-09 ~01:55: no DCS-Scroll/DCS-Full-Menu/Thalia/jingle files in `phase1/assets/`, `~/workspace/user/files/`, or the media library; Drive is not connected here). The elevation does NOT block on them: the film slot is built to RECEIVE the delivered film (motion study stays the interim playable piece). Integration path when the files land: verify each file against its filed spec (size where given + SHA prefix + spec — full hashes are truncated in the floor text), put the scroll-hero film (MP4 + WebP scrub sequence) in the centerpiece slot and the full-menu commercial where the plan puts it, captioned EN/ES, and report the verified numbers. Until then the report states "DELIVERED (floor filing, Drive IDs above) — files not yet on this VM, slot ready to receive" and does NOT claim the film is in the build.
  - **SUPERSEDED 2026-12-09 ~13:20 AKST:** the files LANDED (browser pull from Drive, signed in as Juan) and were verified against the filings (full SHAs in the FILM INTEGRATION section above) and INTEGRATED — build commit 2f46b4b, live at the preview address. The motion study is retired, not interim. What is still owed: the jingle + the three samples (see the integration section).

## FILM INTEGRATION — 2026-12-09 ~13:20 AKST (Thalia's delivered films land; last gate item)

Thalia's films arrived on this VM (browser pull from Drive, signed in as Juan) and were
verified against the floor filings BEFORE wiring — sizes and SHAs match exactly.

### Verified files (in `phase1/assets/`, original names kept, served as-is — NOT re-encoded)

| File | Bytes | SHA-256 | Spec |
|---|---|---|---|
| `DCS-Scroll-Hero-Film.mp4` | 2,245,330 | `e5abfeb0134fcca1e7bdaf7c54a6c9053a4232777dff0ae2ecaa727052902837` | H.264 1080×1920, 30 fps, 10.000 s, VIDEO ONLY (silent), faststart (moov 36 < mdat 4476). Drive ID `1LAElP-ebBC1U3R8UNowNULpR7KUrWlN4`, SHA prefix matches filing. |
| `DCS-Scroll-Hero-Film.webp` | 4,808,024 EXACT | `f44620bebc425432b101637fa10d02ec556d4899e9bcd1ca48de934992c55cc1` | Animated WebP 720×1280, 150 frames (15 fps × 10 s) — the scroll-scrub sequence. Drive ID `1XknvdzHaR35iKzMj2c1Lodp8TRYtmODz`, size matches filing exactly. (ffprobe cannot read animated-WebP dimensions — not a file problem; size + SHA exact is the verification.) |
| `DCS-Full-Menu-Commercial.mp4` | 29,391,737 | `4d5c9e6231ddab761765d374812039f02e6ac18ed55ac741e56aba8fd38bb6e9` | H.264 1080×1920, 30 fps, 46.500 s, faststart (moov 36 < mdat 52617). AAC track measures mean −91.0 dB / max −91.0 dB = digital silence — it IS the "silent picture cut". Drive ID `1Av9wuIlkl9GvrVuPWmnU-d_khBk6M_Sn`, SHA prefix matches filing. Six beats + end card, no prices. |

Concept A "Watch a Homepage Get Built": photoreal locked-off desk shot; blank page
assembles hero block, three service blocks, call button; final page holds; reversible
(backward scrub verified by Thalia). No people, no page text, no prices in the film.

### Integration path
- **Centerpiece slot (`#commercial` `.stage`):** the scroll-hero film REPLACES the motion
  study (retired as the interim piece — scene cards, poster SVG and the 5-beat timer JS
  are removed). The MP4 carries the same 150 frames as the WebP scrub sequence, so
  scroll-scrub drives the MP4 (`currentTime` = scroll progress × duration); Play watches
  it straight through. The WebP is the no-JS fallback (`<noscript>`, animated, plays
  standalone). Time readout `0:00 / 0:10` replaces the old "Beat n of 5" label.
  Captions EN/ES (`commercial.caption`): Thalia's film, Concept A, scrub-or-play.
- **Commercial slot (same section, `#full-commercial` below the stage):** the full-menu
  commercial, playable in place with native controls, `muted` (silent cut — no audio
  controls added for a silent track), captioned EN/ES (`commercial.full-h/note/cap`).
- **Samples tile:** retargeted from the motion study to the film ("Watch a homepage get
  built.", "Play the film" jumps to the slot and plays it). No other sample tile changes.
- **Ad-samples manifest (§8) UNCHANGED:** Thalia's three samples are STILL owed (no brief
  has reached her); slots render only when a real file lands. Do not touch.
- **Posters (new derivatives, not re-encodes):** `assets/film-poster-scroll.jpg` (57,280 B,
  frame at 1 s) and `assets/film-poster-commercial.jpg` (62,225 B, frame at 2 s), 720×1280.
  The film masters' hashes are unchanged by this.
- **Lazy by design:** both videos `preload="none"` with poster first; the hero film loads
  metadata only when the stage first enters view, the full file on play/scrub demand.
  The full commercial loads nothing until the visitor presses play.
- **Jingle:** STILL OWED (no file exists). Both cuts play silent; `commercial.score` now
  says so honestly instead of promising the jingle "across the whole cut".

### DISCLOSURE (Thalia's filing — recorded, NOT fixed in the build)
The laptop's browser chrome in the scroll-hero film carries tiny "MacBook Pro" tab
micro-text in the opening frames — browser UI, not page content. It is in the delivered
master; the build serves the master as-is and does not crop, mask, or re-encode it.

### Route-weight note
Home page route is now ~36.6 MB of film masters served as-is (2.2 + 4.8 + 29.4 MB) on
top of the ~150 KB page — the films are lazy-loaded and load nothing until the visitor
scrolls to the slot (hero film: metadata) or presses play (full commercial). The initial
page load is unchanged in kind: index + styles + app + crest derivatives only, no film
bytes on first paint. The ≤1 MB route budget from the plan build no longer applies to a
page carrying 36 MB of delivered masters; the budget is honoured by keeping the masters
out of the initial load. If a lighter route is ever wanted, that is a re-encode decision
for Juan — it would change the verified hashes and is NOT done here.

### Verification (local, before push)
- `node --check` clean: app.js, i18n.js, worker/quote-form.js (exact pushed files).
- i18n parity: 370 keys EN / 370 keys ES, zero missing either way. `estPick` unchanged
  (starter / growth / automation / custom). `beatFor` retained (exported, node-testable);
  the stage no longer uses it. The motion-study i18n keys (`stage.c1t–c5t`, `stage.beat`)
  stay in the dict, unused — retained for the record, harmless.
- Local serve audit: home 67,616 B, CTA ×4, founding 0, agency line 0, afivestar 0,
  "fresh cut pending" 0, "disposition pending" 0, "motion study" 0 on the served page;
  §15 prices present ($2,500 ×4, $4,000 ×3, $7,500 ×7, $60 ×20, $359 ×8, $599 ×5,
  $959 ×3); all three film assets + both posters + favicon + 404 + styles + app return 200.
- HTML parse clean on all 9 pages (no unclosed tags). CSS braces balanced (258/258),
  zero opacity properties.
- Static-HTML sync fix (found during this pass, pre-existing): `how.p2` on index.html
  still carried the pre-elevation wording while the dict had the reworded version — the
  static text now matches the dict (JS overwrote it at runtime before; now both agree).
- Capture + live verification: see the DEPLOY record below.

## DEPLOY — film integration (DONE 2026-12-09 ~13:22 AKST)
- Pushed to MrJ89Carrazco/dcs-remodel-preview, main: 47c1b2d..2f46b4b (build) + 55854eb (capture). Build commit 2f46b4b (full SHA 2f46b4b84b131bc34a0d8976ff41fc7b74b1e511); capture commit 55854eb.
- Live verified by curl: home HTTP 200, 67,616 B (was 68,077), theme-color #0E0714, CTA ×4, founding 0, agency line 0, notes 0, afivestar 0, "motion study" 0, film refs ×3, prices $2,500 ×4 / $4,000 ×3 / $7,500 ×7 / $60 ×20 / $359 ×8 present; scroll MP4 200 (2,245,330 B), WebP 200 (4,808,024 B), commercial MP4 200 (29,391,737 B), both posters 200, favicon 200, 404 200, styles.css 200 (29,944 B), app.js 200 (83,969 B). (First check ~30 s after push still served the old deploy — GitHub Pages lag; re-check after ~2 min showed the new build.)
- New phone capture: preview-assets/dcs-remodel-capture-film-2026-12-09.mp4 — H.264 780×1688 @30fps, 50.13 s, 9,800,195 B, SHA-256 66ebd39d639453d11773f8aaad08df4bb4834c3b9cdc7427f118eb2289d3d6e1, silent AAC, faststart; live URL HTTP 200, size exact-match with the local file. Source webm: capture-tool/captures/page@d55e4e87a71ec7f943a1a2cdab9d0433.webm (50.12 s). Capture run: stage state "scrub" on scroll-in, film metadata readyState 4 / duration 10, time label 0:03 / 0:10, SCRUB 3.27 → 5.42 s MOVED, Play → playing at 3.92 s after 4 s, full commercial playing at 4.03 s after 4 s (muted: true), demo 4 bubbles + Replay, estimator 12 pages → Growth $4,000, hero seal tap → spin true, ES toggle → lang es, zero console errors. Stills in capture-tool/captures/ (commercial-playing.png, full-commercial-playing.png, 01-hero-en, 02-hero-es, proof, feed, estimator, demo-textback, hero-seal, 99-bottom).
- **Local-serve lesson (capture tooling, not a build defect):** the first capture run showed the scrub NOT moving (0.00 → 0.00) and a direct `currentTime = 5` assignment ignored, `seekable [[0,0]]`, no error. Cause: `python3 -m http.server` ignores HTTP Range (returns 200 + full body, no Accept-Ranges), so Chromium treats the MP4 as a non-seekable progressive stream. Fix: new `capture-tool/serve-range.mjs` — a minimal Node static server with Range support. Re-probe confirmed the scrub moves (3.27 → 5.46) and the full capture re-ran green on it. **Future film captures must use serve-range.mjs, not python http.server.** GitHub Pages supports Range, so the scrub works live; the python-server artifact never affected the deployed build.
- NOTE: this DEPLOY record is filled in phase1/BUILD-NOTES.md (record of record) only and was NOT pushed as a third commit, so the film build commit stays 2f46b4b and the capture commit stays 55854eb.

## DEPLOY — elevation pass (DONE 2026-12-09 ~02:02 AKST)
- Pushed to MrJ89Carrazco/dcs-remodel-preview, main: 29dfcb0..47c1b2d (build) + 9968356 (capture). Build commit 47c1b2d (full SHA 47c1b2dde7759c15155a54713ab017f7ab3515bf); capture commit 9968356 (full SHA 9968356e080d8d95ca196169930e859907487235).
- Live verified by curl: home HTTP 200, 68,077 B, theme-color #0E0714, CTA ×4, founding 0, agency line 0, notes 0, afivestar 0, five beats 3, scene-cards 5, net-cards 3, auto-demo 1, removed cards 0, all §3 prices present, live links Denali ×3 / Beauty Luxe ×3 / A Five ×2; favicon 200 (2,154 B), apple-touch 200 (35,145 B), crest JPEG 200 (206,817 B), 404 200, styles.css 200 (31,881 B), app.js 200 (82,328 B). Pages build status: built, commit 47c1b2d (home) / 9968356 (capture).
- New phone capture: preview-assets/dcs-remodel-capture-elevation-2026-12-09.mp4 — H.264 780×1688 @30fps, 39.57 s, 9,023,814 B, SHA-256 a0e1da2c10c52f66faae5fc3f482a9f704817dd67dd1b8d7692242446f206a8c, silent AAC, faststart; live URL HTTP 200, size + hash exact-match with the local file.
- Stage-fit fix (post-§11, plan's prescribed remedy): the 5-card stage overflowed 15px at 390px in the settled state; mobile card padding 12px → 10px and scene gap 10px → 8px; re-measured settled (beat 5, done, timer paused): fits with 18px spare. The capture was re-run after the fix; the delivered video/stills show the fixed stage.
- NOTE: this DEPLOY record is filled in phase1/BUILD-NOTES.md (record of record) only and was NOT pushed as a third commit, so the elevation build commit stays 47c1b2d and the capture commit stays 9968356.

## DIAMOND CURTAIN HERO — 2026-12-09 ~14:30 AKST (Aphrodite re-gate build; NOT pushed)
- **Interpretation, flagged for Aphrodite to judge:** "Diamond Curtain" is not in any record Zeus can access. As built: the crest's gold diamond frame IS the Diamond — the hero's signature moment is Thalia's scroll-hero film behind a curtain (black plum, gold diamond lattice, silver edge) that OPENS to reveal the film. The crest, in a rotated gold diamond frame with a silver hairline, is the seal on the curtain seam; as the curtain opens the seal lifts clear (transform only) and shrinks. Correct on Aphrodite's word if her spec differs.
- **What changed (3 files):** `index.html` — the scroll-hero stage (film + caption + Play/Replay/Pause + time readout) moved from the `#commercial` slot into the hero (`#top`), left-aligned under the copy (asymmetry, not a centered stock row), wrapped in `.curtain` with a "The Diamond Curtain" title; the `#commercial` section now holds only the full-menu commercial (untouched). `app.js` — curtain logic + i18n (home dict; `i18n.js` is satellite-only, unchanged). `styles.css` — one headed "DIAMOND CURTAIN HERO" section at the end (locked tokens only; alpha forms are the same tokens with opacity, the file's pattern).
- **How the curtain works:** one progress value, `--curtain` on `#stage` (0 = closed, 1 = open). Scrub sets it from the same `progressOf()` value that sets the film time — curtain and film move together (probe: 0.376/3.76 s, 0.631/6.31 s). Play drives it from the film clock via a rAF loop while playing (probe: t 2.81 → 4.02 s, curtain 0.281 → 0.401). Pause freezes both; Replay closes the curtain to 0 and it re-opens as the film plays; on `ended` the curtain stays open. Panels are `display:none` until JS adds `.curtain-on`, so the no-JS WebP fallback is never covered (probe: panels `none`, WebP 720 px shown). Reduced motion: curtain open on load (static equivalent, probe: `--curtain` 1.000). Sample-grid play buttons now jump to the hero curtain instead of `#commercial`.
- **i18n:** 371 keys EN / 371 keys ES, zero missing either way (was 370; +1 new key `curtain.title` — "The Diamond Curtain" / "La cortina de diamante"). Reworded in both languages: `hero.scroll`, `commercial.note`, `commercial.caption`, `samples.lead`, `samples.m-price`, `samples.m-p`, `samples.m-d` (all "commercial slot" pointers now say the hero). One stale code comment naming the retired study was reworded; user-visible "motion study" is 0.
- **Palette:** new CSS uses only locked tokens — black, `#0E0714` (ink), gold `#C9A227` lattice, silver `#C0C0C8` seam/frame, ultraviolet `#7652CE` glow (alpha forms of the same tokens). No new hue. Pre-existing `--muted-ink: #A9A3B8` in `:root` is NOT in the locked set — left untouched for the palette pass to rule on.
- **Verification (local, Range server + Playwright, probe `capture-tool/probe-curtain.mjs`):** `node --check` clean on app.js, i18n.js, worker/quote-form.js. Film masters re-verified unchanged (MP4 2,245,330 B e5abfeb0…, WebP 4,808,024 B f44620be…, commercial 29,391,737 B 4d5c9e62…). Zero console errors. 390 px: no horizontal overflow (scrollWidth 390), stage 350 px at left 20, curtain + seal read; stills `captures/curtain-390-closed.png`, `curtain-390-open.png`, `curtain-390-sealed.png`, `curtain-desktop.png`. CTA "Start Your Project Today" ×4; §15 prices unchanged ($2,500 ×5, $4,000 ×4, $7,500 ×8, $60 ×20, $359 ×8, $599 ×5, $959 ×3 in static HTML); founding 0, "disposition pending" 0, "fresh cut pending" 0, "motion study" 0 in rendered copy; CSS braces 281/281, zero opacity properties.
- **Pre-existing, NOT this pass (for Aphrodite):** the gold blob still sits behind the H1's right edge and the purple sphere behind "See entry offers" on phone (the residual already in these notes). The commercial slot, samples section structure, and work tiles were not touched; no samples/captures fabricated. NOT pushed — the coordinator pushes after the sample/capture files land.

## PALETTE REBALANCE + COMMAND DECK — 2026-12-09 ~14:30 AKST (Aphrodite re-gate build; NOT pushed)
- **Palette audit — 2 non-token colors found, both fixed, 0 remain.** (1) `--muted-ink: #A9A3B8` in `:root` of both `styles.css` and `satellite.css` — REMOVED as a token; every use re-pointed to a locked token: muted text (`.muted`, `.scroll-hint`, satellite `.eyebrow`/`.hub-link span span`/`.disclose`/`.doc .meta`) now `var(--silver)` #C0C0C8; hairline borders (`.price-list li`, `.rates`, `.chapter .price-list li`, `.systems-proof`, `.auto-demo`, `.est-field input`) now `var(--edge)` = rgba(192,192,200,0.35). (2) `rgba(255,255,255,0.18)` in the `.btn.p::after` shine — replaced with `rgba(232,232,236,0.20)`, the alpha form of locked silver #E8E8EC; the shine reads the same. Audit method: every hex/rgb/rgba/hsl value extracted from styles.css + satellite.css + index.html and checked against the locked set (plums #0E0714/#140A1F/#1E0E33/#2A1445/#3D1E5C/#7652CE, golds #C9A227/#D8BC84/#E6C87A, silvers #C0C0C8/#E8E8EC, black). The only "white" hits are `white-space: nowrap` (property, not a color). `black` in `.curtain-panel` is the allowed black token. New tokens: `--edge` (silver hairline) and `--edge-faint` (silver panel seam), `--deck: 10px` (sharper deck corner).
- **Blobs — RULED clutter, REMOVED.** The gold disc behind the H1's right edge and the two purple spheres (behind the sub copy / "See entry offers" on phone) are gone: the `<div class="layer layer-bg">` spans removed from index.html, the `.blob.b1/b2/b3` rules removed from styles.css, the `.blob` reference removed from the reduced-motion rule, and the app.js parallax comment updated (figure/copy only — `--mx/--my/--hero-scroll` still drive the 3D figure and copy). They used locked tokens but read as stock-glow clutter next to the curtain and the purple spheres fed the too-purple read. The hero's signature moment is now the curtain alone. The old BUILD-NOTES residual ("gold blob still sits behind the H1") is CLOSED by this removal.
- **Rebalance (purple down, silver + black up).** Hero background: the purple 0.30 wash is gone — now a silver edge-glow (rgba(192,192,200,0.10)) up top, faint gold 0.08 bottom-left, black-plum base. Section glows (§3A) cut roughly in half: proof 0.16→0.08, services 0.22→0.10, estimator 0.18→0.08, how 0.15→0.08. Header and footer backgrounds plum→ink (black up; champagne gold border stays). Conversion end-frame plum-bright→plum-royal over ink. Primary-button and stage-beat-button purple glows → silver edge-glow (0.35/0.45/0.30); satellite `.btn-primary` glow likewise. Card borders plum-bright→silver `--edge` on proof-card, entry, how-card, addon-list li, faq .q, est-field, feed-list hairline, form fields. Samples section, work tiles (net-card, gallery-item), and the commercial slot were NOT touched.
- **Futuristic + asymmetry (new headed section at the end of styles.css).** Silver 1px seams between deck panels (proof/feed/gallery/network/video-tiers/estimator/menu/care/addons/process/faq/how; sections with their own top border left alone). Grids no longer three equal columns: proof 1.25/1/0.9, chapters 1.15/0.95/1, how 0.9/1.2/1, estimator 1.1/0.9/1. Staggered cascade: 2nd proof/chapter card +18px, 3rd +36px. Deck panels use the sharper 10px radius; headings 800 weight; card hover transitions tightened to 120ms with a silver edge-glow ring (`0 0 0 1px var(--silver)`) on hover/focus. Phone reset block: grids back to 1fr, cascade margins 0.
- **Verification (local, Range server + Playwright probe `capture-tool/probe-curtain.mjs`, re-run after this pass):** `node --check` clean on app.js, i18n.js, worker/quote-form.js. i18n still 371 EN / 371 ES in app.js (177/177 in satellite i18n.js), zero missing; no strings changed. CTA "Start Your Project Today" ×4; founding 0; "disposition pending" 0; "fresh cut pending" 0; "motion study" 0. Film masters unchanged (SHA-256 re-verified: scroll e5abfeb0…, commercial 4d5c9e62…). Curtain still coupled: scrub 0.376/3.76 s and 0.631/6.31 s; Play advances with curtain tracking (t 2.84→4.04, curtain 0.282→0.404); Pause frozen; Replay resets (0.040) and re-opens (0.241); ES toggle green; reduced motion curtain 1.000; no-JS panels none, WebP 720 px shown; zero console errors. 390 px: scrollWidth 390 (no horizontal overflow), stage 350 px at left 20, curtain opens on scrub (0.446/4.46 s); fresh stills `captures/curtain-desktop.png`, `curtain-390-closed.png`, `curtain-390-open.png` (23:15). Desktop still viewed: black header, no blob behind the H1, curtain left-aligned, silver-edged CTA. NOT pushed — the coordinator pushes after the sample/capture files land.

## SPANISH PARITY + SAMPLES/WORK-TILE RECEIVING STRUCTURE — 2026-12-09 ~23:20 AKST (Aphrodite re-gate build; NOT pushed)
- **What changed (3 files):** `index.html` — the three `#work` net-cards now carry their real viewport captures (desktop 1440x900 frame + phone 390x844 inset, each inside the live-site link) plus an EN/ES capture caption; no other section touched. `app.js` — i18n (home dict; satellite `i18n.js` unchanged), the `AD_SAMPLES` manifest replaced with the seven-slot receiving structure, `renderAdSamples` re-translate-safe, `applyLang` gains `data-i18n-alt` (mirrors the existing `data-i18n-ph` pattern). `styles.css` — `.net-shots`/`.net-phone` tile-shot rules (locked tokens only) + two phone-layout fixes found during verification (below). Commercial slot untouched; hero/curtain untouched; film masters untouched.
- **i18n parity: app.js 392 EN / 392 ES, zero missing either way** (was 371; −9 retired `samples.s1/s2/s3` keys, +30 new: 21 sample-slot keys + 9 work caption/alt keys). Satellite `i18n.js` still 177/177, zero missing, untouched. Verified present in both languages: `curtain.title`, reworded `hero.scroll`, `commercial.note`, `commercial.caption`, and the four samples pointers (`samples.m-tag/m-h/m-price/m-p`, plus `m-d`, `m-play`). Every new string added in EN + ES.
- **Work tiles — WIRED (viewport captures viewed and judged faithful, all six):** Denali desktop 1,493,922 B / phone 340,790 B; Beauty Luxe desktop 382,464 B / phone 156,539 B; A Five desktop 1,090,452 B / phone 336,663 B. Each viewed: real homepage, no error/blank/cert page. SHA-256: denali-desktop 1d75b773…, denali-phone 4f80bd06…, beautyluxe-desktop 8f83b563…, beautyluxe-phone ffb0b9c8…, afive-desktop 8a2d5709…, afive-phone bc500838…. Tile treatment: desktop frame fills the card top (16/10 crop, top-anchored), phone capture inset 76px lower-right with a silver edge; both inside the live-site link; EN/ES caption + EN/ES alt text (alts swap on toggle). Probe: after scroll-into-view all six load (naturalWidth 1440/390); before scroll they report unloaded only because `loading="lazy"` below the fold.
- **Denali PDF PNG — SUPERSEDED, not wired:** `denali-homepage-01.png` (1,178,280 B, 1275x1650) does read as the real Denali homepage, but it is a PDF print rendering (portrait page, visible "Skip to content" print artifact) and the true 1440x900 viewport capture is the faithful tile — the viewport captures supersede it; the PDF PNG stays on disk as fallback only.
- **Samples — RECEIVING STRUCTURE ONLY, nothing wired:** `assets/samples/` does not exist; the seven expected files are not on disk. `AD_SAMPLES` now lists exactly the seven: Sample A UGC Trades EN/ES, Sample B Faceless Hook EN/ES, Sample C Before-After Showcase EN/ES, and ONE v2 slot for `DCS-Full-Menu-Commercial-v2-afive.mp4` (the A Five re-cut v2 and the v2 commercial are the same single file — no separate A Five re-cut slot). Each entry carries its EN/ES title/desc/price keys; the v2 name is exact, the A/B/C filenames are expected names from the folder listing and must be confirmed against the verified path at integration. Gate unchanged and hardened: a slot renders only when `status === "ready"` AND `src` is non-empty; rendered slots carry `data-sample-id` (never renders twice) and `data-i18n` captions so the EN/ES toggle re-translates them. Probe with no files present: `.sample-grid` holds exactly 1 child (the Thalia pointer tile), 0 videos — no empty tiles, no text slots. The three old sample videos stay retired: their `samples.s1/s2/s3` keys and manifest entries were removed (0 references remain).
- **390px defect FOUND during verification and FIXED (pre-existing, not this pass's scope, but the "390px clean" criterion failed without it):** (1) Grid blowout — the phone resets used bare `1fr`, whose automatic minimum is the items' min-content; the services chapters' price rows measure ~383px min-content, so the single track computed 383.5px inside a 350px container and chapter text clipped 13.5px off the right edge (scrollWidth stayed 390 only because html,body clip x-overflow). Fix: all three phone grid resets now `minmax(0, 1fr)`. (2) Price nowrap — `.price-list li strong { white-space: nowrap }` let "$600 setup + from $200/mo" cross the card edge once the chapter was held to 350px. Fix: phone rule `white-space: normal` on the price strong (short prices never wrap anyway). After both: 390px widest element 390 (was 403.5), chapter 350px at right 370, every price strong inside its card; screenshot `captures/services-390-fixed.png` viewed — the long price wraps to two lines inside the card.
- **Verification (local, Range server + Playwright, probes `capture-tool/probe-curtain.mjs` + new `capture-tool/probe-tiles.mjs`):** `node --check` clean on app.js, i18n.js, worker/quote-form.js. Color audit CLEAN on styles.css + satellite.css (new rules: silver `--edge`, black `rgba(0,0,0,0.5)` only). CTA "Start Your Project Today" ×4; §15 prices unchanged ($2,500 ×5, $4,000 ×4, $7,500 ×8, $60 ×20, $359 ×8); founding 0, agency 0, "disposition pending" 0, "fresh cut pending" 0, "motion study" 0. Film masters unchanged (SHA-256 re-verified: scroll e5abfeb0…, WebP f44620be…, commercial 4d5c9e62…). Curtain still coupled: scrub 0.376/3.76 s and 0.631/6.29 s; Play advances with curtain tracking (t 2.88→4.09, curtain 0.288→0.408); Pause frozen; Replay resets (0.045) and re-opens (0.247); ES toggle green (curtain title "La cortina de diamante", work captions + alts swap both ways); reduced motion curtain 1.000; no-JS panels none, WebP 720 px shown; zero console errors. 390px: scrollWidth 390, stage 350 at left 20, curtain opens on scrub (0.446/4.46 s). Stills viewed: `captures/tiles-desktop.png` (all three tiles read — desktop frame + phone inset + caption), `captures/tiles-390.png` (A Five tile clean at 390).
- **Integration handoff (for the parent):** when the samples pull lands, send verified paths + sizes + SHAs for the seven files; the integration pass fills each entry's `src`, flips `status` to `"ready"`, and confirms the A/B/C filenames against the `file` field. Nothing else to wire. NOT pushed — the coordinator pushes after the sample/capture files land.
