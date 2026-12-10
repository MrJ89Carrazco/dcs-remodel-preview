/* DCS Phase 1 — scroll journey, mouse-reactive depth, EN/ES toggle.
   Motion contract (design-direction-10x.md §5): plays once, rest, replay explicit;
   pause stops film and all secondary movement; reduced motion = static equivalent;
   no scroll hijack, no pinned wait, no pointer-only narrative. */
"use strict";

/* no-JS fallback: <html> starts as class="no-js" (index.html); JS swaps it so the
   .no-js rules (e.g. the H1 reveal fallback) stop applying once JS is running.
   The estimator inputs start disabled in HTML (they need JS to compute a tier);
   enable them now that JS is running. */
document.documentElement.classList.replace("no-js", "js");
document.querySelectorAll("#estimator input").forEach(function (el) { el.disabled = false; });

/* ---------- pure helpers (node-testable) ---------- */
function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
/* scroll progress of an element through the viewport: 0 at first sight, 1 when past */
function progressOf(rectTop, rectHeight, viewportH) {
  return clamp((viewportH - rectTop) / (viewportH + rectHeight), 0, 1);
}
/* beat index 1..5 from sequence progress */
function beatFor(progress) { return clamp(1 + Math.floor(progress * 5), 1, 5); }
/* estimator tier pick (plan item 5): >15 pages is custom; any automation is
   Site + Automation; 9+ pages or 3+ extras is Growth; else Starter. */
function estPick(pages, feats, auto) {
  if (pages > 15) return "custom";
  if (auto !== "none") return "automation";
  if (pages >= 9 || feats >= 3) return "growth";
  return "starter";
}

