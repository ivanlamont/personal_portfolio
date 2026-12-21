# Design notes: "On the record"

## Concept

Ivan's platforms rest on one idea: one ledger, every number traceable, an auditor who checks it to the penny.
This site applies that idea to Ivan himself. It reads like a well-made annual report or a broadsheet profile:
warm paper, ink-black serif type and a single oxide-red accent used like an auditor's tick. Every claim on it is
specific, and every figure carries its source underneath ("GitHub contribution calendar, Dec 2025 to Dec 2026";
"Co-Authored-By trailers, counted on HEAD"). The executive register comes from the editorial typography and the
restraint. The engineering credibility comes from real data drawn as real charts: a live-data GitHub calendar
(9,415 contributions, active on 327 of 365 days), the share of each repository's commits co-authored with
Claude, and a plain count of how many active repositories use each tool. The headline sums up the pitch:
**"Executive judgment. Engineer's hands."**

## Positioning and narrative

The four roles in the brief are made explicit, then proved rather than asserted.

1. **Executive.** Thirty-five years in financial systems and more than twenty at executive level (CTO of GoCar in
   2004, sixteen years a Director at BTIG, VP at Jordan Park, CTO of Dangan Technology). Both figures lead the
   home ledger and the hero copy, and both come from one constant, `tenure` in `src/content/facts.ts`, with its
   source line beside it. Accountability for numbers, a client base migrated onto Advent Geneva, a team of twelve
   at GoCar, and deliberately small teams today ("why must this be done by a human?").
2. **Forward-deployed engineer.** The "Expiration Friday" story (the BTIG options tool he built unasked, still
   in production) is the signature anecdote. It appears on Home and in full on Career.
3. **Solutions-finder.** GoCar (a world-first GPS tour car, TIME 2004, two patents) and a complete
   prime-brokerage platform in seven months.
4. **Frontier AI builder.** A full page on *how* he builds with Claude: specs, parallel worktrees, tests as the
   contract, a human accountable. It also shows what Claude does *inside* his products, and the deterministic
   guardrails ("The LLM is never the security boundary"). **Agent groups** are the distinguishing technique and
   get their own night section on `/ai` (anchor `#agent-groups`) with a teaser and the same diagram on Home: a
   spoken instruction crosses from the continuous side (speech) to the discrete side (a structured, confirmed
   instruction) through an interpreting agent, an independent monitoring agent checked against the transcript,
   deterministic read-back and execution, and an audit trail. The diagram is plain HTML (an ordered list in a
   captioned figure), so it reads in order to a screen reader and reflows to a vertical flow on a phone. It is
   described from AgentKit and Concierge at architecture level only: no code, prompts, internal names or clients.

**Independent, not the company.** Ivan speaks for himself, never as "we" for Dangan or ARX. He is presented as an
independent CTO, technical leader and advisor whom firms engage; Dangan Technology is his current CTO title and
the owner of the platform, ARX Prime Brokerage its first customer. The flagship headline puts his own part first:
"I designed every layer and wrote the code. A prime broker runs on it."

Voice: first person, plain, wry where Ivan is wry. I reuse his own lines wherever they exist and quote them
verbatim. No adjectives where a number will do, and no "rockstar" tone. The doctrine (record, compute,
orchestrate, confirm, verify) recurs as a visual motif, because it is the clearest expression of his judgment.

Ivan's corrections (20 Dec), and his revisions after choosing this version, are applied throughout. GoCar is
**CTO, GoCar (2004)**. He is **CTO, Dangan Technology (since Feb 2026)** and a
**consultant and advisory board member at ARX Prime Brokerage**, never "CTO of ARX" or "President & CTO".
Jordan Park appears as a past role (2024 to Feb 2026). Education is an **MA, Trinity College Dublin**. Advent
runs until March 2007 and BTIG from March 2007 to March 2023. Ringer is something he *uses*. A test in
`src/test/content.test.ts` fails the build if any of the forbidden claims reappear: an education claim he never pursued, the call-centre
client's name, "CTO of ARX", "President & CTO", Ringer contributor, Kafka/Aspire as current tools, GCP, "twenty-five
years", "founding engineer" (GoCar), or copy that speaks as the company ("We build", "Our first customer").

## Information architecture

| Route | Purpose |
|---|---|
| `/` | The brief: hero and portrait; "The record" (six sourced figures, tenure first); four roles; three flagship cards; contribution calendar; the five-step doctrine with the agent-group teaser and diagram; mini career; call to action |
| `/work` | Case files for the platform he designed and built: Investrlot, The ARC, Frontier (sticky proof panel and narrative); supporting systems (Auditor, Concierge, AgentKit, Auditable, loaders, hagrid); AWS and Azure estate; tools in use, by repository count |
| `/ai` | Building with Claude: the shift (his quote); the method in four steps; agent groups (diagram and six principles); the evidence (co-authorship share, hockey-stick year chart, model names); Claude inside the product; guardrails; voice AI in production; AI-ATC research; certifications |
| `/career` | Timeline from Dublin to Dangan; the Expiration Friday story; how he leads; principles; credentials and recognition |
| `/personal` | Aviation (in proportion, with crossover to AI-ATC); chess; guitars and Ring Zero; refereeing and Manchester United |
| `/contact` | Form (endpoint-based, honeypot, accessible validation) plus direct links |

The old URLs (`/FinancialServices`, `/ArtificialIntelligence`, `/Tech` and the rest) still work, as static
redirect pages and as client-side redirects. Unknown paths get a 404 page in the site's voice.

## Visual system

