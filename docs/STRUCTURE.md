# Site Structure, Flow & Animations (draft v1 — 2026-12-20)

Flow and motion patterns adapted from dennissnellenberg.com; content depth from case-study-led engineer portfolios. Not a copy: every pattern is reinterpreted for a backend developer.

## 1. Sitemap

```
/                     Home
/work                 All projects (filterable)
/work/[slug]          Case study (vetora, trionova, trionova-hackathon, trionova-v2, cosom)
/about                About, journey, how I work
/contact              Contact form
/resume               Resume (PDF view + download)
/404                  Not found
```

## 2. Global elements (every page)

| Element | Behaviour | Animation |
|---|---|---|
| **Preloader** (first visit only) | Short "boot" sequence, < 1.2 s, then reveals page. Skipped on repeat visits (sessionStorage) and on reduced motion | Lines type in: `GET /dhanush-lingam` → `200 OK`, or greetings cycling: Hello · வணக்கம் · नमस्ते. Panel slides up with curved bottom edge |
| **Header** | Logo left ("© Code by Dhanush"), links right (Work, About, Contact), location badge | Logo text swaps on hover. Links get a small dot underline |
| **Floating menu button** | Header hides after scrolling past the hero; a round magnetic "menu" button appears top-right | Button scales in. Opens a side panel menu with staggered links + socials |
| **Page transitions** | Between every route | Dark curtain slides up, shows the target page name in the centre, slides away (GSAP timeline, ~0.8 s) |
| **Smooth scroll** | Lenis on desktop; native on touch / reduced motion | — |
| **Magnetic buttons** | Primary CTAs follow the cursor slightly | Elastic return on mouse leave. Desktop only |
| **Footer** (sticky reveal) | "Let's work together" + big round CTA, email / phone pill buttons, socials, local time "Tamil Nadu · IST 21:41", version/year | Footer is revealed underneath the last section (parallax), CTA circle magnetic |

## 3. Home page — section flow

| # | Section | Content | Animation |
|---|---|---|---|
| 1 | **Hero** | Name (very large), role "Junior Backend Developer", 1-line intro, location, CTAs: View my work / Download resume, GitHub + LinkedIn | Name revealed line-by-line (masked slide-up). Big horizontal **name marquee** ("Dhanush Lingam —") that speeds up / reverses with scroll direction. Optional: small animated request→response line or terminal card (keep LCP light) |
| 2 | **Intro statement** | 2–3 sentence positioning paragraph + "About me" round button | Words fade from 20 % to 100 % opacity as you scroll (scrubbed). Button magnetic |
| 3 | **Selected work** | 4 rows: Vetora, Trionova, Hackathon, Trionova V2 — title, category, role, year. "More work" button | Desktop: hovering a row shows a **floating preview image** that follows the cursor + small "View" circle. Rows dim except hovered one. Mobile: stacked image cards |
| 4 | **Technical highlights** (differentiator) | 4 panels: Payment flow (Cashfree), Form processing & validation, Performance optimisation, Third-party integrations. Each: short text + original diagram + sanitized snippet | **Pinned section**: panels change as you scroll; SVG diagram lines draw in (stroke-dashoffset), request "packets" travel along arrows. Mobile: un-pinned, stacked |
| 5 | **Experience** | Timeline: Trionova Technologies → Trionova Innovations, PHP Developer, dates, key responsibilities | Vertical line draws with scroll; entries slide in. Dates data-driven ("Present" until end date) |
| 6 | **Skills** | Groups: Backend, Frontend, Databases, Integrations, Performance & SEO, Tools & Deployment. Two tiers: *Professional* / *Working knowledge* | Groups stagger in. Optional slow horizontal tech-name marquee (text, monochrome — no colourful logos) |
| 7 | **GitHub** (when data exists) | Profile + 3–4 personal repos, fetched at build time | Simple fade-up |
| 8 | **Footer CTA** | See global footer | See global footer |

## 4. Work page `/work`

- Heading: e.g. "Production work, explained."
- Filter: All · Backend · Frontend / Interactive · CMS & SEO (with counts)
- **List / Grid toggle** (list = rows with hover preview, grid = image cards)
- Each item: name, category, role, stack (3 key items), year, live link
- Animation: filter changes animate with GSAP Flip; rows stagger in

## 5. Case study page `/work/[slug]`

| Block | Content | Animation |
|---|---|---|
| Hero | Title, one-line summary, meta row: Role · Stack · Year · Live site | Title masked reveal |
| Hero image | Desktop screenshot (approved only) | Parallax scale-down on scroll |
| Overview / Business requirement | What the client needed | Fade-up |
| My role | Honest scope of what I did | — |
| Architecture | Original diagram (request flow, DB schema, integrations) | Diagram draws in |
| Key features | 3–5 items | Stagger |
| Challenges → Solutions | Paired cards: problem / what I did / why | Reveal per pair |
| Results | Only verified metrics (PageSpeed reports) — else omitted | Count-up numbers only if verified |
| Screens | Desktop + mobile screenshots | Horizontal drag/scroll gallery |
| Learnings | 2–3 points | — |
| Next case | Big link to next project | Hover preview image; click triggers page transition |

## 6. About page `/about`

1. Hero statement ("Helping businesses run on reliable backends" — wording TBD) + photo with parallax
2. My journey (short, human) — joined Jan 2026, company transition, what I learned
3. How I work — 3 blocks: **Backend** (Laravel, APIs, MySQL) · **Integrations** (payments, email, analytics) · **Performance & SEO**
4. Currently learning — Node.js, Express, PostgreSQL
5. Education & certifications (only after details are provided)
6. Footer CTA

## 7. Contact page `/contact`

- Big heading "Let's start a conversation"
- **Numbered conversational form**: 01 What's your name? · 02 What's your email? · 03 Company (optional) · 04 Your message — then a round "Send it!" button
- Side column: email, LinkedIn, GitHub, location, local time
- Server-side validation (Zod), honeypot + rate limit, email via Resend
- States: sending (button spinner), success (inline message + checkmark draw), error (field messages, retry)

## 8. Other pages
- **/resume**: embedded PDF + download button (also linked in hero/nav)
- **/404**: "404 — route not found" styled like an API error response, link home

## 9. Visitor flows

| Visitor | Path |
|---|---|
| Recruiter (30-sec scan) | Hero → Download resume, or Hero → Selected work → Contact |
| Hiring manager | Hero → Work → Case study (Vetora) → Next case → Contact |
| Technical interviewer | Technical highlights → Case study architecture → GitHub |

## 10. Motion rules

- Easing: one custom ease for everything (e.g. `power3.out` / cubic-bezier(0.76, 0, 0.24, 1) for transitions)
- Durations: micro 0.2–0.3 s · reveals 0.6–0.9 s · page transition ≤ 0.9 s
- Animate only `transform` and `opacity`
- GSAP/Lenis loaded client-side only; ScrollTrigger sections lazy-initialised
- `prefers-reduced-motion`: no preloader, no smooth scroll, no pinning, no marquee — simple fades only
- Touch devices: no cursor follower, no magnetic buttons, no pinning on small screens
- Content must be readable with JS disabled (SSR/SSG)

## 11. Build priority

- **v1:** Global (header, menu, transitions, footer), Home sections 1–6, Work, 3 case studies (Vetora, Hackathon, Trionova), About, Contact, Resume, 404
- **v1.1:** Trionova V2 + Cosom case studies, GitHub section, preloader polish
- **Later (optional):** blog, admin panel, contact message dashboard