/* ---------- i18n ---------- */
var I18N = {
  en: {
    "skip": "Skip to content",
    "nav.work": "Work", "nav.menu": "Menu", "nav.start": "Start",
    "cta.start": "Start Your Project Today", "cta.offers": "See entry offers",
    "hero.eyebrow": "Digital Consulting Studios · Wasilla, Alaska",
    "hero.h1a": "Websites built to a", "hero.h1b": "royal standard.",
    "hero.band-a": "Websites", "hero.band-b": "Automation & Systems", "hero.band-c": "Content & Video",
    "hero.sub": "One studio for your website, automation, advertising and film — built for Alaska's trade and tourism businesses, with every price on the table and proof you can open and judge yourself. That means AI assistants, missed-call text-back, UGC and faceless video.",
    "hero.scroll": "Scroll — the curtain opens on the film.",
    "hero.proof": "Live proof, in the first scroll:",
    "curtain.title": "The Diamond Curtain",
    "commercial.eyebrow": "The commercial",
    "commercial.h": "The film is the page.",
    "commercial.note": "Our scroll-driven commercial plays as you move through this site — three beats: the website, the film, the presence. The full commercial plays in the frame below, with voiceover in your language.",
    "commercial.caption": "Watch a Homepage Get Built. Scroll to open the curtain; Play to watch it straight through.",
    "commercial.caption-more": "Automation demo and video samples below.",
    "commercial.play": "Play the film", "commercial.replay": "Replay",
    "commercial.pause": "Pause", "commercial.resume": "Resume",
    "commercial.full-h": "The full menu — 46 seconds.",
    "commercial.full-note": "Six beats and an end card — the whole menu, no prices. With voiceover, in English and Spanish.",
    "commercial.full-cap": "Plays in place, with voiceover.",
    "samples.eyebrow": "Watch what we make",
    "samples.h": "Examples and ad examples — labeled as what they are.",
    "samples.lead": "Fresh cuts are produced in-house and land in these frames as they are finished. Each sample sits beside its price and a route to start. Nothing here is dressed up as client work it is not.",
    "samples.m-tag": "Scroll film · Plays",
    "samples.m-h": "Watch a homepage get built.",
    "samples.m-price": "Scroll film · plays in the hero above",
    "samples.m-p": "The scroll film — the hero above.",
    "samples.m-d": "The scroll-hero film in the hero above — a blank page assembles the hero, three service blocks and the call button, as you scroll.",
    "samples.m-play": "Play the film",
    "samples.call": "Book a free intro call",
    "samples.a-en-h": "Sample A — UGC, trades (English)", "samples.a-en-d": "One vertical video, one hook, burned-in captions. Real-person style, made for trades and tourism.", "samples.a-en-p": "UGC video · from $150",
    "samples.a-es-h": "Sample A — UGC, trades (Spanish)", "samples.a-es-d": "One vertical video, one hook, burned-in captions. Real-person style, made for trades and tourism.", "samples.a-es-p": "UGC video · from $150",
    "samples.b-en-h": "Sample B — Faceless hook (English)", "samples.b-en-d": "One short video, no on-camera talent needed. The hook that stops the scroll.", "samples.b-en-p": "Faceless video · from $60",
    "samples.b-es-h": "Sample B — Faceless hook (Spanish)", "samples.b-es-d": "One short video, no on-camera talent needed. The hook that stops the scroll.", "samples.b-es-p": "Faceless video · from $60",
    "samples.c-en-h": "Sample C — Before-and-after showcase (English)", "samples.c-en-d": "The redesign story in eight seconds, with voiceover — a page that says nothing, or a site that sells the work. A real build, live today.", "samples.c-en-p": "Showcase video · see video tiers",
    "samples.c-es-h": "Sample C — Before-and-after showcase (Spanish)", "samples.c-es-d": "The redesign story in eight seconds, with voiceover — a page that says nothing, or a site that sells the work. A real build, live today.", "samples.c-es-p": "Showcase video · see video tiers",
    "samples.commercial-h": "Full-menu commercial — with voiceover", "samples.commercial-d": "The full-menu commercial — six beats and an end card, 46 seconds, with voiceover in your language.", "samples.commercial-p": "Full-menu commercial · with voiceover",
    "work.eyebrow": "Selected work", "work.h": "Sites we’ve built.",
    "work.lead": "Openable work — every tile below is a live site you can visit. No stock imagery.",
    "work.denali": "Home builder · Built by Digital Consulting Studios",
    "work.afive": "Drywall contractor · Wasilla & Anchorage",
    "work.bl": "Lash & wax studio · Wasilla",
    "work.tor": "Built by Digital Consulting Studios",
    "work.demo": "Demo homepage · Built by Digital Consulting Studios",
    "work.visit": "Visit the live site",
    "work.denali-cap": "Denali Quality Homes homepage — desktop and phone captures, December 2026.",
    "work.denali-alt": "Denali Quality Homes homepage on a desktop screen",
    "work.denali-phone-alt": "Denali Quality Homes homepage on a phone screen",
    "work.afive-cap": "A Five Drywall homepage — desktop and phone captures, December 2026.",
    "work.afive-alt": "A Five Drywall homepage on a desktop screen",
    "work.afive-phone-alt": "A Five Drywall homepage on a phone screen",
    "work.bl-cap": "Beauty Luxe AK homepage — desktop and phone captures, December 2026.",
    "work.bl-alt": "Beauty Luxe AK homepage on a desktop screen",
    "work.bl-phone-alt": "Beauty Luxe AK homepage on a phone screen",
    "est.eyebrow": "Scope estimator",
    "est.h": "Build your scope. Land on your price.",
    "est.lead": "Answer three questions. The estimator places you on the published tier — the same price you see on the menu above. The estimate is the quote's first draft, not a teaser.",
    "est.pages-l": "How many pages?",
    "est.pages-h": "Count every page a visitor can open — home, services, contact, and each town or service page.",
    "est.feat-l": "What else does it need?",
    "est.f-booking": "Online booking", "est.f-gbp": "Google Business Profile", "est.f-email": "Email marketing", "est.f-seo": "Local SEO pages", "est.f-review": "Review management",
    "est.auto-l": "What should run itself?",
    "est.a-none": "Nothing — I answer every call myself", "est.a-textback": "Missed-call text-back", "est.a-assistant": "AI assistant on the site", "est.a-phone": "AI Phone Agent",
    "est.your-tier": "Your tier",
    "est.t-starter": "Starter Site", "est.t-growth": "Growth Site", "est.t-auto": "Site + Automation", "est.t-custom": "Custom",
    "est.feats-and": " and {n} extras",
    "est.why-starter": "{pages} pages{feats} — the Starter Site covers it.",
    "est.why-growth": "{pages} pages{feats} — the Growth Site fits, with room to grow.",
    "est.why-auto": "Automation is part of the build — Site + Automation bundles the site and the stack in one price.",
    "est.why-custom": "{pages} pages is a custom scope — priced from $7,500 after a free scoping call.",
    "est.addons-l": "Selected add-ons, priced separately:",
    "est.note": "The tier price is the price on the menu. Add-ons are priced separately and listed above — the estimate never adds them into one number, because scope is confirmed on the call.",
    "menu.eyebrow": "The full menu", "menu.h": "One price per line.",
    "menu.lead": "Every service DCS sells, with its price. No hourly billing, no surprise invoices. You approve scope and price before work starts. 50% to begin, 50% on delivery. You own everything at launch.",
    "menu.websites": "Websites",
    "menu.w1": "Starter Site", "menu.w2": "Growth Site", "menu.w3": "Site + Automation",
    "menu.w4": "Custom Website", "menu.w5": "Landing Page", "menu.w6": "Homepage Mockup",
"menu.call": "Book a free intro call",
    "menu.ads": "Advertising", "menu.a1": "Ads setup", "menu.a2": "Ads management", "menu.a3": "Ads video",
    "menu.video": "Video", "menu.v1": "UGC Video", "menu.vfaceless": "Faceless Video",
    "menu.ai": "AI & automation", "menu.ai1": "AI Assistants", "menu.ai2": "Missed-Call Text-Back", "menu.ai3": "AI Phone Agent", "menu.inv": "Invoice Processing",
    "menu.content": "Content & design", "menu.c1": "Monthly Content Pack", "menu.c2": "Design Pack", "menu.c3": "Branded Jingle",
    "menu.care": "Care plans", "menu.care1": "Care", "menu.care2": "Growth Care", "menu.care3": "Systems Care",
    "menu.care-note": "Hosting, security, edits and monitoring. Every project includes 30 days free; paid Care starts only if you opt in. One email cancels. Care $179 · Growth $479 · Systems $1,079.",
    "menu.entry": "Entry offers",
    "menu.e1h": "Homepage Mockup", "menu.e1d": "Design files of your new homepage — not a built website. One revision round included. Not a credit toward a build.",
    "price.care1": "$179/mo", "price.care2": "$479/mo", "price.care3": "$1,079/mo",
    "price.inv": "$600 setup + from $200/mo", "price.c1": "$599/mo", "price.a2": "$750/mo", "price.a3": "$800/mo",
    "price.w4": "from $7,500", "price.gbp-addon": "Setup $300 · Management from $119/mo", "price.seo-addon": "from $179/page", "price.email-addon": "Setup $360 · Monthly from $239/mo",
    "price.a2-addon": "from $479/mo", "price.a3-addon": "from $119/mo", "price.a6-addon": "from $119/mo", "price.a7-addon": "from $359", "price.a8-addon": "from $119/round",
    "est.px-gbp": "$300 setup", "est.px-email": "$360 setup", "est.px-seo": "from $179/page", "est.px-review": "from $119/mo",
    "footer.rights": "© 2026 Digital Consulting Studios. All rights reserved.",
    "menu.pay": "Pay $60",
    "menu.e2h": "UGC video — 30 seconds or less", "menu.e2d": "One vertical video, one hook, burned-in captions included.",
    "menu.pay2": "Pay $150",
    "menu.e3h": "Faceless video — 30 seconds or less", "menu.e3d": "One short video, no on-camera talent needed.",
    "menu.pay3": "Pay $60",
    "how.eyebrow": "Proof, not promises", "how.h": "How this site works.",
    "how.lead": "The film above is scroll-driven motion built in the browser — no stock video. The menu is priced line by line. Schema markup lets search engines read every fact on this page. The form below delivers to a real inbox.",
    "how.reviews": "Google reviews",
    "how.reviews-none": "None yet.",
    "start.eyebrow": "Start here", "start.h": "Tell us what you need built.",
    "start.lead": "Every real inquiry gets a reply within one business day: a quote, a question, or an honest “we're not the right studio for this.” Not sure yet? Ask for the free homepage teardown — a short written audit of what a visitor sees in the first six seconds, and what to fix first.",
    "start.call": "Call (907) 414-7574", "start.text": "Text us",
    "start.terms": "Fixed price agreed up front. 50% to start, 50% on delivery. Full ownership handed over at launch. Monday–Friday, 9:00–18:00 AKST.",
    "form.name": "Your name", "form.email": "Email", "form.phone": "Phone (optional)",
    "form.service": "What do you need?",
    "form.s1": "A website",
    "form.budget": "Budget range", "form.b5": "Not sure yet",
    "form.msg": "Tell us about the project",
    "form.msgph": "What’s the business, and what’s not working right now?",
    "form.send": "Start Your Project Today",
    "footer.hours": "Monday–Friday, 9:00–18:00 AKST",
    "footer.colophon": "Built by the studio, on the studio's own standard.",
    "proof.eyebrow": "Proof, first", "proof.h": "Built, shipped, live. Open them and judge.",
    "proof.lead": "No claims we cannot show you. Every case below is a real build with a live link — the problem it solved, and what was built.",
    "proof.labels-h": "Honest labels, on purpose.",
    "proof.labels-p": "Named testimonials are sourced from owners and shown only with the owner's approval — none is shown until then. Google reviews: none yet. Our review engine is armed and the first asks go out on delivered work. Until reviews exist, the live builds above carry the proof.",
    "proof.afive-sub": "Drywall contractor · Wasilla & Anchorage",
    "proof.problem": "Problem:", "proof.built": "Built:",
    "proof.afive-p": "an established crew with no web presence — every lead came by word of mouth, and nothing showed up in search.",
    "proof.afive-b": "full marketing site with services, project gallery and FAQ, click-to-call in the header, a free-estimate banner, and a complete English/Spanish translation for the valley's bilingual customer base.",
    "proof.bl-sub": "Lash & wax studio · Wasilla",
    "proof.bl-p": "a licensed lash and wax artist with no website — her work was hard to find for anyone searching.",
    "proof.bl-b": "a studio site with an animated service menu, before-and-after gallery, and Book Now buttons wired straight into her existing GlossGenius booking — no workflow change for her.",
    "proof.bl-visit": "Visit beautyluxeak.com",
    "proof.tag": "Client build · Live",
    "proof.does": "What it does:",
    "proof.afive-d": "Turns search into calls — click-to-call in the header, a free-estimate banner, and the full site in English and Spanish.",
    "proof.bl-d": "Clients book straight into her existing GlossGenius system — no workflow change for her.",
    "proof.denali-sub": "Home builder · Mat-Su, Alaska",
    "proof.denali-p": "a builder whose finished homes deserved a showcase equal to the work — photos, film and a name buyers could find.",
    "proof.denali-b": "a builder's site with a build film on the homepage, a ten-photo gallery of real houses, the builder's own section, and tap-to-call throughout.",
    "proof.denali-d": "The site is the builder's own front door — buyers reach the builder, not a listing site.",
    "proof.denali-link": "Visit denaliqualityhomes.com",
    "proof.reviews": "Google reviews: none yet. See how this site works.",
    "feed.eyebrow": "Latest from the studio",
    "feed.h": "A pulse, dated.",
    "feed.e1-d": "Dec 2026",
    "feed.e1-h": "Our own house, rebuilt.",
    "feed.e1-p": "The DCS site itself: cinematic design system, one price per line, full English/Spanish parity — the standard we sell, on our own door.",
    "feed.e1-l": "See the preview",
    "feed.e2-d": "Dec 2026",
    "feed.e2-h": "A Five Drywall.",
    "feed.e2-p": "Site live on its own domain — afivedrywall.com — with bilingual pages and tap-to-call throughout.",
    "feed.e3-d": "Nov 2026",
    "feed.e3-h": "Denali Quality Homes.",
    "feed.e3-p": "Build film live on the homepage, over a gallery of real houses.",
    "feed.e4-d": "Nov 2026",
    "feed.e4-h": "True Owner Recovery.",
    "feed.e4-p": "23 videos published on the education channel we produce.",
    "teardown.eyebrow": "Free first step", "teardown.h": "A free homepage teardown.",
    "teardown.lead": "Before you spend anything: a short written audit of your current homepage — what a visitor sees in the first six seconds, what to fix first, and what it would cost to fix. Free, no commitment, no sales sequence after it.",
    "teardown.l1": "First impression — what a visitor understands in six seconds, and what they miss.",
    "teardown.l2": "Headline and call-to-action — do they say what you do and what to do next?",
    "teardown.l3": "Phone experience — can a visitor tap to call, and does the page hold up on a phone?",
    "teardown.l4": "Search basics — can Google and the AI search tools read what you sell and where you are?",
    "teardown.l5": "The fix list, in order — what to change first, and the price to change it.",
    "teardown.ends": "The teardown ends at the $60 Homepage Mockup — the paid next step, if you want to see the new homepage designed before you build it.",
    "teardown.cta": "Get my free teardown", "teardown.mockup": "See the $60 mockup",
    "gallery.eyebrow": "Before / after", "gallery.h": "See the difference a mockup makes",
    "gallery.lead": "A Homepage Mockup is the design of your new homepage — your services, your photos, tap-to-call — drawn before anything is built. These frames are labeled concepts; real before-and-after captures land with client approval.",
    "gallery.before": "Before — concept", "gallery.after": "After — concept",
    "gallery.b1": "A homepage that lists services in a wall of text. No call button above the fold. Visitors leave to call a competitor.",
    "gallery.a1": "The same business, redesigned: a headline that says what you do, tap-to-call in the header, services and photos in order.",
    "gallery.b2": "A booking page buried three taps deep. Customers give up and call — or don't.",
    "gallery.a2": "Booking on the first screen, wired into the system the business already uses. No workflow change.",
    "gallery.b3": "A site that looks the same on a phone as on a desk — squeezed, slow, and hard to read.",
    "gallery.a3": "Built phone-first: one column, thumb-sized targets, the phone number always one tap away.",
    "gallery.g1h": "Trade business homepage", "gallery.g2h": "Service business homepage", "gallery.g3h": "Phone-first homepage",
    "gallery.note": "Design files of your new homepage — not a built website. One revision round included. Not a credit toward a build.",
    "work.afive-case": "Full marketing site with services, project gallery and FAQ, click-to-call in the header, a free-estimate banner, and a complete English/Spanish translation.",
    "work.eog": "Browser game · in-house R&D — a technical proving ground, not a client build. A playable browser strategy game, self-contained static build with an in-house art pipeline. Shown here as systems proof: the same team that builds client sites builds its own systems.",
    "work.tag-client": "Client build",
    "work.tag-demo": "Demo homepage",
    "how.systems-tag": "In-house system",
    "work.eog-play": "Play the free demo",
    "services.eyebrow": "What we do", "services.h": "Three houses. One studio. Every price on the table.",
    "services.lead": "Every service is scoped and priced on its own line. Fixed price agreed up front — 50% to begin, 50% on delivery — and you own everything at launch.",
    "services.h01": "House 01 — Websites", "services.h02": "House 02 — Automation & Systems", "services.h03": "House 03 — Content & Video",
    "services.p01": "Fast, phone-first sites, service-area pages, and Google Business Profile.",
    "services.p02": "The repetitive work, handled: missed-call text-back, AI assistants and phone agents, lead follow-up, invoice processing, review requests.",
    "services.p03": "Vertical UGC-style ads, faceless product videos, monthly content, design and a branded jingle — production that makes the phone ring.",
    "services.l01": "Full website pricing", "services.l02": "Full automation pricing", "services.l02b": "See it on our own funnel",
    "services.c1h": "Websites & Presence",
    "services.c1p": "Fast, phone-first sites, service-area pages, and Google Business Profile.",
    "services.c1p2": "Also: automations for the repetitive work — lead follow-up, missed-call text-back, reporting — plus Google Business Profile, local SEO pages, reviews and online booking.",
    "services.c1l": "Website pricing", "services.c1l2": "Care plans", "services.c1l3": "Add-ons",
    "services.c2h": "Social Media Advertising",
    "services.c2p": "Meta and Google ad campaigns, built and managed: audience targeting, ad creative, landing-page alignment, and monthly tuning with plain-English reporting on what your spend produced. Setup is itemized: Business Manager structure, Pixel + Conversions API installation, audience build, and the first creative set.",
    "services.formula": "Once monthly ad spend passes about $5,000, the monthly fee is the tier rate or 15% of total monthly ad spend, whichever is greater.",
    "services.spend": "Starter $750/mo · Video $800/mo. Once monthly ad spend passes about $5,000, the fee is the tier rate or 15% of spend, whichever is greater. You pay Meta or Google directly — DCS never holds or marks up your ad spend. No guaranteed leads, revenue or placement — ever.",
    "services.c3h": "Content & Video",
    "services.c3p": "Vertical UGC-style ads, faceless product videos, monthly content, design and a branded jingle — production that makes the phone ring.",
    "services.c3l": "Video tiers and rights",
    "services.demo-l": "Watch it answer — a missed call, answered by text.",
    "services.demo-play": "Watch it answer", "services.demo-replay": "Replay",
    "services.demo-b1": "Missed call — (907) 555-0134",
    "services.demo-b2": "Hi — this is DCS. Sorry we missed you! Want a free homepage teardown?",
    "services.demo-b3": "Yes — Tuesday 10am works.",
    "services.demo-done": "Booked — and no one picked up the phone.",
    "services.demo-note": "Demo — a scripted exchange, not a live call.",
    "services.c3s": "See the samples play",
    "video.eyebrow": "Video pricing", "video.h": "Video, tier by tier.",
    "video.lead": "Every video includes organic use plus 90 days of paid-ad use, and two revision rounds. Caps: Basic up to 30 seconds; Standard up to 60 seconds; Premium videos up to 60 seconds each (faceless Premium: up to 30 seconds each). Longer briefs step up a tier or are quoted.",
    "video.ugc": "UGC Video — Animated Character",
    "video.th-tier": "Tier", "video.th-included": "What’s included", "video.th-price": "Price",
    "video.u1": "One vertical 9:16 video up to 30 seconds, 1 hook, burned-in captions included.",
    "video.u2": "Up to 60 seconds, 2 hook variations, captions + SRT file.",
    "video.u3": "2 finished videos (or 1 video + 3 hooks), each up to 60 seconds, raw files, 1:1 + 16:9 crops.",
    "video.faceless": "Faceless Product Video",
    "video.f1": "Faceless demo, one vertical video up to 30 seconds.",
    "video.f2": "Demo + AI spokesperson, up to 60 seconds.",
    "video.f3": "Creative test pack: 2 videos, up to 30 seconds each.",
    "video.std-note": "Standard and Premium tiers: ask through the form below and we confirm scope in writing first.",
    "video.rights": "Usage rights", "video.th-rights": "Rights",
    "video.r1": "Organic use + 90 days of paid-ad use", "video.r1p": "Included in every tier",
    "video.r2": "12-month paid use", "video.r3": "Perpetual paid use (buyout)", "video.r4": "Whitelisting / Spark Ads",
    "video.bundles": "Bundles",
    "video.b1": "3-video pack — 10% off the tier price. Bundle total confirmed in writing.",
    "video.b2": "5-video pack — 15% off the tier price. Bundle total confirmed in writing.",
    "video.extras": "Extras",
    "video.e1": "Extra hook variation — $30.",
    "video.e2": "Raw footage add-on (when not included) — $40.",
    "video.e3": "Additional finished video, same brief — $100.",
    "video.e4": "Script writing (Basic) — $35.",
    "video.e5": "Extra aspect ratio — $20.",
    "video.revisions": "Two revision rounds on every website and video package; the Homepage Mockup includes one. Longer video briefs step up a tier or are quoted in writing.",
    "menu.book-pending": "Call (907) 414-7574 or text to book now.",
    "care.eyebrow": "Care plans", "care.h": "Care, only if you opt in.",
    "care.lead": "Hosting, security, edits and monitoring. Every project includes 30 days free; paid Care starts only if you opt in. One email cancels. Care $179 · Growth $479 · Systems $1,079.",
    "care.th-plan": "Plan", "care.th-included": "What’s included", "care.th-price": "Price",
    "care.c1": "Hosting management + SSL · Security patches, backups & bug fixes · Uptime monitoring & issue response · Up to 1 hr of content edits · Monthly health report",
    "care.c2": "Everything in Care · Up to 4 hrs of changes · Monthly performance & SEO review call · Review-request monitoring · Quarterly content refresh",
    "care.c3": "Everything in Growth · Automation monitoring & tuning · Up to 10 hrs build time · Priority same-day response · Quarterly strategy review",
    "care.cadence": "The cadence: a health report every month, a 30-minute review call every quarter, a full audit every year.",
    "care.note": "No paid Care plan is preselected. The free first 30 days end without any charge unless you choose a plan. One email cancels a plan.",
    "care.cta": "Ask about Care plans",
    "addons.eyebrow": "Growth & marketing add-ons", "addons.h": "Add-ons, priced one by one.",
    "addons.lead": "Monthly add-ons that stack on any care plan — or run standalone on a site we built. Simple pricing, no long contracts, cancel with one email. Prices below are the prices, shown beside each add-on.",
    "addons.a1h": "Google Business Profile",
    "addons.a1d": "Setup or cleanup of your profile — categories, photos, services, service area — then monthly posts, Q&A and updates; profile details are maintained; rankings vary.",
    "addons.a2h": "Social Media Management",
    "addons.a2d": "Content created, scheduled and posted for you, with comments and messages answered in your brand’s voice. You approve before anything goes out.",
    "addons.a3h": "Review Management",
    "addons.a3d": "Every new review monitored across Google and Facebook, with professional responses drafted for your approval — plus a steady flow of new review requests.",
    "addons.a4h": "Local SEO Content Pages",
    "addons.a4d": "Service and service-area pages built for local search: real local copy, schema markup, internal links — written for the “near me” searches customers actually make. Rankings vary.",
    "addons.a5h": "Email Marketing",
    "addons.a5d": "Newsletter and follow-up email setup on a list you own — templates, signup forms, and a monthly send that keeps past customers coming back.",
    "addons.a6h": "Analytics & Reporting",
    "addons.a6d": "Call tracking, form tracking and a plain-English monthly marketing report: where the leads came from, what they cost, and what to do next.",
    "addons.a7h": "Online Booking",
    "addons.a7d": "A booking or scheduling system wired into your site — customers pick a slot, the job lands on your calendar, and reminders go out automatically.",
    "addons.a8h": "Site & Photo Refresh",
    "addons.a8d": "Menus, price lists, seasonal offers and new photos updated in one pass — so the site always matches what the business actually sells.",
    "addons.note": "Social media advertising is priced in the advertising panel above. Ad spend is always paid by you directly to the platform.",
    "process.eyebrow": "How it works", "process.h": "Four steps. No mystery.",
    "process.s1h": "Free scoping call", "process.s1d": "20 minutes. We ask what the business actually needs and say straight away if we’re not the right fit.",
    "process.s2h": "Fixed quote", "process.s2d": "Written scope, fixed price, delivery date — approved before any work starts.",
    "process.s3h": "We build it", "process.s3d": "Progress on a real URL, not in status meetings. Questions answered same day.",
    "process.s4h": "Launch + care", "process.s4d": "It goes live, you get documentation and every credential, and the care plan keeps it healthy.",
    "faq.eyebrow": "Straight answers", "faq.h": "Questions we get asked",
    "faq.q1": "How can a small studio deliver this?",
    "faq.a1": "Years of building our own products means the repetitive parts of a web build are already solved — our testing, deployment and QA tooling is written and battle-tested. We spend our time on the parts specific to your business, not reinventing the plumbing. Every client-facing deliverable is reviewed and approved by a person before it ships, and you always have someone to call.",
    "faq.q2": "Do I own the website?",
    "faq.a2": "Completely. You own the domain, the hosting account and the code. Every credential and the documentation are handed over at launch. We do not hold sites hostage behind a monthly fee — care plans are optional and cancellable any time.",
    "faq.q3": "What if I don’t like it?",
    "faq.a3": "The first payment covers the build to a reviewable state. If what you see doesn't match what we agreed in writing, you don't pay the second half and owe nothing further. Two rounds of revisions are included in every website and video package; the Homepage Mockup includes one revision round.",
    "faq.q4": "Why does a build cost what it costs?",
    "faq.a4": "Because it is composed of named parts, each priced: the design system (custom type, motion and film), the build itself, the automation installed inside it, bilingual parity, and the local search structure underneath. On the flagship tier those parts are listed on the menu, not bundled into a mystery number. You can remove a part and watch the price change — that is what a price composed of parts means.",
    "faq.q5": "How long does it take?",
    "faq.a5": "Starter Site: typically 1–2 weeks from approved scope. Growth Site: 2–4 weeks. Automation work depends on how many systems are involved and gets a firm date in the written quote. If a date is going to slip, you hear it from us before it does.",
    "faq.q6": "Do I have to take a care plan?",
    "faq.a6": "No. Every project includes 30 days free. After that, nothing continues and nothing is billed unless you pick a plan — paid Care starts only if you opt in. If you do pick one, cancelling is one email, any time.",
    "faq.q7": "What does one price per line mean?",
    "faq.a7": "Every service has one price, shown on the menu. The price in the written scope is the price you pay — 50% to begin, 50% on delivery. Monthly plans bill at the shown rate and cancel with one email, any time.",
    "how.h1": "The page you’re standing on",
    "how.p1": "This site is the demo of what DCS builds: scroll-driven motion, mouse-reactive depth, and a priced menu — all in the browser, all in one page, all readable by search engines underneath the motion.",
    "how.h2": "This site runs what we sell",
    "how.p2": "Automation is our open lane — no Alaska competitor leads with it. So the case study is our own funnel: missed calls to our number get an automatic text-back, every delivery triggers a review request, and every fact on this page also exists as structured data Google and the AI search tools can read and cite.",
    "how.h3": "Structured for search",
    "how.p3": "Every fact on this page — business, prices, hours, service area, answers — also exists as structured data (schema markup) and in a machine-readable summary, so Google and the AI search tools can read it and cite it accurately.",
    "how.engine-h": "How the review engine works",
    "how.engine-p": "The review engine runs from launch: the ask goes out on day 3 after a delivery, a nudge on day 10, a final ask on day 30. Reviews land on this page as they arrive — nothing is shown until it is real.",
    "how.towns": "We serve Wasilla, Palmer, Anchorage, Eagle River and the Mat-Su Borough — and Alaska's white-space towns, where a strong site has the field nearly to itself. Every town page carries the same film, estimator and production value as this one.",
    "form.s2": "AI Assistant", "form.s3": "Missed-Call Text-Back", "form.s4": "AI Phone Agent",
    "form.s5": "Automation / AI systems", "form.s6": "Content system", "form.s7": "Video / content",
    "form.s8": "Advertising", "form.s9": "The free homepage teardown", "form.s10": "Not sure yet",
    "form.warn": "Do not include passwords, payment-card numbers or sensitive identity documents. No newsletter, no automated sales sequence — a person replies.",
    "form.turnstile": "Security check loads here.",
    "form.nonews": "No newsletter, no automated sales sequence. “Not sure yet” is a perfectly good answer on budget.",
    "form.sent-ok": "Brief received — we’ll reply within one business day.",
    "form.sent-err": "The quote endpoint isn’t live in this preview — call (907) 414-7574 or text instead.",
    "footer.home": "Home", "footer.links": "Links", "footer.privacy": "Privacy", "footer.terms": "Terms",
    "stage.beat": "Beat {n} of 5",
    "stage.c1t": "Website", "stage.c1s": "One studio. Every surface.",
    "stage.c2t": "Vertical creative", "stage.c2s": "UGC · Faceless · Ads",
    "stage.c3t": "Presence", "stage.c3s": "Wasilla · Palmer · Anchorage",
    "stage.c4t": "Automation", "stage.c4s": "Answers, texts back, books.",
    "stage.c5t": "Launch", "stage.c5s": "Live, owned, cared for."
  },
  es: {
    "skip": "Saltar al contenido",
    "nav.work": "Trabajos", "nav.menu": "Menú", "nav.start": "Empezar",
    "cta.start": "Comience su proyecto hoy", "cta.offers": "Ver ofertas iniciales",
    "hero.eyebrow": "Digital Consulting Studios · Wasilla, Alaska",
    "hero.h1a": "Sitios web construidos con", "hero.h1b": "estándar real.",
    "hero.band-a": "Sitios web", "hero.band-b": "Automatización y sistemas", "hero.band-c": "Contenido y video",
    "hero.sub": "Un solo estudio para su sitio web, automatización, publicidad y video — creado para negocios de oficios y turismo de Alaska, con cada precio a la vista y pruebas que usted puede abrir y juzgar. Eso significa asistentes de IA, respuesta a llamadas perdidas, video UGC y video sin rostro.",
    "hero.scroll": "Desliza: la cortina se abre sobre la película.",
    "hero.proof": "Prueba en vivo, en el primer desplazamiento:",
    "curtain.title": "La cortina de diamante",
    "commercial.eyebrow": "El comercial",
    "commercial.h": "El video es la página.",
    "commercial.note": "Nuestro comercial se reproduce al avanzar por este sitio, en tres actos: el sitio web, el video, la presencia. El comercial completo se reproduce en el marco de abajo, con voz en off en su idioma.",
    "commercial.caption": "Mira cómo se construye una página. Desliza para abrir la cortina; Reproducir para verla de principio a fin.",
    "commercial.caption-more": "Demostración de automatización y muestras de video más abajo.",
    "commercial.play": "Reproducir la película", "commercial.replay": "Repetir",
    "commercial.pause": "Pausa", "commercial.resume": "Continuar",
    "commercial.full-h": "El menú completo — 46 segundos.",
    "commercial.full-note": "Seis actos y una tarjeta final: todo el menú, sin precios. Con voz en off, en inglés y español.",
    "commercial.full-cap": "Se reproduce aquí, con voz en off.",
    "samples.eyebrow": "Vea lo que hacemos",
    "samples.h": "Ejemplos y ejemplos de anuncios, etiquetados como lo que son.",
    "samples.lead": "Las piezas nuevas se producen en casa y ocupan estos marcos al terminarse. Cada muestra va junto a su precio y una ruta para comenzar. Nada aquí se disfraza de trabajo de cliente que no es.",
    "samples.m-tag": "Película del inicio · Reproduce",
    "samples.m-h": "Mira cómo se construye una página.",
    "samples.m-price": "Película del inicio · se reproduce en el inicio",
    "samples.m-p": "La película del inicio.",
    "samples.m-d": "La película del inicio: una página en blanco arma el héroe, tres bloques de servicios y el botón de llamada, mientras usted se desplaza.",
    "samples.m-play": "Reproducir la película",
    "samples.call": "Agende una llamada introductoria gratuita",
    "samples.a-en-h": "Muestra A — UGC, oficios (inglés)", "samples.a-en-d": "Un video vertical, un gancho, subtítulos integrados. Estilo persona real, hecho para oficios y turismo.", "samples.a-en-p": "Video UGC · desde $150",
    "samples.a-es-h": "Muestra A — UGC, oficios (español)", "samples.a-es-d": "Un video vertical, un gancho, subtítulos integrados. Estilo persona real, hecho para oficios y turismo.", "samples.a-es-p": "Video UGC · desde $150",
    "samples.b-en-h": "Muestra B — Gancho sin rostro (inglés)", "samples.b-en-d": "Un video corto, sin necesidad de talento en cámara. El gancho que detiene el desplazamiento.", "samples.b-en-p": "Video sin rostro · desde $60",
    "samples.b-es-h": "Muestra B — Gancho sin rostro (español)", "samples.b-es-d": "Un video corto, sin necesidad de talento en cámara. El gancho que detiene el desplazamiento.", "samples.b-es-p": "Video sin rostro · desde $60",
    "samples.c-en-h": "Muestra C — Antes y después (inglés)", "samples.c-en-d": "La historia del rediseño en ocho segundos, con voz en off: una página que no dice nada, o un sitio que vende el trabajo. Una construcción real, en vivo hoy.", "samples.c-en-p": "Video de muestra · ver niveles de video",
    "samples.c-es-h": "Muestra C — Antes y después (español)", "samples.c-es-d": "La historia del rediseño en ocho segundos, con voz en off: una página que no dice nada, o un sitio que vende el trabajo. Una construcción real, en vivo hoy.", "samples.c-es-p": "Video de muestra · ver niveles de video",
    "samples.commercial-h": "Comercial del menú completo — con voz en off", "samples.commercial-d": "El comercial del menú completo — seis actos y una tarjeta final, 46 segundos, con voz en off en su idioma.", "samples.commercial-p": "Comercial del menú completo · con voz en off",
    "work.eyebrow": "Trabajo seleccionado", "work.h": "Sitios que hemos construido.",
    "work.lead": "Trabajo que puedes abrir: cada tarjeta de abajo es un sitio real que puedes visitar. Sin imágenes de stock.",
    "work.denali": "Constructora de viviendas · Construido por Digital Consulting Studios",
    "work.afive": "Contratista de drywall · Wasilla y Anchorage",
    "work.bl": "Estudio de pestañas y cera · Wasilla",
    "work.tor": "Construido por Digital Consulting Studios",
    "work.demo": "Página principal de demostración · Construido por Digital Consulting Studios",
    "work.visit": "Visite el sitio en vivo",
    "work.denali-cap": "Página principal de Denali Quality Homes — capturas de escritorio y teléfono, diciembre de 2026.",
    "work.denali-alt": "Página principal de Denali Quality Homes en una pantalla de escritorio",
    "work.denali-phone-alt": "Página principal de Denali Quality Homes en un teléfono",
    "work.afive-cap": "Página principal de A Five Drywall — capturas de escritorio y teléfono, diciembre de 2026.",
    "work.afive-alt": "Página principal de A Five Drywall en una pantalla de escritorio",
    "work.afive-phone-alt": "Página principal de A Five Drywall en un teléfono",
    "work.bl-cap": "Página principal de Beauty Luxe AK — capturas de escritorio y teléfono, diciembre de 2026.",
    "work.bl-alt": "Página principal de Beauty Luxe AK en una pantalla de escritorio",
    "work.bl-phone-alt": "Página principal de Beauty Luxe AK en un teléfono",
    "est.eyebrow": "Cotizador de alcance",
    "est.h": "Arme su alcance. Llegue a su precio.",
    "est.lead": "Responda tres preguntas. El cotizador lo ubica en el nivel publicado: el mismo precio del menú de arriba. La estimación es el primer borrador de su cotización, no un anzuelo.",
    "est.pages-l": "¿Cuántas páginas?",
    "est.pages-h": "Cuenta cada página que un visitante puede abrir: inicio, servicios, contacto y cada página de ciudad o servicio.",
    "est.feat-l": "¿Qué más necesita?",
    "est.f-booking": "Reserva en línea", "est.f-gbp": "Perfil de Google Business", "est.f-email": "Marketing por correo", "est.f-seo": "Páginas SEO locales", "est.f-review": "Gestión de reseñas",
    "est.auto-l": "¿Qué debería funcionar solo?",
    "est.a-none": "Nada: yo respondo cada llamada", "est.a-textback": "Respuesta a llamadas perdidas", "est.a-assistant": "Asistente de IA en el sitio", "est.a-phone": "Agente telefónico IA",
    "est.your-tier": "Su nivel",
    "est.t-starter": "Sitio Inicial", "est.t-growth": "Sitio de Crecimiento", "est.t-auto": "Sitio + Automatización", "est.t-custom": "Personalizado",
    "est.feats-and": " y {n} extras",
    "est.why-starter": "{pages} páginas{feats}: el Sitio Inicial lo cubre.",
    "est.why-growth": "{pages} páginas{feats}: el Sitio de Crecimiento encaja, con espacio para crecer.",
    "est.why-auto": "La automatización es parte de la construcción: Sitio + Automatización reúne el sitio y el sistema en un solo precio.",
    "est.why-custom": "{pages} páginas es un alcance personalizado: desde $7,500 después de una llamada gratuita de alcance.",
    "est.addons-l": "Complementos elegidos, con precio por separado:",
    "est.note": "El precio del nivel es el precio del menú. Los complementos se cobran por separado y se listan arriba: la estimación nunca los suma en un solo número, porque el alcance se confirma en la llamada.",
    "menu.eyebrow": "El menú completo", "menu.h": "Un precio por línea.",
    "menu.lead": "Cada servicio que vende DCS, con su precio. Sin facturación por hora, sin facturas sorpresa. Usted aprueba el alcance y el precio antes de empezar. 50% para comenzar, 50% a la entrega. Todo es suyo al lanzar.",
    "menu.websites": "Sitios web",
    "menu.w1": "Inicial", "menu.w2": "Crecimiento", "menu.w3": "Sitio + Automatización",
    "menu.w4": "Sitio web a medida", "menu.w5": "Página de destino", "menu.w6": "Maqueta de portada",
"menu.call": "Agende una llamada introductoria gratuita",
    "menu.ads": "Publicidad", "menu.a1": "Configuración de anuncios", "menu.a2": "Gestión de anuncios", "menu.a3": "Video de anuncios",
    "menu.video": "Video", "menu.v1": "Video UGC", "menu.vfaceless": "Video sin rostro",
    "menu.ai": "IA y automatización", "menu.ai1": "Asistentes de IA", "menu.ai2": "Respuesta a llamadas perdidas", "menu.ai3": "Agente telefónico de IA", "menu.inv": "Procesamiento de facturas",
    "menu.content": "Contenido y diseño", "menu.c1": "Paquete mensual de contenido", "menu.c2": "Paquete de diseño", "menu.c3": "Jingle de marca",
    "menu.care": "Planes de cuidado", "menu.care1": "Cuidado", "menu.care2": "Cuidado de Crecimiento", "menu.care3": "Cuidado de Sistemas",
    "menu.care-note": "Alojamiento, seguridad, ediciones y monitoreo. Cada proyecto incluye 30 días gratis; el cuidado pagado empieza solo si usted lo elige. Un correo cancela. Cuidado $179 · Crecimiento $479 · Sistemas $1,079.",
    "menu.entry": "Ofertas iniciales",
    "menu.e1h": "Maqueta de portada", "menu.e1d": "Archivos de diseño de su nueva portada; no es un sitio construido. Una ronda de revisión incluida. No es crédito hacia una construcción.",
    "price.care1": "$179/mes", "price.care2": "$479/mes", "price.care3": "$1,079/mes",
    "price.inv": "$600 de instalación + desde $200/mes", "price.c1": "$599/mes", "price.a2": "$750/mes", "price.a3": "$800/mes",
    "price.w4": "desde $7,500", "price.gbp-addon": "Instalación $300 · Gestión desde $119/mes", "price.seo-addon": "desde $179/página", "price.email-addon": "Instalación $360 · Mensual desde $239/mes",
    "price.a2-addon": "desde $479/mes", "price.a3-addon": "desde $119/mes", "price.a6-addon": "desde $119/mes", "price.a7-addon": "desde $359", "price.a8-addon": "desde $119/ronda",
    "est.px-gbp": "$300 de instalación", "est.px-email": "$360 de instalación", "est.px-seo": "desde $179/página", "est.px-review": "desde $119/mes",
    "footer.rights": "© 2026 Digital Consulting Studios. Todos los derechos reservados.",
    "menu.pay": "Pagar $60",
    "menu.e2h": "Video UGC — 30 segundos o menos", "menu.e2d": "Un video vertical, un gancho, subtítulos integrados.",
    "menu.pay2": "Pagar $150",
    "menu.e3h": "Video sin rostro — 30 segundos o menos", "menu.e3d": "Un video corto, sin talento frente a cámara.",
    "menu.pay3": "Pagar $60",
    "how.eyebrow": "Prueba, no promesas", "how.h": "Cómo funciona este sitio.",
    "how.lead": "La película de arriba es movimiento impulsado por el desplazamiento, construido en el navegador — sin video de stock. El menú tiene precio línea por línea. El marcado de esquema permite que los buscadores lean cada dato de esta página. El formulario de abajo llega a un buzón real.",
    "how.reviews": "Reseñas de Google",
    "how.reviews-none": "Ninguna todavía.",
    "start.eyebrow": "Comience aquí", "start.h": "Cuéntenos qué necesita construir.",
    "start.lead": "Cada consulta real recibe respuesta en un día hábil: una cotización, una pregunta o un honesto «no somos el estudio adecuado para esto». ¿Aún no está seguro? Pida la revisión gratuita de su portada: una auditoría escrita y breve de lo que un visitante ve en los primeros seis segundos y qué corregir primero.",
    "start.call": "Llamar (907) 414-7574", "start.text": "Escríbenos",
    "start.terms": "Precio fijo acordado por adelantado. 50% al inicio, 50% a la entrega. Propiedad total entregada al lanzar. Lunes a viernes, 9:00–18:00 AKST.",
    "form.name": "Su nombre", "form.email": "Correo", "form.phone": "Teléfono (opcional)",
    "form.service": "¿Qué necesita?",
    "form.s1": "Un sitio web",
    "form.budget": "Rango de presupuesto", "form.b5": "Aún no lo sé",
    "form.msg": "Cuéntenos del proyecto",
    "form.msgph": "¿Cuál es el negocio y qué no está funcionando ahora?",
    "form.send": "Comience su proyecto hoy",
    "footer.hours": "Lunes a viernes, 9:00–18:00 AKST",
    "footer.colophon": "Construido por el estudio, con el estándar del propio estudio.",
    "proof.eyebrow": "La prueba, primero", "proof.h": "Construido, entregado, en vivo. Ábralos y juzgue.",
    "proof.lead": "Nada que no podamos mostrarle. Cada caso es un trabajo real con enlace en vivo: el problema que resolvió y lo que se construyó.",
    "proof.labels-h": "Etiquetas honestas, a propósito.",
    "proof.labels-p": "Los testimonios con nombre se obtienen de los dueños y se muestran solo con su aprobación; ninguno se muestra hasta entonces. Reseñas de Google: ninguna todavía. Nuestro motor de reseñas está activo y las primeras solicitudes salen con el trabajo entregado. Mientras tanto, la prueba la llevan los sitios en vivo de arriba.",
    "proof.afive-sub": "Contratista de drywall · Wasilla y Anchorage",
    "proof.problem": "Problema:", "proof.built": "Construido:",
    "proof.afive-p": "un equipo establecido sin presencia web: cada cliente llegaba por recomendación y nada aparecía en las búsquedas.",
    "proof.afive-b": "sitio completo de marketing con servicios, galería de proyectos y preguntas frecuentes, llamada con un toque en el encabezado, banner de cotización gratuita y traducción completa inglés/español para la clientela bilingüe del valle.",
    "proof.bl-sub": "Estudio de pestañas y depilación · Wasilla",
    "proof.bl-p": "una artista licenciada de pestañas y depilación sin sitio web: su trabajo era difícil de encontrar para quien buscaba.",
    "proof.bl-b": "un sitio de estudio con menú de servicios animado, galería de antes y después, y botones de reserva conectados directamente a su sistema GlossGenius de siempre, sin cambiar su forma de trabajar.",
    "proof.bl-visit": "Visitar beautyluxeak.com",
    "proof.tag": "Trabajo de cliente · En vivo",
    "proof.does": "Qué hace:",
    "proof.afive-d": "Convierte las búsquedas en llamadas: llamada con un toque en el encabezado, un banner de presupuesto gratuito y el sitio completo en inglés y español.",
    "proof.bl-d": "Sus clientes reservan directamente en su sistema GlossGenius, sin cambiar su forma de trabajar.",
    "proof.denali-sub": "Constructor de casas · Mat-Su, Alaska",
    "proof.denali-p": "un constructor cuyas casas terminadas merecían una vitrina a la altura del trabajo: fotos, video y un nombre que los compradores pudieran encontrar.",
    "proof.denali-b": "un sitio para el constructor con un video de obra en la portada, una galería de diez fotos de casas reales, la sección del propio constructor y llamada con un toque en todo el sitio.",
    "proof.denali-d": "El sitio es la puerta principal de la constructora: los compradores llegan a la constructora, no a un sitio de anuncios.",
    "proof.denali-link": "Visitar denaliqualityhomes.com",
    "proof.reviews": "Reseñas de Google: ninguna todavía. Mira cómo funciona este sitio.",
    "feed.eyebrow": "Lo último del estudio",
    "feed.h": "Un pulso, con fecha.",
    "feed.e1-d": "Dic 2026",
    "feed.e1-h": "Nuestra propia casa, reconstruida.",
    "feed.e1-p": "El propio sitio de DCS: sistema de diseño cinematográfico, un precio por línea, paridad completa inglés/español: el estándar que vendemos, en nuestra propia puerta.",
    "feed.e1-l": "Ver la vista previa",
    "feed.e2-d": "Dic 2026",
    "feed.e2-h": "A Five Drywall.",
    "feed.e2-p": "Sitio en vivo en su propio dominio, afivedrywall.com, con páginas bilingües y llamada con un toque en todo el sitio.",
    "feed.e3-d": "Nov 2026",
    "feed.e3-h": "Denali Quality Homes.",
    "feed.e3-p": "Video de obra en vivo en la portada, sobre una galería de casas reales.",
    "feed.e4-d": "Nov 2026",
    "feed.e4-h": "True Owner Recovery.",
    "feed.e4-p": "23 videos publicados en el canal educativo que producimos.",
    "teardown.eyebrow": "Primer paso gratis", "teardown.h": "Una revisión gratuita de su página principal.",
    "teardown.lead": "Antes de gastar nada: una auditoría escrita y corta de su página principal actual — lo que un visitante ve en los primeros seis segundos, qué corregir primero y cuánto costaría corregirlo. Gratis, sin compromiso ni presiones de venta después.",
    "teardown.l1": "Primera impresión — lo que un visitante entiende en seis segundos y lo que se pierde.",
    "teardown.l2": "Titular y llamada a la acción — ¿dicen lo que usted hace y qué hacer después?",
    "teardown.l3": "Experiencia en el teléfono — ¿puede un visitante llamar con un toque y la página se sostiene en un teléfono?",
    "teardown.l4": "Búsqueda básica — ¿pueden Google y las herramientas de búsqueda de IA leer lo que vendes y dónde estás?",
    "teardown.l5": "La lista de correcciones, en orden — qué cambiar primero y el precio de cambiarlo.",
    "teardown.ends": "La revisión termina en la Maqueta de portada de $60 — el siguiente paso pagado, si usted quiere ver la nueva página diseñada antes de construirla.",
    "teardown.cta": "Quiero mi revisión gratis", "teardown.mockup": "Ver la maqueta de $60",
    "gallery.eyebrow": "Antes / después", "gallery.h": "Vea la diferencia que hace una maqueta",
    "gallery.lead": "Una maqueta de portada es el diseño de su nueva página principal — sus servicios, sus fotos, llamada con un toque — dibujado antes de construir nada. Estos marcos son conceptos etiquetados; las capturas reales de antes y después llegan con la aprobación del cliente.",
    "gallery.before": "Antes — concepto", "gallery.after": "Después — concepto",
    "gallery.b1": "Una portada que lista servicios en una pared de texto. Sin botón de llamada visible. Los visitantes se van a llamar a un competidor.",
    "gallery.a1": "El mismo negocio, rediseñado: un titular que dice lo que hace, llamada con un toque en el encabezado, servicios y fotos en orden.",
    "gallery.b2": "Una página de reservas enterrada a tres toques. Los clientes se rinden y llaman, o no.",
    "gallery.a2": "Reservas en la primera pantalla, conectadas al sistema que el negocio ya usa. Sin cambiar su forma de trabajar.",
    "gallery.b3": "Un sitio que se ve igual en el teléfono que en el escritorio: apretado, lento y difícil de leer.",
    "gallery.a3": "Pensado para el teléfono: una columna, botones al tamaño del pulgar y el número siempre a un toque.",
    "gallery.g1h": "Portada para negocio de oficios", "gallery.g2h": "Portada para negocio de servicios", "gallery.g3h": "Portada pensada para el teléfono",
    "gallery.note": "Archivos de diseño de su nueva portada; no es un sitio construido. Una ronda de revisión incluida. No es crédito hacia una construcción.",
    "work.afive-case": "Sitio completo de marketing con servicios, galería de proyectos y preguntas frecuentes, llamada con un toque en el encabezado, un banner de presupuesto gratuito y una traducción completa al inglés y español.",
    "work.eog": "Juego de navegador · I+D interno — un campo de pruebas técnico, no un trabajo para un cliente. Un juego de estrategia jugable en el navegador, construcción estática autocontenida con un flujo de arte interno. Se muestra aquí como prueba de sistemas: el mismo equipo que construye sitios para clientes construye sus propios sistemas.",
    "work.tag-client": "Trabajo de cliente",
    "work.tag-demo": "Página de demostración",
    "how.systems-tag": "Sistema interno",
    "work.eog-play": "Jugar la demo gratis",
    "services.eyebrow": "Lo que hacemos", "services.h": "Tres casas. Un estudio. Cada precio a la vista.",
    "services.lead": "Cada servicio tiene su propio alcance y precio. Precio fijo acordado por adelantado — 50% al inicio, 50% a la entrega — y usted es dueño de todo al lanzar.",
    "services.h01": "Casa 01 — Sitios web", "services.h02": "Casa 02 — Automatización y sistemas", "services.h03": "Casa 03 — Contenido y video",
    "services.p01": "Sitios rápidos pensados para el teléfono, páginas por zona de servicio y perfil de Google Business.",
    "services.p02": "El trabajo repetitivo, resuelto: respuesta automática a llamadas perdidas, asistentes de IA y agentes telefónicos, seguimiento de clientes, procesamiento de facturas y solicitudes de reseñas.",
    "services.p03": "Anuncios verticales estilo UGC, videos de producto sin rostro, contenido mensual, diseño y un jingle de marca: producción que hace sonar el teléfono.",
    "services.l01": "Precios completos de sitios web", "services.l02": "Precios completos de automatización", "services.l02b": "Míralo en nuestro propio embudo",
    "services.c1h": "Sitios web y presencia",
    "services.c1p": "Sitios rápidos pensados para el teléfono, páginas por zona de servicio y perfil de Google Business.",
    "services.c1p2": "También: automatizaciones para el trabajo repetitivo — seguimiento de clientes, respuesta por texto a llamadas perdidas, informes — además de Perfil de Negocio de Google, páginas locales de SEO, reseñas y reservas en línea.",
    "services.c1l": "Precios de sitios web", "services.c1l2": "Planes de cuidado", "services.c1l3": "Complementos",
    "services.c2h": "Publicidad en redes sociales",
    "services.c2p": "Campañas de anuncios en Meta y Google, creadas y gestionadas: público objetivo, creativos, alineación con la página de aterrizaje y ajuste mensual con informes en lenguaje sencillo sobre lo que produjo su inversión. La configuración es detallada: estructura de Business Manager, instalación de Pixel + API de conversiones, creación de público y el primer conjunto creativo.",
    "services.formula": "Cuando el gasto mensual en anuncios supera unos $5,000, la tarifa mensual es la tarifa del nivel o el 15% del gasto mensual total en anuncios, lo que sea mayor.",
    "services.spend": "Inicial $750/mes · Video $800/mes. Cuando el gasto mensual en anuncios pasa de unos $5,000, la tarifa es la del nivel o el 15% del gasto, lo que sea mayor. Usted paga directamente a Meta o Google: DCS nunca retiene ni recarga su gasto publicitario. Sin garantía de clientes, ingresos ni posiciones, nunca.",
    "services.c3h": "Contenido y video",
    "services.c3p": "Anuncios verticales estilo UGC, videos de producto sin rostro, contenido mensual, diseño y un jingle de marca: producción que hace sonar el teléfono.",
    "services.c3l": "Niveles de video y derechos",
    "services.demo-l": "Mira cómo responde: una llamada perdida, contestada por texto.",
    "services.demo-play": "Mira cómo responde", "services.demo-replay": "Repetir",
    "services.demo-b1": "Llamada perdida — (907) 555-0134",
    "services.demo-b2": "Hola — somos DCS. ¡Perdón por no contestar! ¿Quieres una revisión gratuita de tu página?",
    "services.demo-b3": "Sí — el martes a las 10 me va bien.",
    "services.demo-done": "Reservado — sin que nadie levantara el teléfono.",
    "services.demo-note": "Demo — un intercambio guionado, no una llamada real.",
    "services.c3s": "Ver las muestras en acción",
    "video.eyebrow": "Precios de video", "video.h": "Video, nivel por nivel.",
    "video.lead": "Cada video incluye uso orgánico más 90 días de uso en anuncios pagados, y dos rondas de revisión. Límites: Básico hasta 30 segundos; Estándar hasta 60 segundos; Premium hasta 60 segundos por video (Premium sin rostro: hasta 30 segundos por video). Encargos más largos suben de nivel o se cotizan.",
    "video.ugc": "Video UGC — Personaje animado",
    "video.th-tier": "Nivel", "video.th-included": "Qué incluye", "video.th-price": "Precio",
    "video.u1": "Un video vertical 9:16 de hasta 30 segundos, 1 gancho, subtítulos integrados.",
    "video.u2": "Hasta 60 segundos, 2 variaciones de gancho, subtítulos + archivo SRT.",
    "video.u3": "2 videos terminados (o 1 video + 3 ganchos), cada uno hasta 60 segundos, archivos originales, recortes 1:1 + 16:9.",
    "video.faceless": "Video de producto sin rostro",
    "video.f1": "Demostración sin rostro, un video vertical de hasta 30 segundos.",
    "video.f2": "Demostración + portavoz de IA, hasta 60 segundos.",
    "video.f3": "Paquete de prueba creativa: 2 videos, hasta 30 segundos cada uno.",
    "video.std-note": "Niveles Estándar y Premium: pregunta en el formulario de abajo y confirmamos el alcance por escrito primero.",
    "video.rights": "Derechos de uso", "video.th-rights": "Derechos",
    "video.r1": "Uso orgánico + 90 días de uso en anuncios pagados", "video.r1p": "Incluido en cada nivel",
    "video.r2": "Uso pagado por 12 meses", "video.r3": "Uso pagado perpetuo (compra total)", "video.r4": "Whitelisting / Spark Ads",
    "video.bundles": "Paquetes",
    "video.b1": "Paquete de 3 videos: 10% de descuento sobre el precio del nivel. El total del paquete se confirma por escrito.",
    "video.b2": "Paquete de 5 videos: 15% de descuento sobre el precio del nivel. El total del paquete se confirma por escrito.",
    "video.extras": "Extras",
    "video.e1": "Variación extra de gancho: $30.",
    "video.e2": "Material original adicional (cuando no está incluido): $40.",
    "video.e3": "Video terminado adicional, mismo encargo: $100.",
    "video.e4": "Escritura de guion (Básico): $35.",
    "video.e5": "Proporción adicional: $20.",
    "video.revisions": "Dos rondas de revisión en cada paquete de sitio web y video; la maqueta de portada incluye una. Los encargos de video más largos suben de nivel o se cotizan por escrito.",
    "menu.book-pending": "Llama al (907) 414-7574 o escribe para reservar.",
    "care.eyebrow": "Planes de cuidado", "care.h": "Cuidado, solo si lo eliges.",
    "care.lead": "Alojamiento, seguridad, ediciones y monitoreo. Cada proyecto incluye 30 días gratis; el cuidado pagado empieza solo si usted lo elige. Un correo cancela. Cuidado $179 · Crecimiento $479 · Sistemas $1,079.",
    "care.th-plan": "Plan", "care.th-included": "Qué incluye", "care.th-price": "Precio",
    "care.c1": "Gestión de hosting + SSL · Parches de seguridad, respaldos y corrección de errores · Monitoreo de disponibilidad y respuesta a problemas · Hasta 1 hora de ediciones de contenido · Informe mensual de salud",
    "care.c2": "Todo lo de Cuidado · Hasta 4 horas de cambios · Llamada mensual de revisión de rendimiento y SEO · Monitoreo de solicitudes de reseñas · Actualización trimestral de contenido",
    "care.c3": "Todo lo de Crecimiento · Monitoreo y ajuste de automatizaciones · Hasta 10 horas de trabajo de construcción · Respuesta prioritaria el mismo día · Revisión trimestral de estrategia",
    "care.cadence": "La cadencia: un informe de salud cada mes, una llamada de revisión de 30 minutos cada trimestre, una auditoría completa cada año.",
    "care.note": "Ningún plan de Cuidado pagado está preseleccionado. Los primeros 30 días gratis terminan sin ningún cargo a menos que elijas un plan. Un correo cancela un plan.",
    "care.cta": "Preguntar por los planes de Cuidado",
    "addons.eyebrow": "Complementos de crecimiento y marketing", "addons.h": "Complementos, con precio uno por uno.",
    "addons.lead": "Complementos mensuales que se suman a cualquier plan de cuidado, o funcionan por separado en un sitio que construimos. Precios sencillos, sin contratos largos, cancela con un correo. Los precios de abajo son los precios, junto a cada complemento.",
    "addons.a1h": "Perfil de Negocio de Google",
    "addons.a1d": "Configuración o limpieza de su perfil — categorías, fotos, servicios, zona de servicio — luego publicaciones mensuales, preguntas y respuestas y actualizaciones; los datos del perfil se mantienen; las posiciones varían.",
    "addons.a2h": "Gestión de redes sociales",
    "addons.a2d": "Contenido creado, programado y publicado por usted, con comentarios y mensajes respondidos en la voz de su marca. Usted aprueba antes de que algo salga.",
    "addons.a3h": "Gestión de reseñas",
    "addons.a3d": "Cada reseña nueva monitoreada en Google y Facebook, con respuestas profesionales redactadas para su aprobación — además de un flujo constante de nuevas solicitudes de reseñas.",
    "addons.a4h": "Páginas de contenido SEO local",
    "addons.a4d": "Páginas de servicio y de zona de servicio construidas para la búsqueda local: texto local real, marcado de esquema, enlaces internos — escritas para las búsquedas “cerca de mí” que los clientes realmente hacen. Las posiciones varían.",
    "addons.a5h": "Marketing por correo",
    "addons.a5d": "Configuración de boletín y correos de seguimiento en una lista que es tuya — plantillas, formularios de registro y un envío mensual que hace volver a los clientes.",
    "addons.a6h": "Analítica e informes",
    "addons.a6d": "Seguimiento de llamadas, seguimiento de formularios y un informe mensual de marketing en lenguaje sencillo: de dónde vinieron los clientes, cuánto costaron y qué hacer después.",
    "addons.a7h": "Reservas en línea",
    "addons.a7d": "Un sistema de reservas conectado a su sitio — los clientes eligen un horario, el trabajo llega a su calendario y los recordatorios salen automáticamente.",
    "addons.a8h": "Actualización de sitio y fotos",
    "addons.a8d": "Menús, listas de precios, ofertas de temporada y fotos nuevas actualizados en una pasada — para que el sitio siempre coincida con lo que el negocio realmente vende.",
    "addons.note": "La publicidad en redes sociales tiene precio en el panel de publicidad de arriba. El gasto en anuncios siempre lo pagas tú directamente a la plataforma.",
    "process.eyebrow": "Cómo funciona", "process.h": "Cuatro pasos. Sin misterio.",
    "process.s1h": "Llamada gratuita de alcance", "process.s1d": "20 minutos. Preguntamos lo que el negocio realmente necesita y decimos de inmediato si no somos los adecuados.",
    "process.s2h": "Cotización fija", "process.s2d": "Alcance escrito, precio fijo, fecha de entrega — aprobados antes de que empiece cualquier trabajo.",
    "process.s3h": "Lo construimos", "process.s3d": "Progreso en una URL real, no en reuniones de estado. Preguntas respondidas el mismo día.",
    "process.s4h": "Lanzamiento + cuidado", "process.s4d": "Sale en vivo, recibes la documentación y cada credencial, y el plan de cuidado lo mantiene sano.",
    "faq.eyebrow": "Respuestas directas", "faq.h": "Preguntas frecuentes",
    "faq.q1": "¿Cómo puede un estudio pequeño entregar esto?",
    "faq.a1": "Años construyendo nuestros propios productos significan que las partes repetitivas de un sitio ya están resueltas: nuestras herramientas de prueba, despliegue y calidad están escritas y probadas. Dedicamos el tiempo a lo específico de su negocio, no a reinventar la plomería. Cada entrega al cliente la revisa y aprueba una persona antes de salir, y usted siempre tiene a quién llamar.",
    "faq.q2": "¿El sitio web es mío?",
    "faq.a2": "Por completo. Usted es dueño del dominio, la cuenta de alojamiento y el código. Cada credencial y la documentación se entregan al lanzar. No retenemos sitios como rehenes detrás de una mensualidad: los planes de cuidado son opcionales y cancelables en cualquier momento.",
    "faq.q3": "¿Y si no me gusta?",
    "faq.a3": "El primer pago cubre la construcción hasta un estado revisable. Si lo que ve no coincide con lo acordado por escrito, no paga la segunda mitad y no debe nada más. Dos rondas de revisión están incluidas en cada paquete de sitio web y video; la maqueta de portada incluye una ronda.",
    "faq.q4": "¿Por qué una construcción cuesta lo que cuesta?",
    "faq.a4": "Porque está compuesto de partes con nombre, cada una con precio: el sistema de diseño (tipografía, movimiento y video a medida), la construcción misma, la automatización instalada dentro, la paridad bilingüe y la estructura de búsqueda local debajo. En el nivel insignia esas partes están listadas en el menú, no escondidas en un número misterioso. Usted puede quitar una parte y ver cómo cambia el precio: eso significa un precio compuesto de partes.",
    "faq.q5": "¿Cuánto tiempo toma?",
    "faq.a5": "Sitio Inicial: típicamente 1–2 semanas desde el alcance aprobado. Sitio Crecimiento: 2–4 semanas. El trabajo de automatización depende de cuántos sistemas incluya y recibe una fecha firme en la cotización escrita. Si una fecha va a moverse, lo sabrá por nosotros antes de que ocurra.",
    "faq.q6": "¿Tengo que tomar un plan de cuidado?",
    "faq.a6": "No. Cada proyecto incluye 30 días gratis. Después, nada continúa ni se cobra a menos que usted elija un plan: el cuidado pagado empieza solo si usted lo acepta. Si elige uno, cancelar es un solo correo, en cualquier momento.",
    "faq.q7": "¿Qué significa un precio por línea?",
    "faq.a7": "Cada servicio tiene un precio, mostrado en el menú. El precio del alcance escrito es el precio que usted paga: 50% al inicio, 50% a la entrega. Los planes mensuales cobran la tarifa mostrada y se cancelan con un correo, en cualquier momento.",
    "how.h1": "La página en la que estás",
    "how.p1": "Este sitio es la demostración de lo que DCS construye: movimiento impulsado por el desplazamiento, profundidad que responde al cursor y un menú con precios — todo en el navegador, todo en una página, todo legible por los buscadores debajo del movimiento.",
    "how.h2": "Este sitio usa lo que vendemos",
    "how.p2": "La automatización es nuestro carril abierto: ningún competidor de Alaska lo lidera. Por eso el caso de estudio es nuestro propio embudo: las llamadas perdidas a nuestro número reciben un texto automático, cada entrega activa una solicitud de reseña, y cada dato de esta página existe también como datos estructurados que Google y las búsquedas con IA pueden leer y citar.",
    "how.h3": "Estructurado para la búsqueda",
    "how.p3": "Cada dato de esta página — negocio, precios, horarios, zona de servicio, respuestas — también existe como datos estructurados (marcado de esquema) y en un resumen legible por máquinas, para que Google y las herramientas de búsqueda de IA puedan leerlo y citarlo con precisión.",
    "how.engine-h": "Cómo funciona el motor de reseñas",
    "how.engine-p": "El motor de reseñas corre desde el lanzamiento: la solicitud sale el día 3 tras una entrega, un recordatorio el día 10 y una última solicitud el día 30. Las reseñas llegan a esta página cuando existen; nada se muestra hasta que es real.",
    "how.towns": "Servimos a Wasilla, Palmer, Anchorage, Eagle River y el borough de Mat-Su, y a los pueblos de Alaska con espacio abierto, donde un sitio fuerte tiene el campo casi para él solo. Cada página de pueblo lleva el mismo video, cotizador y nivel de producción que esta.",
    "form.s2": "Asistente de IA", "form.s3": "Respuesta por texto a llamadas perdidas", "form.s4": "Agente telefónico de IA",
    "form.s5": "Automatización / sistemas de IA", "form.s6": "Sistema de contenido", "form.s7": "Video / contenido",
    "form.s8": "Publicidad", "form.s9": "La revisión gratuita de portada", "form.s10": "Aún no lo sé",
    "form.warn": "No incluya contraseñas, números de tarjeta ni documentos de identidad sensibles. Sin boletines ni secuencias automáticas de venta: responde una persona.",
    "form.turnstile": "La verificación de seguridad se carga aquí.",
    "form.nonews": "Sin boletín, sin secuencia automática de ventas. “Aún no lo sé” es una respuesta perfectamente buena para el presupuesto.",
    "form.sent-ok": "Encargo recibido — responderemos en un día hábil.",
    "form.sent-err": "El endpoint de cotización no está en vivo en esta vista previa — llama al (907) 414-7574 o escribe en su lugar.",
    "footer.home": "Inicio", "footer.links": "Enlaces", "footer.privacy": "Privacidad", "footer.terms": "Términos",
    "stage.beat": "Tiempo {n} de 5",
    "stage.c1t": "Sitio web", "stage.c1s": "Un estudio. Cada punto de contacto.",
    "stage.c2t": "Creativo vertical", "stage.c2s": "UGC · Sin rostro · Anuncios",
    "stage.c3t": "Presencia", "stage.c3s": "Wasilla · Palmer · Anchorage",
    "stage.c4t": "Automatización", "stage.c4s": "Responde, escribe, reserva.",
    "stage.c5t": "Lanzamiento", "stage.c5s": "En vivo, tuyo, con cuidado."
  }
};
function i18nGet(lang, key) {
  var dict = I18N[lang] || I18N.en;
  return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : I18N.en[key] || key;
}