- **Colour:** paper `#f3efe6`, ink `#12161c`, secondary ink `#3a424d` (about 9:1 on paper), tertiary `#59616c`
  (about 5.5:1), and an oxide accent `#a3341b` (about 6:1, AA for text). Dark "night" bands (`#0f1419`) hold the data
  sections and the footer, with a lighter accent `#f08a5d` on dark. The contribution calendar uses an
  ink-to-ember ramp instead of GitHub green, so it reads as part of the brand.
- **Type:** Newsreader (variable serif) for display and body, IBM Plex Sans for interface labels, and IBM Plex
  Mono for evidence lines and data. All are self-hosted Latin subsets, and the body face is preloaded.
- **Motifs:** numbered rubrics ("01 The short version"), double rules over ledgers, and the tick mark on every
  sourced figure. Italic accent phrases in headlines ("*from the ledger up.*") give each page one memorable line.
- **Photography:** the grey-wall headshot as the "official" portrait; the Transamerica skyline as a full-bleed
  band on Career; the desk shot on the AI page; the corridor shot on Contact; the smiling skyline shot on the home
  call to action. The briefcase photo was not used because of its cluttered kitchen background. Stock images from
  the old site (Corsair, referee, concert crowd) were dropped.
- **Motion:** almost none, by design. Only link and arrow micro-interactions run, and all of them are switched
  off under `prefers-reduced-motion`.
- **Responsive:** fluid type scale (`clamp`), with layouts tuned at 390, 820 and 1440 px. On phones the
  contribution calendar scrolls sideways and opens on the most recent weeks. Charts are real `<table>`s with
  visual bars, so they read correctly in a screen reader.

## Stack decisions

- **React 19, React Router 7 and Vite 8, plus plain CSS with custom properties.** Chakra v2, Emotion,
  framer-motion, react-spring, Formik/Yup, axios, Font Awesome, chroma-js and react-youtube were removed. The
  design is bespoke, so a component library would have cost more than it gave.
- **Build-time prerendering** (`scripts/prerender.mjs`). Each route is rendered with `react-dom/server` into
  its own HTML file, with its own title, description, Open Graph tags and JSON-LD (Person on the home page).
  The pages work without JavaScript, index well and paint fast. The client hydrates only when the markup
  matches the URL. React 19's hoisted resource hints are moved into `<head>`. Both of these fixes came from a
  hydration bug I caught with the screenshot tool's console capture.
- **Images:** `scripts/images.py` crops and resizes the photos into WebP `srcset`s (EXIF stripped) and emits a
  typed manifest.
- **Contact:** the same `VITE_CONTACT_ENDPOINT` approach as before, with the same field names
  (`firstName, email, type, comment`) plus `organisation`, so an existing handler keeps working. It adds a
  honeypot field and accessible, focus-managed validation.
- **Tests (41):** every route renders with exactly one h1, alt text and SSR output; navigation, the mobile
  menu, redirects and the 404 page work; contact validation and submission behave correctly; and the content
  guard and data-consistency checks pass.

## What I cut, and why

- **Skills-bar collages and logo walls** (languages.json, tech.json, principles.json pages). These sold "a
  programmer". They are replaced by an honest usage count ("in how many of 27 active repositories") and by the
  products themselves.
- **The separate Education, Mobile, Manager and Principles pages.** Their best material (Trinity, GoCar and
  mobile history, the "herding cats" leadership philosophy, the principles) is folded into Career, where it
  supports the executive narrative instead of diluting it.
- **An education reference to a programme he never pursued, everywhere.**
- **YouTube embeds.** They are replaced by links, which saves around 1 MB of third-party script per page and
  avoids tracking. The flight videos are linked from Personal.
- **The notary commission, Manchester United photos and other trivia** are omitted or cut to a line. Hobbies
  get one page and stay in proportion.
- **The runtime colour-scheme JSON and "Loading..." screen.** They are gone; content is in the HTML.

## Open questions for Ivan

1. **Domain:** resolved: https://ivan.maltino.net (default in scripts/prerender.mjs; override with `SITE_URL`).
   links and the sitemap.
2. **Naming BTIG:** the site names BTIG on Career and Home. The ARX copy says "a major Wall Street firm". Is
   naming it OK?
3. **Jordan Park:** the site lists it as a past role (2024 to Feb 2026) with a one-line description, and no AUM
   figure. Is that wording right?
4. **Advent:** the site says he "built the first Windows user interface for Geneva" and was there until March
   2007. Please confirm the wording, and when he joined.
5. **Early dates:** exact years for the Dublin employers, Robertson Stevens and Conifer are unknown, so the site
   says "early 1990s", "late 1990s" and "early 2000s".
6. **GoCar:** resolved. The site now says "CTO, GoCar (2004)", his first executive role.
7. **Trinity:** the site says "MA, Trinity College Dublin (Computer Science)". Confirm the subject wording and
   whether a year should be shown.
8. **Left out pending confirmation:** Fintech Sandbox admission (Oct 2026), ARX regulatory status, market-data
   vendor names, CentralCasting / The Noveloptica, and FINRA licences. Any of these can be added in a
   line or two.
9. **The voice agent:** the site says it is "live in production" and replaced the call centre in full. Is it
   still live?
10. **Contact categories:** "A platform or product to build", "A system or project that needs rescuing",
    "Advisory, board or leadership conversation", "Bringing Claude and AI agents into production", "Something
    else". Do these match the conversations he wants?
11. **Personal email:** the site shows `ivanlamont@yahoo.com` as on the old site. Would he prefer a domain
    address?
12. **GitHub figures** are a snapshot taken on 20 Dec 2026. Refresh them before launch, or automate it in CI.
