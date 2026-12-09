/* DCS Phase 1 — scroll journey, mouse-reactive depth, EN/ES toggle.
   Motion contract (design-direction-10x.md §5): plays once, rest, replay explicit;
   pause stops film and all secondary movement; reduced motion = static equivalent;
   no scroll hijack, no pinned wait, no pointer-only narrative. */
"use strict";

/* ---------- pure helpers (node-testable) ---------- */
function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
/* scroll progress of an element through the viewport: 0 at first sight, 1 when past */
function progressOf(rectTop, rectHeight, viewportH) {
  return clamp((viewportH - rectTop) / (viewportH + rectHeight), 0, 1);
}
/* beat index 1..3 from sequence progress */
function beatFor(progress) { return clamp(1 + Math.floor(progress * 3), 1, 3); }

/* ---------- i18n ---------- */
var I18N = {
  en: {
    "skip": "Skip to content",
    "nav.work": "Work", "nav.menu": "Menu", "nav.start": "Start",
    "cta.start": "Start Your Project Today", "cta.offers": "See entry offers",
    "hero.eyebrow": "Digital Consulting Studios · Wasilla, Alaska",
    "hero.h1a": "One studio.", "hero.h1b": "Every surface.",
    "hero.sub": "Websites, digital presence, advertising and visual production — designed to work together. For Mat-Su trade and service businesses.",
    "hero.scroll": "Scroll — the film is the page.",
    "commercial.eyebrow": "DCS Commercial",
    "commercial.h": "The commercial lands here.",
    "commercial.note": "Thalia’s DCS commercial (about 30–60 seconds) lands here. What you see now is the scroll-driven motion study standing in — the Open Volume mark unfolding through three beats: website, vertical creative, presence. It plays once when it enters view. Replay is yours.",
    "commercial.caption": "Studio concept — scroll-driven motion study",
    "commercial.play": "Play the study", "commercial.replay": "Replay",
    "commercial.pause": "Pause", "commercial.resume": "Resume",
    "commercial.score": "Score: DCS’s own branded jingle — our audio logo, laid across the whole cut when the commercial lands.",
    "samples.eyebrow": "Watch what we make",
    "samples.h": "Samples, labeled as samples.",
    "samples.lead": "Fresh cuts from Thalia — before-and-after, trades UGC, short hook. Vertical 9:16, 30 seconds or less, burned-in captions. Each sits beside its price and a book-a-call route.",
    "samples.tag": "SAMPLE",
    "samples.s1t": "Before-and-after showcase", "samples.s2t": "Trades UGC", "samples.s3t": "Short hook",
    "samples.pending": "Fresh cut pending from Thalia",
    "samples.s1h": "Before-and-after showcase", "samples.s2h": "Trades UGC", "samples.s3h": "Short hook",
    "samples.s1d": "Design files of your new homepage — not a built website. One revision round included.",
    "samples.s2d": "One vertical video, one hook, burned-in captions included. Real-person style, trades and tourism.",
    "samples.s3d": "One short video, no on-camera talent needed. The hook that stops the scroll.",
    "samples.call": "Book a call",
    "samples.retired": "The three retired samples from the November prototypes are not shown.",
    "work.eyebrow": "Selected work", "work.h": "Sites we’ve built.",
    "work.lead": "Live work you can open and judge yourself. Real captures of these builds land with the commercial — no stock imagery.",
    "work.denali": "Home builder · Built by Digital Consulting Studios",
    "work.afive": "Drywall contractor · Wasilla & Anchorage",
    "work.tor": "Built by Digital Consulting Studios",
    "work.demo": "Demo homepage · Built by Digital Consulting Studios",
    "work.visit": "Visit the site",
    "menu.eyebrow": "The full menu", "menu.h": "One price per line.",
    "menu.lead": "Every service DCS sells, with its price. No hourly billing, no surprise invoices. You approve scope and price before work starts. 50% to begin, 50% on delivery. You own everything at launch.",
    "menu.websites": "Websites",
    "menu.w1": "Starter Site", "menu.w2": "Growth Site", "menu.w3": "Site + Automation",
    "menu.w4": "Custom systems", "menu.w5": "Landing page", "menu.w6": "Homepage Mockup",
    "menu.quoted": "Quoted after a free scoping call", "menu.call": "Book a call",
    "menu.ads": "Advertising", "menu.a1": "Ads setup", "menu.a2": "Ads management", "menu.a3": "Ads video",
    "menu.video": "Video", "menu.v1": "UGC video", "menu.v2": "Faceless video",
    "menu.ai": "AI & automation", "menu.ai1": "AI Assistants", "menu.ai2": "Missed-Call Text-Back", "menu.ai3": "AI Phone Agent",
    "menu.content": "Content & design", "menu.c1": "Monthly Content Pack", "menu.c2": "Design Pack", "menu.c3": "Branded Jingle / Audio Logo",
    "menu.care": "Care plans", "menu.care1": "Care", "menu.care2": "Growth Care", "menu.care3": "Systems Care",
    "menu.care-note": "Every project includes 30 days of Care free. Paid Care never starts automatically — it begins only when you opt in. One email cancels a plan.",
    "menu.entry": "Entry offers",
    "menu.e1h": "Homepage Mockup", "menu.e1d": "Design files of your new homepage — not a built website. One revision round included.",
    "menu.pay": "Pay $60",
    "menu.e2h": "UGC video — 30 seconds or less", "menu.e2d": "One vertical video, one hook, burned-in captions included.",
    "menu.pay2": "Pay $150",
    "menu.e3h": "Faceless video — 30 seconds or less", "menu.e3d": "One short video, no on-camera talent needed.",
    "menu.pay3": "Pay $60",
    "menu.doors": "Pay doors are the recorded Stripe links from the current site; amounts are confirmed against the §15 prices before launch.",
    "how.eyebrow": "Proof, not promises", "how.h": "How this site works.",
    "how.lead": "The film above is scroll-driven motion built in the browser — no stock video. The menu is priced line by line. Schema markup lets search engines read every fact on this page. The form below delivers to a real inbox.",
    "how.reviews": "Google reviews",
    "how.reviews-none": "None yet. The review engine launches with the remodel; first asks go out on delivered work.",
    "start.eyebrow": "Start here", "start.h": "Tell us what you need built.",
    "start.lead": "Send the brief below, or just call, text or email — every real inquiry gets a reply within one business day: a quote, a question, or an honest “we’re not the right studio for this.”",
    "start.call": "Call (907) 414-7574", "start.text": "Text us",
    "start.terms": "Fixed price agreed up front. 50% to start, 50% on delivery. Full ownership handed over at launch.",
    "form.name": "Your name", "form.email": "Email", "form.phone": "Phone (optional)",
    "form.service": "What do you need?",
    "form.s1": "Business website",
    "form.budget": "Budget range", "form.b5": "Not sure yet",
    "form.msg": "Tell us about the project",
    "form.msgph": "What’s the business, and what’s not working right now?",
    "form.send": "Start Your Project Today",
    "footer.hours": "Monday–Friday, 9:00–18:00 AKST. Privacy & terms carry over from the current site.",
    "proof.eyebrow": "Proof, first", "proof.h": "Built, shipped, in production.",
    "proof.lead": "Live work you can open and judge yourself. No claims we cannot show you — every case below is a real build, with the problem it solved and what was built.",
    "proof.afive-sub": "Drywall contractor · Wasilla & Anchorage",
    "proof.problem": "Problem:", "proof.built": "Built:",
    "proof.afive-p": "An established crew with no web presence — every lead came by word of mouth, and nothing showed up in search.",
    "proof.afive-b": "Full marketing site with services, project gallery and FAQ, click-to-call in the header, a free-estimate banner, and a complete English/Spanish translation for the valley’s bilingual customer base.",
    "proof.bl-sub": "Lash & wax studio · Wasilla",
    "proof.bl-p": "A licensed lash and wax artist with no website — her work was hard to find for anyone searching.",
    "proof.bl-b": "Next.js studio site with animated service menu, before-and-after gallery, reviews, and Book Now buttons wired straight into her existing GlossGenius booking system — no workflow change for her.",
    "proof.bl-visit": "Visit beautyluxeak.com",
    "proof.testimonials": "Named testimonials — owner name, one quoted line, one number — are pending: they are sourced from owners and shown only with the owner’s approval. None is shown until then.",
    "proof.reviews": "Google reviews: none yet. The review engine launches with this remodel — first asks go out on delivered work. See how this site works.",
    "teardown.eyebrow": "Free first step", "teardown.h": "A free homepage teardown.",
    "teardown.lead": "Before you spend anything: a short written audit of your current homepage — what a visitor sees in the first six seconds, what to fix first, and what it would cost to fix. Free, no commitment, no sales sequence after it.",
    "teardown.l1": "First impression — what a visitor understands in six seconds, and what they miss.",
    "teardown.l2": "Headline and call-to-action — do they say what you do and what to do next?",
    "teardown.l3": "Phone experience — can a visitor tap to call, and does the page hold up on a phone?",
    "teardown.l4": "Search basics — can Google and the AI search tools read what you sell and where you are?",
    "teardown.l5": "The fix list, in order — what to change first, and the price to change it.",
    "teardown.ends": "The teardown ends at the $60 Homepage Mockup — the paid next step, if you want to see the new homepage designed before you build it.",
    "teardown.cta": "Get my free teardown", "teardown.mockup": "See the $60 mockup",
    "gallery.eyebrow": "Before / after", "gallery.h": "See the difference a mockup makes.",
    "gallery.lead": "A Homepage Mockup is the design of your new homepage — your services, your photos, tap-to-call — drawn before anything is built. These are concept frames showing the change; real before-and-after captures land with client approval.",
    "gallery.before": "BEFORE — concept", "gallery.after": "AFTER — concept",
    "gallery.b1": "A homepage that lists services in a wall of text. No call button above the fold. Visitors leave to call a competitor.",
    "gallery.a1": "The same business, redesigned: headline that says what you do, tap-to-call in the header, services and photos in order.",
    "gallery.b2": "A booking page buried three taps deep. Customers give up and call — or don’t.",
    "gallery.a2": "Booking on the first screen, wired into the system the business already uses. No workflow change.",
    "gallery.b3": "A site that looks the same on a phone as on a desk — squeezed, slow, and hard to read.",
    "gallery.a3": "Built phone-first: one column, thumb-sized targets, the phone number always one tap away.",
    "gallery.g1h": "Trade business homepage", "gallery.g2h": "Service business homepage", "gallery.g3h": "Phone-first homepage",
    "gallery.note": "Design files only — not a built website. One revision round included. The mockup is not a credit toward a landing page or website. Pay door is the recorded Stripe link from the current site; amount confirmed against §15 before launch.",
    "work.afive-case": "Full marketing site with services, project gallery and FAQ, click-to-call in the header, a free-estimate banner, and a complete English/Spanish translation.",
    "work.eog": "Browser game · in-house R&D — a technical proving ground, not a client build. A playable browser strategy game, self-contained static build with an in-house art pipeline. Placement on this page is under review.",
    "work.eog-play": "Play the free demo",
    "services.eyebrow": "What we do", "services.h": "Three chapters of one studio.",
    "services.lead": "These are groupings for finding things, not packages: every service below is scoped and priced on its own.",
    "services.c1h": "Websites and local presence",
    "services.c1p": "Fast, mobile-first sites for trade and service businesses. Click-to-call, service-area pages, Google Business Profile, review requests. Built to turn a search into a phone call.",
    "services.c1p2": "Also: automations for the repetitive work — lead follow-up, missed-call text-back, reporting — plus Google Business Profile, local SEO pages, reviews and online booking.",
    "services.c1l": "Website pricing", "services.c1l2": "Care plans", "services.c1l3": "Add-ons",
    "services.c2h": "Social Media Advertising",
    "services.c2p": "Meta and Google ad campaigns, built and managed: audience targeting, ad creative, landing-page alignment, and monthly tuning with plain-English reporting on what your spend produced. Setup is itemized: Business Manager structure, Pixel + Conversions API installation, audience build, and the first creative set.",
    "services.formula": "Once monthly ad spend passes about $5,000, the monthly fee is the tier rate or 15% of total monthly ad spend, whichever is greater.",
    "services.spend": "Ad spend is always separate. You pay Meta or Google directly from your own ad account for the ads themselves; DCS never holds or marks up your ad spend. Our fee covers strategy, setup and management only, month-to-month, with a monthly report included. No guaranteed leads, revenue, ROI, or placement — ever.",
    "services.formula-hold": "Ads-summary formula wording: disposition pending.",
    "services.c3h": "Visual production",
    "services.c3p": "Vertical UGC-style ads with animated characters, faceless product videos, motion work, and content systems that turn one input into publish-ready posts with a human review before anything goes live.",
    "services.c3l": "Video tiers and rights",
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
    "video.rights-note": "Usage-rights percentages are carried from the current site — confirmed against §15/§17 before launch.",
    "video.bundles": "Bundles",
    "video.b1": "3-video pack (−10%) — bundle price confirmed in writing.",
    "video.b2": "5-video pack (−15%) — bundle price confirmed in writing.",
    "video.extras": "Extras",
    "video.e1": "Extra hook variation — priced in writing.",
    "video.e2": "Raw footage add-on (when not included) — priced in writing.",
    "video.e3": "Additional finished video, same brief — priced in writing.",
    "video.e4": "Script writing (Basic) — priced in writing.",
    "video.e5": "Extra aspect ratio — priced in writing.",
    "video.figures-note": "Bundle and extras dollar figures are confirmed against the §15/§17 pricing sheet before launch — the sheet text is not on file here, so no figure is printed.",
    "video.revisions": "Two revision rounds on every tier; further rounds are a paid change or quoted. The same rights stack, bundle discounts and revision cap apply to faceless videos.",
    "menu.book-pending": "Book a call online: the scheduling link lands here when the booking provider is connected — call (907) 414-7574 or text to book now.",
    "care.eyebrow": "Care plans", "care.h": "Care, only if you opt in.",
    "care.lead": "Every project includes 30 days of Care free. After that, pick a plan or walk away — you own everything either way. Paid Care never starts automatically; it begins only when you opt in.",
    "care.th-plan": "Plan", "care.th-included": "What’s included", "care.th-price": "Price",
    "care.c1": "Hosting management + SSL · Security patches, backups & bug fixes · Uptime monitoring & issue response · Up to 1 hr of content edits · Monthly health report",
    "care.c2": "Everything in Care · Up to 4 hrs of changes · Monthly performance & SEO review call · Review-request monitoring · Quarterly content refresh",
    "care.c3": "Everything in Growth · Automation monitoring & tuning · Up to 10 hrs build time · Priority same-day response · Quarterly strategy review",
    "care.cadence": "The cadence: a health report every month, a 30-minute review call every quarter, a full audit every year.",
    "care.note": "No paid Care plan is preselected. The free first 30 days end without any charge unless you choose a plan. One email cancels a plan.",
    "care.cta": "Ask about Care plans",
    "addons.eyebrow": "Growth & marketing add-ons", "addons.h": "Add-ons, priced one by one.",
    "addons.lead": "Monthly add-ons that stack on any care plan — or run standalone on a site we built. Simple pricing, no long contracts, cancel with one email. Add-on prices are confirmed in writing against the §15/§17 pricing sheet before launch.",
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
    "addons.a7hold": "Scope hold: booking add-on vs standalone booking install — ruling pending.",
    "addons.a8h": "Site & Photo Refresh",
    "addons.a8d": "Menus, price lists, seasonal offers and new photos updated in one pass — so the site always matches what the business actually sells.",
    "addons.quoted": "Price confirmed in writing",
    "addons.note": "Social media advertising is priced in the advertising panel above. Ad spend is always paid by you directly to the platform.",
    "process.eyebrow": "How it works", "process.h": "Four steps. No mystery.",
    "process.s1h": "Free scoping call", "process.s1d": "20 minutes. We ask what the business actually needs and say straight away if we’re not the right fit.",
    "process.s2h": "Fixed quote", "process.s2d": "Written scope, fixed price, delivery date — approved before any work starts.",
    "process.s3h": "We build it", "process.s3d": "Progress on a real URL, not in status meetings. Questions answered same day.",
    "process.s4h": "Launch + care", "process.s4d": "It goes live, you get documentation and every credential, and the care plan keeps it healthy.",
    "faq.eyebrow": "Straight answers", "faq.h": "Questions we get asked",
    "faq.q1": "How can a small studio deliver this fast?",
    "faq.a1": "Years of building our own products means the repetitive parts of a web build are already solved — our testing, deployment and QA tooling is written and battle-tested. We spend our time on the parts that are specific to your business, not reinventing the plumbing. Every client-facing deliverable is reviewed and approved by a person before it ships, and you always have someone to call.",
    "faq.q2": "Do I own the website?",
    "faq.a2": "Completely. You own the domain, the hosting account and the code. Every credential and the documentation are handed over at launch. We don’t hold sites hostage behind a monthly fee — care plans are optional and cancellable any time.",
    "faq.q3": "What if I don’t like it?",
    "faq.a3": "The first payment covers the build to a reviewable state. If what you see doesn’t match what we agreed in writing, you don’t pay the second half and owe nothing further. Two rounds of revisions are included in every website and video package; the Homepage Mockup includes one revision round.",
    "faq.q4": "Why is this cheaper than an agency?",
    "faq.a4": "No office, no sales team, no account managers, and automation on the repetitive parts. You’re paying for the build, not the overhead wrapped around it.",
    "faq.q5": "How long does it take?",
    "faq.a5": "Starter Site: typically 1–2 weeks from approved scope. Growth Site: 2–4 weeks. Automation work depends on how many systems are involved and gets a firm date in the written quote. If a date is going to slip, you hear it from us before it does.",
    "faq.q6": "Do I have to take a care plan?",
    "faq.a6": "No. Every project includes 30 days free. After that, nothing continues and nothing is billed unless you pick a plan — paid Care starts only if you opt in. If you do pick one, cancelling is one email, any time. Plenty of clients self-manage. We just won’t pretend an unmaintained site keeps performing.",
    "faq.q7": "What does one price per line mean?",
    "faq.a7": "Every service has one price, shown on the menu. The price in the written scope is the price you pay — 50% to begin, 50% on delivery. Monthly plans bill at the shown rate and cancel with one email, any time.",
    "how.h1": "The page you’re standing on",
    "how.p1": "This site is the demo of what DCS builds: scroll-driven motion, mouse-reactive depth, and a priced menu — all in the browser, all in one page under the size budget, all readable by search engines underneath the motion.",
    "how.h2": "Automation on our own funnel",
    "how.p2": "DCS runs its own product on itself: the quote form below delivers to a real inbox, missed calls get an automatic text-back, and every delivery triggers a review request. This page is the case study — the same systems, on our own door, working where you can watch them.",
    "how.h3": "Structured for search",
    "how.p3": "Every fact on this page — business, prices, hours, service area, answers — also exists as structured data (schema markup) and in a machine-readable summary, so Google and the AI search tools can read it and cite it accurately.",
    "how.engine-h": "How the review engine works",
    "how.engine-p": "After a delivery, the ask goes out on day 3, a nudge on day 10, and a final ask on day 30. First asks go to A Five Drywall (in person only) and Denali Quality Homes. Beauty Luxe is excluded from review asks under the standing never-pitch rule. Reviews land here as they arrive — nothing is shown until it is real.",
    "how.review-link": "The “leave a review” link lands here when the Google Business Profile is connected.",
    "how.towns": "We serve Wasilla, Palmer, Anchorage, Eagle River and the Mat-Su Borough — and the white-space towns: Sitka · Ketchikan · Homer · Kodiak · Bethel.",
    "form.s2": "AI Assistant", "form.s3": "Missed-Call Text-Back", "form.s4": "AI Phone Agent",
    "form.s5": "Automation / pipeline", "form.s6": "Content system", "form.s7": "Video, motion & UGC",
    "form.s8": "Marketing: ads, GBP, social", "form.s9": "Free homepage teardown", "form.s10": "Not sure yet",
    "form.warn": "Do not include passwords, full payment-card numbers, Social Security numbers or sensitive identity documents in your message.",
    "form.turnstile": "Spam check loads here when the Turnstile keys land — the form posts same-origin to the DCS Worker endpoint.",
    "form.nonews": "No newsletter, no automated sales sequence. “Not sure yet” is a perfectly good answer on budget.",
    "form.sent-ok": "Brief received — we’ll reply within one business day.",
    "form.sent-err": "The quote endpoint isn’t live in this preview — call (907) 414-7574 or text instead.",
    "footer.home": "Home", "footer.links": "Links", "footer.privacy": "Privacy", "footer.terms": "Terms",
    "stage.beat": "Beat {n} of 3"
  },
  es: {
    "skip": "Saltar al contenido",
    "nav.work": "Trabajo", "nav.menu": "Menú", "nav.start": "Empezar",
    "cta.start": "Empieza tu proyecto hoy", "cta.offers": "Ver ofertas iniciales",
    "hero.eyebrow": "Digital Consulting Studios · Wasilla, Alaska",
    "hero.h1a": "Un estudio.", "hero.h1b": "Cada punto de contacto.",
    "hero.sub": "Sitios web, presencia digital, publicidad y producción visual: diseñados para trabajar juntos. Para los negocios de oficio y servicio de Mat-Su.",
    "hero.scroll": "Desliza — la película es la página.",
    "commercial.eyebrow": "Comercial de DCS",
    "commercial.h": "El comercial va aquí.",
    "commercial.note": "El comercial de DCS de Thalia (unos 30–60 segundos) va aquí. Lo que ves ahora es el estudio de movimiento que ocupa su lugar — la marca Open Volume desplegándose en tres tiempos: sitio web, creativo vertical, presencia. Se reproduce una vez al entrar en vista. Puedes repetirlo.",
    "commercial.caption": "Concepto del estudio — estudio de movimiento",
    "commercial.play": "Reproducir el estudio", "commercial.replay": "Repetir",
    "commercial.pause": "Pausa", "commercial.resume": "Continuar",
    "commercial.score": "Música: nuestro propio jingle — el audio logo de DCS, a lo largo de todo el corte cuando llegue el comercial.",
    "samples.eyebrow": "Mira lo que hacemos",
    "samples.h": "Muestras, marcadas como muestras.",
    "samples.lead": "Cortes nuevos de Thalia — antes y después, UGC para oficios, gancho corto. Vertical 9:16, 30 segundos o menos, subtítulos integrados. Cada uno junto a su precio y una ruta para agendar una llamada.",
    "samples.tag": "MUESTRA",
    "samples.s1t": "Muestra de antes y después", "samples.s2t": "UGC para oficios", "samples.s3t": "Gancho corto",
    "samples.pending": "Corte nuevo de Thalia pendiente",
    "samples.s1h": "Muestra de antes y después", "samples.s2h": "UGC para oficios", "samples.s3h": "Gancho corto",
    "samples.s1d": "Archivos de diseño de tu nueva página principal — no es un sitio construido. Una ronda de revisión incluida.",
    "samples.s2d": "Un video vertical, un gancho, subtítulos integrados. Estilo de persona real, oficios y turismo.",
    "samples.s3d": "Un video corto, sin talento frente a cámara. El gancho que detiene el desplazamiento.",
    "samples.call": "Agenda una llamada",
    "samples.retired": "Las tres muestras retiradas de los prototipos de noviembre no se muestran.",
    "work.eyebrow": "Trabajo seleccionado", "work.h": "Sitios que hemos construido.",
    "work.lead": "Trabajo real que puedes abrir y juzgar tú mismo. Las capturas reales de estos trabajos llegan con el comercial — sin imágenes de stock.",
    "work.denali": "Constructora de viviendas · Construido por Digital Consulting Studios",
    "work.afive": "Contratista de drywall · Wasilla y Anchorage",
    "work.tor": "Construido por Digital Consulting Studios",
    "work.demo": "Página principal de demostración · Construido por Digital Consulting Studios",
    "work.visit": "Visitar el sitio",
    "menu.eyebrow": "El menú completo", "menu.h": "Un precio por línea.",
    "menu.lead": "Cada servicio que vende DCS, con su precio. Sin facturación por hora, sin facturas sorpresa. Apruebas el alcance y el precio antes de empezar. 50% para comenzar, 50% a la entrega. Todo es tuyo al lanzar.",
    "menu.websites": "Sitios web",
    "menu.w1": "Sitio Inicial", "menu.w2": "Sitio de Crecimiento", "menu.w3": "Sitio + Automatización",
    "menu.w4": "Sistemas personalizados", "menu.w5": "Página de aterrizaje", "menu.w6": "Maqueta de página principal",
    "menu.quoted": "Cotizado tras una llamada gratuita de alcance", "menu.call": "Agenda una llamada",
    "menu.ads": "Publicidad", "menu.a1": "Configuración de anuncios", "menu.a2": "Gestión de anuncios", "menu.a3": "Video de anuncios",
    "menu.video": "Video", "menu.v1": "Video UGC", "menu.v2": "Video sin rostro",
    "menu.ai": "IA y automatización", "menu.ai1": "Asistentes de IA", "menu.ai2": "Respuesta por texto a llamadas perdidas", "menu.ai3": "Agente telefónico de IA",
    "menu.content": "Contenido y diseño", "menu.c1": "Paquete mensual de contenido", "menu.c2": "Paquete de diseño", "menu.c3": "Jingle de marca / Audio logo",
    "menu.care": "Planes de cuidado", "menu.care1": "Cuidado", "menu.care2": "Cuidado de Crecimiento", "menu.care3": "Cuidado de Sistemas",
    "menu.care-note": "Cada proyecto incluye 30 días de Cuidado gratis. El Cuidado pagado nunca empieza automáticamente — comienza solo cuando lo eliges. Un correo cancela un plan.",
    "menu.entry": "Ofertas iniciales",
    "menu.e1h": "Maqueta de página principal", "menu.e1d": "Archivos de diseño de tu nueva página principal — no es un sitio construido. Una ronda de revisión incluida.",
    "menu.pay": "Pagar $60",
    "menu.e2h": "Video UGC — 30 segundos o menos", "menu.e2d": "Un video vertical, un gancho, subtítulos integrados.",
    "menu.pay2": "Pagar $150",
    "menu.e3h": "Video sin rostro — 30 segundos o menos", "menu.e3d": "Un video corto, sin talento frente a cámara.",
    "menu.pay3": "Pagar $60",
    "menu.doors": "Las puertas de pago son los enlaces de Stripe registrados del sitio actual; los montos se confirman contra los precios §15 antes del lanzamiento.",
    "how.eyebrow": "Prueba, no promesas", "how.h": "Cómo funciona este sitio.",
    "how.lead": "La película de arriba es movimiento impulsado por el desplazamiento, construido en el navegador — sin video de stock. El menú tiene precio línea por línea. El marcado de esquema permite que los buscadores lean cada dato de esta página. El formulario de abajo llega a un buzón real.",
    "how.reviews": "Reseñas de Google",
    "how.reviews-none": "Ninguna todavía. El motor de reseñas se lanza con el rediseño; las primeras solicitudes salen con el trabajo entregado.",
    "start.eyebrow": "Empieza aquí", "start.h": "Cuéntanos qué necesitas construir.",
    "start.lead": "Envía el encargo de abajo, o simplemente llama, escribe o envía un correo — cada consulta real recibe respuesta en un día hábil: una cotización, una pregunta, o un honesto “no somos el estudio adecuado para esto”.",
    "start.call": "Llamar (907) 414-7574", "start.text": "Escríbenos",
    "start.terms": "Precio fijo acordado por adelantado. 50% para comenzar, 50% a la entrega. Propiedad total entregada al lanzar.",
    "form.name": "Tu nombre", "form.email": "Correo electrónico", "form.phone": "Teléfono (opcional)",
    "form.service": "¿Qué necesitas?",
    "form.s1": "Sitio web para negocio",
    "form.budget": "Rango de presupuesto", "form.b5": "Aún no lo sé",
    "form.msg": "Cuéntanos sobre el proyecto",
    "form.msgph": "¿Cuál es el negocio y qué no está funcionando ahora?",
    "form.send": "Empieza tu proyecto hoy",
    "footer.hours": "Lunes a viernes, 9:00–18:00 AKST. La privacidad y los términos se trasladan del sitio actual.",
    "proof.eyebrow": "Prueba, primero", "proof.h": "Construido, enviado, en producción.",
    "proof.lead": "Trabajo real que puedes abrir y juzgar tú mismo. Sin afirmaciones que no podamos mostrarte — cada caso de abajo es un trabajo real, con el problema que resolvió y lo que se construyó.",
    "proof.afive-sub": "Contratista de drywall · Wasilla y Anchorage",
    "proof.problem": "Problema:", "proof.built": "Construido:",
    "proof.afive-p": "Un equipo establecido sin presencia web — cada cliente llegaba por recomendación, y nada aparecía en las búsquedas.",
    "proof.afive-b": "Sitio completo de marketing con servicios, galería de proyectos y preguntas frecuentes, llamada con un toque en el encabezado, un banner de presupuesto gratuito y una traducción completa al inglés y español para la clientela bilingüe del valle.",
    "proof.bl-sub": "Estudio de pestañas y cera · Wasilla",
    "proof.bl-p": "Una artista licenciada de pestañas y cera sin sitio web — su trabajo era difícil de encontrar para cualquiera que buscara.",
    "proof.bl-b": "Sitio del estudio en Next.js con menú de servicios animado, galería de antes y después, reseñas y botones de reserva conectados directamente a su sistema GlossGenius — sin cambiar su flujo de trabajo.",
    "proof.bl-visit": "Visitar beautyluxeak.com",
    "proof.testimonials": "Los testimonios con nombre — nombre del dueño, una cita y un número — están pendientes: se obtienen de los dueños y se muestran solo con su aprobación. Ninguno se muestra hasta entonces.",
    "proof.reviews": "Reseñas de Google: ninguna todavía. El motor de reseñas se lanza con este rediseño — las primeras solicitudes salen con el trabajo entregado. Mira cómo funciona este sitio.",
    "teardown.eyebrow": "Primer paso gratis", "teardown.h": "Una revisión gratuita de tu página principal.",
    "teardown.lead": "Antes de gastar nada: una auditoría escrita y corta de tu página principal actual — lo que un visitante ve en los primeros seis segundos, qué corregir primero y cuánto costaría corregirlo. Gratis, sin compromiso, sin secuencia de ventas después.",
    "teardown.l1": "Primera impresión — lo que un visitante entiende en seis segundos y lo que se pierde.",
    "teardown.l2": "Titular y llamada a la acción — ¿dicen lo que haces y qué hacer después?",
    "teardown.l3": "Experiencia en el teléfono — ¿puede un visitante llamar con un toque y la página se sostiene en un teléfono?",
    "teardown.l4": "Búsqueda básica — ¿pueden Google y las herramientas de búsqueda de IA leer lo que vendes y dónde estás?",
    "teardown.l5": "La lista de correcciones, en orden — qué cambiar primero y el precio de cambiarlo.",
    "teardown.ends": "La revisión termina en la Maqueta de Página Principal de $60 — el siguiente paso pagado, si quieres ver la nueva página diseñada antes de construirla.",
    "teardown.cta": "Quiero mi revisión gratis", "teardown.mockup": "Ver la maqueta de $60",
    "gallery.eyebrow": "Antes / después", "gallery.h": "Mira la diferencia que hace una maqueta.",
    "gallery.lead": "Una Maqueta de Página Principal es el diseño de tu nueva página — tus servicios, tus fotos, llamada con un toque — dibujado antes de construir nada. Estos son marcos de concepto que muestran el cambio; las capturas reales de antes y después llegan con la aprobación del cliente.",
    "gallery.before": "ANTES — concepto", "gallery.after": "DESPUÉS — concepto",
    "gallery.b1": "Una página que enumera servicios en un muro de texto. Sin botón de llamada arriba. Los visitantes se van a llamar a un competidor.",
    "gallery.a1": "El mismo negocio, rediseñado: un titular que dice lo que haces, llamada con un toque en el encabezado, servicios y fotos en orden.",
    "gallery.b2": "Una página de reservas enterrada a tres toques de distancia. Los clientes se rinden y llaman — o no.",
    "gallery.a2": "La reserva en la primera pantalla, conectada al sistema que el negocio ya usa. Sin cambiar el flujo de trabajo.",
    "gallery.b3": "Un sitio que se ve igual en el teléfono que en el escritorio — apretado, lento y difícil de leer.",
    "gallery.a3": "Construido pensando primero en el teléfono: una columna, botones del tamaño del pulgar, el número siempre a un toque.",
    "gallery.g1h": "Página principal para oficios", "gallery.g2h": "Página principal para servicios", "gallery.g3h": "Página principal pensada para el teléfono",
    "gallery.note": "Solo archivos de diseño — no es un sitio construido. Una ronda de revisión incluida. La maqueta no es un crédito para una página de aterrizaje o un sitio web. La puerta de pago es el enlace de Stripe registrado del sitio actual; el monto se confirma contra §15 antes del lanzamiento.",
    "work.afive-case": "Sitio completo de marketing con servicios, galería de proyectos y preguntas frecuentes, llamada con un toque en el encabezado, un banner de presupuesto gratuito y una traducción completa al inglés y español.",
    "work.eog": "Juego de navegador · I+D interno — un campo de pruebas técnico, no un trabajo para un cliente. Un juego de estrategia jugable en el navegador, construcción estática autocontenida con un flujo de arte interno. Su lugar en esta página está en revisión.",
    "work.eog-play": "Jugar la demo gratis",
    "services.eyebrow": "Lo que hacemos", "services.h": "Tres capítulos de un estudio.",
    "services.lead": "Estas son agrupaciones para encontrar cosas, no paquetes: cada servicio de abajo tiene su propio alcance y precio.",
    "services.c1h": "Sitios web y presencia local",
    "services.c1p": "Sitios rápidos, pensados primero para el móvil, para negocios de oficio y servicio. Llamada con un toque, páginas por zona de servicio, Perfil de Negocio de Google, solicitudes de reseñas. Construidos para convertir una búsqueda en una llamada.",
    "services.c1p2": "También: automatizaciones para el trabajo repetitivo — seguimiento de clientes, respuesta por texto a llamadas perdidas, informes — además de Perfil de Negocio de Google, páginas locales de SEO, reseñas y reservas en línea.",
    "services.c1l": "Precios de sitios web", "services.c1l2": "Planes de cuidado", "services.c1l3": "Complementos",
    "services.c2h": "Publicidad en redes sociales",
    "services.c2p": "Campañas de anuncios en Meta y Google, creadas y gestionadas: público objetivo, creativos, alineación con la página de aterrizaje y ajuste mensual con informes en lenguaje sencillo sobre lo que produjo tu inversión. La configuración es detallada: estructura de Business Manager, instalación de Pixel + API de conversiones, creación de público y el primer conjunto creativo.",
    "services.formula": "Cuando el gasto mensual en anuncios supera unos $5,000, la tarifa mensual es la tarifa del nivel o el 15% del gasto mensual total en anuncios, lo que sea mayor.",
    "services.spend": "El gasto en anuncios siempre es aparte. Pagas a Meta o Google directamente desde tu propia cuenta de anuncios por los anuncios mismos; DCS nunca retiene ni aumenta tu gasto en anuncios. Nuestra tarifa cubre solo estrategia, configuración y gestión, mes a mes, con un informe mensual incluido. Sin garantía de clientes, ingresos, retorno ni posición — nunca.",
    "services.formula-hold": "Redacción de la fórmula de anuncios: resolución pendiente.",
    "services.c3h": "Producción visual",
    "services.c3p": "Anuncios verticales estilo UGC con personajes animados, videos sin rostro, trabajo de movimiento y sistemas de contenido que convierten un insumo en publicaciones listas con revisión humana antes de que algo salga.",
    "services.c3l": "Niveles de video y derechos",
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
    "video.rights-note": "Los porcentajes de derechos de uso se trasladan del sitio actual — se confirman contra §15/§17 antes del lanzamiento.",
    "video.bundles": "Paquetes",
    "video.b1": "Paquete de 3 videos (−10%) — precio del paquete confirmado por escrito.",
    "video.b2": "Paquete de 5 videos (−15%) — precio del paquete confirmado por escrito.",
    "video.extras": "Extras",
    "video.e1": "Variación extra de gancho — precio por escrito.",
    "video.e2": "Material original adicional (cuando no está incluido) — precio por escrito.",
    "video.e3": "Video terminado adicional, mismo encargo — precio por escrito.",
    "video.e4": "Escritura de guion (Básico) — precio por escrito.",
    "video.e5": "Proporción adicional — precio por escrito.",
    "video.figures-note": "Las cifras en dólares de paquetes y extras se confirman contra la hoja de precios §15/§17 antes del lanzamiento — el texto de la hoja no está archivado aquí, así que no se imprime ninguna cifra.",
    "video.revisions": "Dos rondas de revisión en cada nivel; más rondas son un cambio pagado o cotizado. La misma pila de derechos, descuentos de paquete y límite de revisión se aplica a los videos sin rostro.",
    "menu.book-pending": "Agenda una llamada en línea: el enlace de programación llega aquí cuando se conecte el proveedor de reservas — llama al (907) 414-7574 o escribe para agendar ahora.",
    "care.eyebrow": "Planes de cuidado", "care.h": "Cuidado, solo si lo eliges.",
    "care.lead": "Cada proyecto incluye 30 días de Cuidado gratis. Después, elige un plan o vete — todo es tuyo de cualquier forma. El Cuidado pagado nunca empieza automáticamente; comienza solo cuando lo eliges.",
    "care.th-plan": "Plan", "care.th-included": "Qué incluye", "care.th-price": "Precio",
    "care.c1": "Gestión de hosting + SSL · Parches de seguridad, respaldos y corrección de errores · Monitoreo de disponibilidad y respuesta a problemas · Hasta 1 hora de ediciones de contenido · Informe mensual de salud",
    "care.c2": "Todo lo de Cuidado · Hasta 4 horas de cambios · Llamada mensual de revisión de rendimiento y SEO · Monitoreo de solicitudes de reseñas · Actualización trimestral de contenido",
    "care.c3": "Todo lo de Crecimiento · Monitoreo y ajuste de automatizaciones · Hasta 10 horas de trabajo de construcción · Respuesta prioritaria el mismo día · Revisión trimestral de estrategia",
    "care.cadence": "La cadencia: un informe de salud cada mes, una llamada de revisión de 30 minutos cada trimestre, una auditoría completa cada año.",
    "care.note": "Ningún plan de Cuidado pagado está preseleccionado. Los primeros 30 días gratis terminan sin ningún cargo a menos que elijas un plan. Un correo cancela un plan.",
    "care.cta": "Preguntar por los planes de Cuidado",
    "addons.eyebrow": "Complementos de crecimiento y marketing", "addons.h": "Complementos, con precio uno por uno.",
    "addons.lead": "Complementos mensuales que se suman a cualquier plan de cuidado — o funcionan solos en un sitio que construimos. Precios sencillos, sin contratos largos, cancela con un correo. Los precios de los complementos se confirman por escrito contra la hoja de precios §15/§17 antes del lanzamiento.",
    "addons.a1h": "Perfil de Negocio de Google",
    "addons.a1d": "Configuración o limpieza de tu perfil — categorías, fotos, servicios, zona de servicio — luego publicaciones mensuales, preguntas y respuestas y actualizaciones; los datos del perfil se mantienen; las posiciones varían.",
    "addons.a2h": "Gestión de redes sociales",
    "addons.a2d": "Contenido creado, programado y publicado por ti, con comentarios y mensajes respondidos en la voz de tu marca. Apruebas antes de que algo salga.",
    "addons.a3h": "Gestión de reseñas",
    "addons.a3d": "Cada reseña nueva monitoreada en Google y Facebook, con respuestas profesionales redactadas para tu aprobación — además de un flujo constante de nuevas solicitudes de reseñas.",
    "addons.a4h": "Páginas de contenido SEO local",
    "addons.a4d": "Páginas de servicio y de zona de servicio construidas para la búsqueda local: texto local real, marcado de esquema, enlaces internos — escritas para las búsquedas “cerca de mí” que los clientes realmente hacen. Las posiciones varían.",
    "addons.a5h": "Marketing por correo",
    "addons.a5d": "Configuración de boletín y correos de seguimiento en una lista que es tuya — plantillas, formularios de registro y un envío mensual que hace volver a los clientes.",
    "addons.a6h": "Analítica e informes",
    "addons.a6d": "Seguimiento de llamadas, seguimiento de formularios y un informe mensual de marketing en lenguaje sencillo: de dónde vinieron los clientes, cuánto costaron y qué hacer después.",
    "addons.a7h": "Reservas en línea",
    "addons.a7d": "Un sistema de reservas conectado a tu sitio — los clientes eligen un horario, el trabajo llega a tu calendario y los recordatorios salen automáticamente.",
    "addons.a7hold": "Alcance en espera: complemento de reservas vs instalación independiente — resolución pendiente.",
    "addons.a8h": "Actualización de sitio y fotos",
    "addons.a8d": "Menús, listas de precios, ofertas de temporada y fotos nuevas actualizados en una pasada — para que el sitio siempre coincida con lo que el negocio realmente vende.",
    "addons.quoted": "Precio confirmado por escrito",
    "addons.note": "La publicidad en redes sociales tiene precio en el panel de publicidad de arriba. El gasto en anuncios siempre lo pagas tú directamente a la plataforma.",
    "process.eyebrow": "Cómo funciona", "process.h": "Cuatro pasos. Sin misterio.",
    "process.s1h": "Llamada gratuita de alcance", "process.s1d": "20 minutos. Preguntamos lo que el negocio realmente necesita y decimos de inmediato si no somos los adecuados.",
    "process.s2h": "Cotización fija", "process.s2d": "Alcance escrito, precio fijo, fecha de entrega — aprobados antes de que empiece cualquier trabajo.",
    "process.s3h": "Lo construimos", "process.s3d": "Progreso en una URL real, no en reuniones de estado. Preguntas respondidas el mismo día.",
    "process.s4h": "Lanzamiento + cuidado", "process.s4d": "Sale en vivo, recibes la documentación y cada credencial, y el plan de cuidado lo mantiene sano.",
    "faq.eyebrow": "Respuestas directas", "faq.h": "Preguntas que nos hacen",
    "faq.q1": "¿Cómo puede un estudio pequeño entregar tan rápido?",
    "faq.a1": "Años construyendo nuestros propios productos significa que las partes repetitivas de una construcción web ya están resueltas — nuestras herramientas de prueba, despliegue y control de calidad están escritas y probadas en batalla. Dedicamos el tiempo a las partes específicas de tu negocio, no a reinventar la plomería. Cada entrega para el cliente es revisada y aprobada por una persona antes de enviarse, y siempre tienes a alguien a quien llamar.",
    "faq.q2": "¿El sitio web es mío?",
    "faq.a2": "Completamente. El dominio, la cuenta de hosting y el código son tuyos. Cada credencial y la documentación se entregan al lanzar. No retenemos sitios detrás de una tarifa mensual — los planes de cuidado son opcionales y cancelables en cualquier momento.",
    "faq.q3": "¿Y si no me gusta?",
    "faq.a3": "El primer pago cubre la construcción hasta un estado revisable. Si lo que ves no coincide con lo acordado por escrito, no pagas la segunda mitad y no debes nada más. Dos rondas de revisión están incluidas en cada paquete de sitio web y video; la Maqueta de Página Principal incluye una ronda de revisión.",
    "faq.q4": "¿Por qué es más barato que una agencia?",
    "faq.a4": "Sin oficina, sin equipo de ventas, sin gerentes de cuenta y automatización en las partes repetitivas. Pagas por la construcción, no por la estructura que la rodea.",
    "faq.q5": "¿Cuánto tarda?",
    "faq.a5": "Sitio Inicial: típicamente 1–2 semanas desde el alcance aprobado. Sitio de Crecimiento: 2–4 semanas. El trabajo de automatización depende de cuántos sistemas estén involucrados y recibe una fecha firme en la cotización escrita. Si una fecha va a moverse, lo sabrás por nosotros antes de que suceda.",
    "faq.q6": "¿Tengo que tomar un plan de cuidado?",
    "faq.a6": "No. Cada proyecto incluye 30 días gratis. Después, nada continúa y nada se cobra a menos que elijas un plan — el Cuidado pagado empieza solo si lo eliges. Si eliges uno, cancelarlo es un correo, en cualquier momento. Muchos clientes se gestionan solos. Solo no fingiremos que un sitio sin mantenimiento sigue rindiendo.",
    "faq.q7": "¿Qué significa un precio por línea?",
    "faq.a7": "Cada servicio tiene un precio, mostrado en el menú. El precio en el alcance escrito es el precio que pagas — 50% para comenzar, 50% a la entrega. Los planes mensuales se facturan a la tarifa mostrada y se cancelan con un correo, en cualquier momento.",
    "how.h1": "La página en la que estás",
    "how.p1": "Este sitio es la demostración de lo que DCS construye: movimiento impulsado por el desplazamiento, profundidad que responde al cursor y un menú con precios — todo en el navegador, todo en una página dentro del presupuesto de tamaño, todo legible por los buscadores debajo del movimiento.",
    "how.h2": "Automatización en nuestro propio embudo",
    "how.p2": "DCS usa su propio producto en sí mismo: el formulario de cotización de abajo llega a un buzón real, las llamadas perdidas reciben una respuesta automática por texto y cada entrega activa una solicitud de reseña. Esta página es el estudio de caso — los mismos sistemas, en nuestra propia puerta, funcionando donde puedes verlos.",
    "how.h3": "Estructurado para la búsqueda",
    "how.p3": "Cada dato de esta página — negocio, precios, horarios, zona de servicio, respuestas — también existe como datos estructurados (marcado de esquema) y en un resumen legible por máquinas, para que Google y las herramientas de búsqueda de IA puedan leerlo y citarlo con precisión.",
    "how.engine-h": "Cómo funciona el motor de reseñas",
    "how.engine-p": "Después de una entrega, la solicitud sale el día 3, un recordatorio el día 10 y una solicitud final el día 30. Las primeras solicitudes van a A Five Drywall (solo en persona) y Denali Quality Homes. Beauty Luxe está excluida de las solicitudes de reseñas bajo la regla permanente de no ofrecerle nada. Las reseñas llegan aquí cuando aparecen — nada se muestra hasta que es real.",
    "how.review-link": "El enlace de “dejar una reseña” llega aquí cuando se conecte el Perfil de Negocio de Google.",
    "how.towns": "Atendemos Wasilla, Palmer, Anchorage, Eagle River y el Borough de Mat-Su — y los pueblos de espacio en blanco: Sitka · Ketchikan · Homer · Kodiak · Bethel.",
    "form.s2": "Asistente de IA", "form.s3": "Respuesta por texto a llamadas perdidas", "form.s4": "Agente telefónico de IA",
    "form.s5": "Automatización / flujo de trabajo", "form.s6": "Sistema de contenido", "form.s7": "Video, movimiento y UGC",
    "form.s8": "Marketing: anuncios, GBP, social", "form.s9": "Revisión gratuita de página principal", "form.s10": "Aún no lo sé",
    "form.warn": "No incluyas contraseñas, números completos de tarjetas de pago, números de Seguro Social ni documentos sensibles de identidad en tu mensaje.",
    "form.turnstile": "La verificación antispam se carga aquí cuando lleguen las claves de Turnstile — el formulario se envía al endpoint del Worker de DCS en el mismo origen.",
    "form.nonews": "Sin boletín, sin secuencia automática de ventas. “Aún no lo sé” es una respuesta perfectamente buena para el presupuesto.",
    "form.sent-ok": "Encargo recibido — responderemos en un día hábil.",
    "form.sent-err": "El endpoint de cotización no está en vivo en esta vista previa — llama al (907) 414-7574 o escribe en su lugar.",
    "footer.home": "Inicio", "footer.links": "Enlaces", "footer.privacy": "Privacidad", "footer.terms": "Términos",
    "stage.beat": "Tiempo {n} de 3"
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
      document.querySelectorAll(".lang-btn").forEach(function (b) {
        var active = b.getAttribute("data-lang") === next;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      try { window.localStorage.setItem("dcs-lang", next); } catch (e) { /* private mode: session only */ }
      if (typeof pauseBtn !== "undefined" && pauseBtn && (seq.state === "paused" || motionPaused)) {
        pauseBtn.textContent = i18nGet(next, "commercial.resume");
      }
      syncBeatLabel();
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

    /* ----- commercial stage: scroll-driven sequence, plays once ----- */
    var stage = document.getElementById("stage");
    var scene = document.getElementById("stage-scene");
    var beatLabel = document.getElementById("stage-beat-label");
    var playBtn = document.getElementById("stage-play");
    var replayBtn = document.getElementById("stage-replay");
    var pauseBtn = document.getElementById("stage-pause");
    var STAGE_MS = 14000; /* design-direction §5: 0–14s timing targets */
    var seq = { state: "idle", progress: 0, timer: 0, startedAt: 0, autoPlayed: false };

    function syncBeatLabel() {
      if (beatLabel) beatLabel.textContent = i18nGet(lang, "stage.beat").replace("{n}", String(beatFor(seq.progress)));
    }
    function renderSeq() {
      if (!stage) return;
      stage.setAttribute("data-state", seq.state);
      stage.setAttribute("data-beat", String(beatFor(seq.progress)));
      syncBeatLabel();
    }
    function stopTimer() { if (seq.timer) { clearInterval(seq.timer); seq.timer = 0; } }
    function runTimer() {
      stopTimer();
      seq.startedAt = Date.now() - seq.progress * STAGE_MS;
      seq.timer = setInterval(function () {
        seq.progress = clamp((Date.now() - seq.startedAt) / STAGE_MS, 0, 1);
        renderSeq();
        if (seq.progress >= 1) { stopTimer(); seq.state = "done"; renderSeq(); }
      }, 50);
    }
    function playStudy() {
      if (reduced) { seq.progress = 1; seq.state = "done"; renderSeq(); return; }
      motionPaused = false;
      seq.state = "playing";
      pauseBtn.textContent = i18nGet(lang, "commercial.pause");
      renderSeq();
      runTimer();
    }
    function pauseAll() {
      stopTimer();
      motionPaused = true;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      if (seq.state === "playing") seq.state = "paused";
      pauseBtn.textContent = i18nGet(lang, "commercial.resume");
      renderSeq();
    }
    function resumeAll() {
      motionPaused = false;
      if (seq.state === "paused") { seq.state = "playing"; pauseBtn.textContent = i18nGet(lang, "commercial.pause"); renderSeq(); runTimer(); }
    }
    playBtn.addEventListener("click", function () {
      stage.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      seq.progress = 0; playStudy();
    });
    replayBtn.addEventListener("click", function () { seq.progress = 0; playStudy(); });
    pauseBtn.addEventListener("click", function () {
      if (seq.state === "paused" || motionPaused) { resumeAll(); } else { pauseAll(); }
    });

    /* scroll drives the sequence; taking the wheel cancels the timer */
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        if (!stage) return;
        var r = stage.getBoundingClientRect();
        var inView = r.bottom > 0 && r.top < window.innerHeight;
        if (inView && seq.state === "idle") {
          seq.progress = progressOf(r.top, r.height, window.innerHeight);
          renderSeq();
        }
        if (inView && seq.state === "idle" && !seq.autoPlayed && !reduced && r.top < window.innerHeight * 0.6) {
          seq.autoPlayed = true;
          playStudy();
        }
        if (!inView && seq.timer) {
          /* scrolled away mid-play: rest the timer; resume is explicit */
          stopTimer();
          seq.state = "paused";
          pauseBtn.textContent = i18nGet(lang, "commercial.resume");
          renderSeq();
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
    renderSeq();
    onScroll();
  })();
}

/* node-testable surface */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { clamp: clamp, lerp: lerp, progressOf: progressOf, beatFor: beatFor, I18N: I18N, i18nGet: i18nGet };
}