/* ---------- DOM init (browser only) ---------- */
if (typeof document !== "undefined") {
  (function () {
    var root = document.documentElement;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;
    var lang = "en";
    try { lang = window.localStorage.getItem("dcs-lang") || "en"; } catch (e) { lang = "en"; }
    if (lang !== "en" && lang !== "es") lang = "en";

    /* ----- language toggle ----- */
    function applyLang(next) {
      lang = next;
      root.lang = next;
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        el.textContent = i18nGet(next, k);
      });
      document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
        el.setAttribute("placeholder", i18nGet(next, el.getAttribute("data-i18n-ph")));
      });
      document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        el.setAttribute("alt", i18nGet(next, el.getAttribute("data-i18n-alt")));
      });
      document.querySelectorAll(".lang-btn").forEach(function (b) {
        var active = b.getAttribute("data-lang") === next;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      try { window.localStorage.setItem("dcs-lang", next); } catch (e) { /* private mode: session only */ }
      if (typeof syncCommercialLang === "function") syncCommercialLang(next);
      if (typeof pauseBtn !== "undefined" && pauseBtn && (typeof filmState !== "undefined" && filmState === "paused" || motionPaused)) {
        pauseBtn.textContent = i18nGet(next, "commercial.resume");
      }
      if (typeof updateEstimator === "function") updateEstimator();
      if (typeof syncTimeLabel === "function") syncTimeLabel();
    }
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });

    /* ----- reveals: sections settle in as they enter ----- */
    var beats = Array.prototype.slice.call(document.querySelectorAll(".beat"));
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      beats.forEach(function (b) { io.observe(b); });
    } else {
      beats.forEach(function (b) { b.classList.add("in-view"); });
    }

    /* ----- mouse-reactive depth (desktop only; never gates content) ----- */
    var mx = 0, my = 0, tx = 0, ty = 0, raf = 0, motionPaused = false;
    function applyPointer() {
      root.style.setProperty("--mx", mx.toFixed(3));
      root.style.setProperty("--my", my.toFixed(3));
    }
    function pointerLoop() {
      if (motionPaused) { raf = 0; return; }
      mx = lerp(mx, tx, 0.12); my = lerp(my, ty, 0.12);
      applyPointer();
      if (Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001) { raf = requestAnimationFrame(pointerLoop); }
      else { raf = 0; }
    }
    if (finePointer && !reduced) {
      document.addEventListener("pointermove", function (e) {
        if (motionPaused) return;
        tx = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
        ty = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
        if (!raf) raf = requestAnimationFrame(pointerLoop);
      });
    }

    /* elevation: hero scroll depth — --hero-scroll drives figure/copy parallax */
    var heroSec = document.getElementById("top");
    function heroScroll() {
      if (!heroSec) return;
      if (reduced) { root.style.setProperty("--hero-scroll", "0"); return; }
      var r = heroSec.getBoundingClientRect();
      var hp = clamp(-r.top / (r.height * 0.6), 0, 1); /* 0 at rest, 1 as the hero leaves */
      root.style.setProperty("--hero-scroll", hp.toFixed(3));
    }

    /* elevation: hero seal — tap it and the seal turns once */
    var ovFigure = document.getElementById("ov-figure");
    var ovMark = document.querySelector(".ov-mark");
    if (ovFigure && ovMark && !reduced) {
      ovFigure.addEventListener("click", function () {
        ovMark.classList.remove("seal-spin");
        void ovMark.offsetWidth;
        ovMark.classList.add("seal-spin");
        setTimeout(function () { ovMark.classList.remove("seal-spin"); }, 650);
      });
    }

    /* ----- Diamond Curtain: the scroll-hero film in the hero (the stage
       moved up from the commercial slot). Scroll scrubs the film (same frames
       as the WebP scrub sequence) and the curtain parts with it; Play watches
       it straight through. The film is silent and lazy: preload stays "none"
       until the stage first enters view, then metadata only; the full file
       loads on play/scrub demand. */
    var stage = document.getElementById("stage");
    var heroFilm = document.getElementById("hero-film");
    var timeLabel = document.getElementById("stage-time-label");
    var playBtn = document.getElementById("stage-play");
    var replayBtn = document.getElementById("stage-replay");
    var pauseBtn = document.getElementById("stage-pause");
    var filmState = "idle"; /* idle | scrub | playing | paused | done */
    var filmMetaLoaded = false;

    /* ----- Diamond Curtain: the curtain IS the scrub. One progress value drives
       both the film and the curtain panels: --curtain 0 = closed, 1 = open.
       Scrub sets it from scroll progress; Play drives it from the film clock
       (rAF loop while playing); Pause freezes it where it is; Replay closes it
       and it re-opens as the film plays. Panels stay display:none until JS adds
       .curtain-on, so the no-JS WebP fallback is never covered. Reduced motion:
       the curtain stays open (static equivalent) and only the film scrubs. */
    function setCurtain(p) {
      if (!stage) return;
      stage.style.setProperty("--curtain", clamp(p, 0, 1).toFixed(3));
    }
    var curtainRaf = 0;
    function curtainTick() {
      curtainRaf = 0;
      if (filmState !== "playing" || !heroFilm || !isFinite(heroFilm.duration) || !heroFilm.duration) return;
      setCurtain(heroFilm.currentTime / heroFilm.duration);
      syncTimeLabel();
      curtainRaf = requestAnimationFrame(curtainTick);
    }
    function startCurtainTick() {
      if (!curtainRaf && !reduced) curtainRaf = requestAnimationFrame(curtainTick);
    }
    function stopCurtainTick() {
      if (curtainRaf) { cancelAnimationFrame(curtainRaf); curtainRaf = 0; }
    }
    if (stage) {
      stage.classList.add("curtain-on");
      if (reduced) setCurtain(1); else setCurtain(0);
    }

    function fmtTime(s) {
      s = Math.max(0, Math.floor(s || 0));
      return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
    }
    function syncTimeLabel() {
      if (!timeLabel || !heroFilm || !isFinite(heroFilm.duration)) return;
      timeLabel.textContent = fmtTime(heroFilm.currentTime) + " / " + fmtTime(heroFilm.duration);
    }
    function renderFilm() {
      if (!stage) return;
      stage.setAttribute("data-state", filmState);
      syncTimeLabel();
    }
    function loadFilmMeta() {
      if (!heroFilm || filmMetaLoaded) return;
      filmMetaLoaded = true;
      heroFilm.preload = "metadata";
      heroFilm.load();
    }
    function playFilm() {
      if (!heroFilm) return;
      loadFilmMeta();
      motionPaused = false;
      filmState = "playing";
      pauseBtn.textContent = i18nGet(lang, "commercial.pause");
      renderFilm();
      startCurtainTick();
      var pr = heroFilm.play();
      if (pr && pr.catch) pr.catch(function () { filmState = "paused"; stopCurtainTick(); renderFilm(); });
    }
    function pauseFilm() {
      if (!heroFilm) return;
      heroFilm.pause();
      stopCurtainTick();
      motionPaused = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (filmState === "playing") filmState = "paused";
      pauseBtn.textContent = i18nGet(lang, "commercial.resume");
      renderFilm();
    }
    function resumeFilm() {
      motionPaused = false;
      if (filmState === "paused") {
        filmState = "playing";
        pauseBtn.textContent = i18nGet(lang, "commercial.pause");
        renderFilm();
        startCurtainTick();
        heroFilm.play();
      }
    }
    if (heroFilm) {
      heroFilm.addEventListener("timeupdate", syncTimeLabel);
      heroFilm.addEventListener("loadedmetadata", syncTimeLabel);
      heroFilm.addEventListener("ended", function () { filmState = "done"; stopCurtainTick(); setCurtain(1); renderFilm(); });
    }
    playBtn.addEventListener("click", function () {
      stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      if (heroFilm) { try { heroFilm.currentTime = 0; } catch (e) { /* metadata not ready yet; play starts at 0 */ } }
      if (!reduced) setCurtain(0); /* curtain closes, then re-opens as the film plays */
      playFilm();
    });
    replayBtn.addEventListener("click", function () {
      if (heroFilm) { try { heroFilm.currentTime = 0; } catch (e) { /* see above */ } }
      if (!reduced) setCurtain(0);
      playFilm();
    });
    pauseBtn.addEventListener("click", function () {
      if (filmState === "paused" || motionPaused) { resumeFilm(); } else { pauseFilm(); }
    });

    /* sample-grid play buttons: jump to the hero curtain and play the film */
    document.querySelectorAll("[data-play-stage]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (stage) stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        window.setTimeout(function () { if (playBtn) playBtn.click(); }, 700);
      });
    });

    /* ----- full-menu commercial: one slot, two language cuts. The EN/ES toggle
       swaps the source (EN cut in EN, ES cut in ES); the poster matches the
       EN cut. Both cuts carry real voiceover — never muted. */
    var fullFilm = document.getElementById("full-film");
    function syncCommercialLang(next) {
      var langNow = next || lang;
      var enSrc = "assets/samples/full-menu-commercial-en.mp4";
      var esSrc = "assets/samples/full-menu-commercial-es.mp4";
      var want = langNow === "es" ? esSrc : enSrc;
      if (fullFilm && fullFilm.getAttribute("src") !== want) {
        var wasPlaying = fullFilm && !fullFilm.paused;
        fullFilm.setAttribute("src", want);
        fullFilm.load();
        if (wasPlaying) { var p = fullFilm.play(); if (p && p.catch) p.catch(function () {}); }
      }
      var tileVideo = document.querySelector('[data-sample-id="commercial"] video');
      if (tileVideo && tileVideo.getAttribute("data-src-en")) {
        var tileWant = langNow === "es" ? tileVideo.getAttribute("data-src-es") : tileVideo.getAttribute("data-src-en");
        if (tileVideo.getAttribute("src") !== tileWant) {
          var tileWasPlaying = !tileVideo.paused;
          tileVideo.setAttribute("src", tileWant);
          tileVideo.load();
          if (tileWasPlaying) { var tp = tileVideo.play(); if (tp && tp.catch) tp.catch(function () {}); }
        }
      }
    }

    /* ad-samples player — a slot renders ONLY when a real file exists.
       Seven slots, all landed and verified on disk (Dec 10 swap): Samples A
       (UGC, EN/ES) and B (faceless, EN/ES) unchanged; Sample C (before-after,
       EN/ES) now carries real voiceover, 8.36s; the full-menu commercial is
       ONE slot with TWO language cuts (EN/ES, real voiceover, 46.5s) — the
       EN/ES toggle swaps its source. Until a file lands, its slot renders
       nothing: no empty tile, no text slot. */
    var AD_SAMPLES = [
      { id: "sample-a-en", kind: "UGC", status: "ready", src: "assets/samples/sample-a-ugc-trades-en.mp4", file: "assets/samples/sample-a-ugc-trades-en.mp4", titleKey: "samples.a-en-h", descKey: "samples.a-en-d", priceKey: "samples.a-en-p" },
      { id: "sample-a-es", kind: "UGC", status: "ready", src: "assets/samples/sample-a-ugc-trades-es.mp4", file: "assets/samples/sample-a-ugc-trades-es.mp4", titleKey: "samples.a-es-h", descKey: "samples.a-es-d", priceKey: "samples.a-es-p" },
      { id: "sample-b-en", kind: "Faceless", status: "ready", src: "assets/samples/sample-b-faceless-hook-en.mp4", file: "assets/samples/sample-b-faceless-hook-en.mp4", titleKey: "samples.b-en-h", descKey: "samples.b-en-d", priceKey: "samples.b-en-p" },
      { id: "sample-b-es", kind: "Faceless", status: "ready", src: "assets/samples/sample-b-faceless-hook-es.mp4", file: "assets/samples/sample-b-faceless-hook-es.mp4", titleKey: "samples.b-es-h", descKey: "samples.b-es-d", priceKey: "samples.b-es-p" },
      { id: "sample-c-en", kind: "Before-After", status: "ready", src: "assets/samples/sample-c-before-after-en.mp4", file: "assets/samples/sample-c-before-after-en.mp4", titleKey: "samples.c-en-h", descKey: "samples.c-en-d", priceKey: "samples.c-en-p" },
      { id: "sample-c-es", kind: "Before-After", status: "ready", src: "assets/samples/sample-c-before-after-es.mp4", file: "assets/samples/sample-c-before-after-es.mp4", titleKey: "samples.c-es-h", descKey: "samples.c-es-d", priceKey: "samples.c-es-p" },
      { id: "commercial", kind: "Commercial", status: "ready", src: "assets/samples/full-menu-commercial-en.mp4", srcEn: "assets/samples/full-menu-commercial-en.mp4", srcEs: "assets/samples/full-menu-commercial-es.mp4", file: "assets/samples/full-menu-commercial-en.mp4", titleKey: "samples.commercial-h", descKey: "samples.commercial-d", priceKey: "samples.commercial-p" }
    ];
    function renderAdSamples() {
      var grid = document.querySelector(".sample-grid");
      if (!grid) return;
      AD_SAMPLES.forEach(function (s) {
        if (s.status !== "ready" || !s.src) return; /* nothing renders until the file lands */
        if (grid.querySelector('[data-sample-id="' + s.id + '"]')) return; /* never render twice */
        var art = document.createElement("article");
        art.className = "sample";
        art.setAttribute("data-sample-id", s.id);
        /* Captions carry data-i18n keys so the EN/ES toggle re-translates
           slots that rendered in the other language. */
        art.innerHTML =
          '<div class="sample-frame sample-frame-live">' +
            '<video controls playsinline preload="none"' + (s.silent ? ' muted' : '') + ' src="' + s.src + '"' + (s.srcEn ? ' data-src-en="' + s.srcEn + '" data-src-es="' + s.srcEs + '"' : '') + '></video>' +
          '</div>' +
          '<div class="sample-body"><h3 data-i18n="' + s.titleKey + '">' + i18nGet(lang, s.titleKey) + '</h3>' +
          '<p class="price" data-i18n="' + s.priceKey + '">' + i18nGet(lang, s.priceKey) + '</p>' +
          '<p class="small muted" data-i18n="' + s.descKey + '">' + i18nGet(lang, s.descKey) + '</p></div>';
        grid.appendChild(art);
      });
    }

    /* ----- scope estimator (plan item 5): pages x features x automation -> §15 tier -----
       Tier rules (documented, no hidden math): >15 pages is a custom scope;
       any automation puts the build on Site + Automation; 9+ pages or 3+ extras
       is Growth; everything else is Starter. Add-ons are listed at their §15
       prices and NEVER summed into the tier price. */
    var EST_ADDON_PRICE = {
      booking: { key: "est.f-booking", price: "$359" },
      gbp: { key: "est.f-gbp", priceKey: "est.px-gbp" },
      email: { key: "est.f-email", priceKey: "est.px-email" },
      seo: { key: "est.f-seo", priceKey: "est.px-seo" },
      review: { key: "est.f-review", priceKey: "est.px-review" }
    };
    var lastTier = "";
    var EST_TIERS = {
      starter: { nameKey: "est.t-starter", price: "$2,500", whyKey: "est.why-starter" },
      growth: { nameKey: "est.t-growth", price: "$4,000", whyKey: "est.why-growth" },
      automation: { nameKey: "est.t-auto", price: "$7,500", whyKey: "est.why-auto" },
      custom: { nameKey: "est.t-custom", priceKey: "price.w4", whyKey: "est.why-custom" }
    };
    function updateEstimator() {
      var pagesEl = document.getElementById("est-pages");
      var nameEl = document.getElementById("est-tier-name");
      var priceEl = document.getElementById("est-tier-price");
      var whyEl = document.getElementById("est-why");
      var addonsEl = document.getElementById("est-addons");
      if (!pagesEl || !nameEl || !priceEl || !whyEl) return;
      var pages = parseInt(pagesEl.value, 10);
      if (isNaN(pages) || pages < 1) pages = 1;
      if (pages > 30) pages = 30;
      pagesEl.value = pages; /* write the clamp back so the field never contradicts the result */
      var checked = document.querySelectorAll("[data-est-add]:checked");
      var feats = checked.length;
      var autoEl = document.querySelector("input[name=\"est-auto\"]:checked");
      var auto = autoEl ? autoEl.value : "none";
      var tier = estPick(pages, feats, auto);
      var t = EST_TIERS[tier];
      nameEl.textContent = i18nGet(lang, t.nameKey);
      priceEl.textContent = t.priceKey ? i18nGet(lang, t.priceKey) : t.price;
      /* elevation: tier reveal — when the tier changes, the result settles in */
      if (tier !== lastTier) {
        lastTier = tier;
        var resEl = document.getElementById("est-result");
        if (resEl && !reduced) {
          resEl.classList.add("tier-change");
          void resEl.offsetWidth; /* force the 6px state to paint */
          resEl.classList.remove("tier-change"); /* transitions back to 0 = settles in */
        }
      }
      var featsClause = feats > 0 ? i18nGet(lang, "est.feats-and").replace("{n}", String(feats)) : "";
      var why = i18nGet(lang, t.whyKey).replace("{pages}", String(pages)).replace("{feats}", featsClause);
      if (pages === 1) why = why.replace("1 pages", "1 page").replace("1 páginas", "1 página");
      whyEl.textContent = why;
      if (addonsEl) {
        if (feats === 0) { addonsEl.textContent = ""; }
        else {
          var parts = [];
          checked.forEach(function (box) {
            var a = EST_ADDON_PRICE[box.value];
            if (a) parts.push(i18nGet(lang, a.key) + " " + (a.priceKey ? i18nGet(lang, a.priceKey) : a.price));
          });
          addonsEl.textContent = i18nGet(lang, "est.addons-l") + " " + parts.join(" · ");
        }
      }
    }
    var estPages = document.getElementById("est-pages");
    if (estPages) estPages.addEventListener("input", updateEstimator);
    document.querySelectorAll("[data-est-add], input[name=\"est-auto\"]").forEach(function (el) {
      el.addEventListener("change", updateEstimator);
    });
    updateEstimator();

    /* elevation: House 02 demo — scripted missed-call text-back exchange */
    var autoDemo = document.getElementById("auto-demo");
    var autoBubbles = document.getElementById("auto-bubbles");
    var autoPlay = document.getElementById("auto-play");
    var autoTimers = [];
    function autoBubble(key, cls) {
      var p = document.createElement("p");
      p.className = "auto-bubble " + cls;
      p.textContent = i18nGet(lang, key);
      autoBubbles.appendChild(p);
      /* a freshly created element has no prior state, so the settle only animates
         if the settled class lands on the next frame */
      requestAnimationFrame(function () { p.classList.add("settled"); });
      return p;
    }
    function autoRun() {
      autoTimers.forEach(clearTimeout); autoTimers = [];
      autoBubbles.innerHTML = "";
      autoPlay.textContent = i18nGet(lang, "services.demo-play");
      autoTimers.push(setTimeout(function () { autoBubble("services.demo-b1", "in"); }, 150));
      autoTimers.push(setTimeout(function () { autoBubble("services.demo-b2", "out"); }, 950));
      autoTimers.push(setTimeout(function () { autoBubble("services.demo-b3", "in"); }, 1750));
      autoTimers.push(setTimeout(function () {
        autoBubble("services.demo-done", "done");
        autoPlay.textContent = i18nGet(lang, "services.demo-replay");
      }, 2550));
    }
    if (autoPlay) autoPlay.addEventListener("click", autoRun);

    /* scroll scrubs the film; taking the wheel (Play) cancels the scrub.
       Scrub is user-driven (the visitor's own scroll), so it runs under
       reduced motion too — nothing moves on its own. */
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        heroScroll();
        if (!stage || !heroFilm) return;
        var r = stage.getBoundingClientRect();
        var inView = r.bottom > 0 && r.top < window.innerHeight;
        if (inView && (filmState === "idle" || filmState === "scrub")) {
          loadFilmMeta();
          filmState = "scrub";
          if (heroFilm.readyState >= 1 && isFinite(heroFilm.duration)) {
            var prog = progressOf(r.top, r.height, window.innerHeight);
            var target = prog * heroFilm.duration;
            if (!reduced) setCurtain(prog); /* the curtain parts with the scrub */
            if (Math.abs(heroFilm.currentTime - target) > 0.05) {
              try { heroFilm.currentTime = target; } catch (e) { /* not seekable yet */ }
            }
          }
          renderFilm();
        }
        if (!inView && filmState === "playing") {
          /* scrolled away mid-play: pause; resume is explicit */
          pauseFilm();
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* ----- hover pop-up preview cards (cursor bloom; tap on touch) ----- */
    var card = document.getElementById("preview-card");
    function showCard(text, x, y) {
      card.textContent = text;
      card.hidden = false;
      var w = 280, h = card.offsetHeight || 120;
      var left = clamp(x + 16, 8, window.innerWidth - w - 8);
      var top = clamp(y + 16, 8, window.innerHeight - h - 8);
      card.style.left = left + "px";
      card.style.top = top + "px";
      card.classList.add("is-open");
    }
    function hideCard() { card.classList.remove("is-open"); card.hidden = true; }
    document.querySelectorAll("[data-preview]").forEach(function (el) {
      var textFor = function () {
        return lang === "es" && el.getAttribute("data-preview-es")
          ? el.getAttribute("data-preview-es") : el.getAttribute("data-preview");
      };
      el.addEventListener("mouseenter", function (e) { showCard(textFor(), e.clientX, e.clientY); });
      el.addEventListener("mousemove", function (e) {
        if (card.hidden) return;
        var w = 280, h = card.offsetHeight || 120;
        card.style.left = clamp(e.clientX + 16, 8, window.innerWidth - w - 8) + "px";
        card.style.top = clamp(e.clientY + 16, 8, window.innerHeight - h - 8) + "px";
      });
      el.addEventListener("mouseleave", hideCard);
      el.addEventListener("focus", function () {
        var r = el.getBoundingClientRect();
        showCard(textFor(), r.left + 20, r.bottom + 8);
      });
      el.addEventListener("blur", hideCard);
      el.addEventListener("click", function (e) {
        if (e.pointerType === "touch" || window.matchMedia("(pointer: coarse)").matches) {
          if (card.hidden) { showCard(textFor(), e.clientX || 40, e.clientY || 200); }
          else { hideCard(); }
        }
      });
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hideCard(); });
    window.addEventListener("scroll", hideCard, { passive: true });

    /* ----- quote form: same-origin POST to the DCS Worker endpoint ----- */
    var form = document.getElementById("lead-form");
    var formStatus = document.getElementById("form-status");
    function showStatus(ok, key) {
      if (!formStatus) return;
      formStatus.hidden = false;
      formStatus.textContent = i18nGet(lang, key);
      formStatus.classList.toggle("ok", !!ok);
      formStatus.classList.toggle("err", !ok);
    }
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var data = {
          name: document.getElementById("f-name").value.trim(),
          email: document.getElementById("f-email").value.trim(),
          phone: document.getElementById("f-phone").value.trim(),
          service: document.getElementById("f-service").value,
          budget: document.getElementById("f-budget").value,
          message: document.getElementById("f-msg").value.trim()
        };
        if (!data.name || !data.email || !data.message || data.email.indexOf("@") < 1) return;
        fetch("/api/quote", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (r.ok) { showStatus(true, "form.sent-ok"); form.reset(); }
          else { showStatus(false, "form.sent-err"); }
        }).catch(function () { showStatus(false, "form.sent-err"); });
      });
    }

    /* ----- go ----- */
    if (lang !== "en") applyLang(lang);
    renderFilm();
    onScroll();
    heroScroll();
    renderAdSamples();
    syncCommercialLang(lang);
  })();
}

/* node-testable surface */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { clamp: clamp, lerp: lerp, progressOf: progressOf, beatFor: beatFor, estPick: estPick, I18N: I18N, i18nGet: i18nGet };
}
