# MAXAE — Redesign brief (trust-forward positioning)

**Source:** Live scrape of `https://maxae.es/` (Firecrawl, `markdown` + `branding`, `waitFor` 4000ms). **Workspace:** No local site repo detected (no `package.json` / Vite / React tree in this project root); treat web implementation as separate or future scaffold.

---

## 1. Snapshot of the current site (evidence)

| Element | What we see |
|--------|----------------|
| **Imaginary agent / IP** | **Vaexh** — “Agente de transformación” (platino, gafas oscuras, chaqueta con X dorada). Page title/OG: *Vaexh by MaXaé — 7 días para dejar de ser invisible*. |
| **Headline** | H1: *7 días para dejar de ser invisible*. Supporting: *Una llamada. Un plan. El día que tu marca renace.* |
| **Brand line** | *MaXaé · Branding Disruptivo* |
| **Tone (scraped)** | Branding profile: **bold**, **high energy**; audience framed as *young professionals seeking visibility*. Copy is confrontational (“ruido decorado”, “Autopsia de tu marca”, “resucitar”). |
| **Navigation** | Single-page flow in extract: primary story + CTAs; **no** explicit multi-page nav, legal, or “About” in the markdown body. |
| **Trust signals** | **Present (light):** one attributed-style quote (“Consultora de imagen · Madrid”), numeric claims (x12 visibilidad, +340% engagement, 3x clientes, 7 días). **Missing / weak for B2B trust:** named clients, logos, methodology depth, credentials of “directora creativa”, privacy/terms, independent proof, risk reversal. |
| **Visual system (branding output)** | **Scheme:** dark. **Colors:** background `#000000`, text `#FFFFFF`, primary/accent `#FF006E`, secondary `#66002C`, link `#800037`. **Fonts:** **Plus Jakarta Sans** (headings), **DM Sans** (body). **UI:** square corners (`0px` radius), Tailwind-classified stack, pink glow on primary button. **Imagery:** Vaexh hero/portrait, MaXaé logo. |

---

## 2. Critique — trust and professionalism vs dark / secret / playful

**What works for memorability:** Strong visual contrast, a clear “invisible → inevitable” arc, a structured 7-day protocol, and a single primary conversion path (“Quiero empezar” / “Agendar llamada”).

**What erodes trust for serious buyers (consulting, corporate adjacency, high-ticket personal brand):**

1. **Secrecy-adjacent metaphors** — “Autopsia”, “resucitar”, “hidden” vibes in the *five methods* vocabulary (see §5) read as intrigue-first. For buyers evaluating *risk*, that can signal opacity instead of rigor.
2. **Anonymous social proof** — One quote without a full name or company weakens credibility versus even two tight, named micro-case bullets.
3. **Undifferentiated stats** — Multipliers without baseline, period, or methodology note trigger skepticism; they read as marketing decoration unless anchored.
4. **Mascot-led hero** — Vaexh is distinctive but can **crowd out** the human principal (you) and **dilute** “who is accountable for outcomes.” For trust-forward positioning, the principal should own the promise; the agent can be a **mnemonic**, not the **contracting party**.
5. **No trust scaffolding** — Missing obvious B2B hygiene: process transparency, deliverables, what happens on the call, data handling, typical client profile, and “who this is / isn’t for.”

**Strategic tension to resolve:** *Disruptive* energy is compatible with premium **if** paired with **clarity, bounded claims, and visible process**. Without that, the palette (black + hot magenta) plus “agent” fiction risks “playful / cult of personality” rather than “expert partner.”

---

## 3. Recommended information architecture

Assume a **small, credible** site (5–7 top-level intents). Order reflects trust-first scanning.

| Page / route | Purpose |
|--------------|---------|
| **Home** | Clear ICP, outcome, proof, process preview, one primary CTA (call / apply). |
| **Method** (or “Framework”) | Named, **transparent** methodology — maps §5 to plain-language stages; no mystique dependency. |
| **Results** | 3–6 case snapshots: role, starting state, intervention, **measurable** outcome, quote + name where allowed. |
| **About / Principal** | Who leads delivery, background, editorial POV; photo; optional short Vaexh sidebar as “visual metaphor,” not legal offer owner. |
| **Services / Engagement** | What’s included in 7 days (deliverables), what’s not, prerequisites, price band or “from,” next steps. |
| **FAQ** | Objections: time, fit, “is this coaching or creative,” data, refunds, typical timeline beyond day 7. |
| **Contact / Book** | Scheduler + short form; expectations for the call. |
| **Legal** | Privacy, cookies if applicable, terms for services/deposits. |

**Home sections (linear story):** Hero (outcome + ICP) → Proof strip → Method overview (3 steps max above fold on desktop) → “How we work” → Results → About snippet → CTA → Footer with legal.

---

## 4. Hero narrative and supporting sections (copy direction)

**Hero (direction, not final copy):**

- **Lead with the buyer’s status change**, not the mascot: e.g. *From overlooked expert to the name people recommend* — Spanish equivalent should sound **confident**, not **cinematic-villain**.
- **Subhead:** One sentence on **mechanism** (positioning + distribution + creative system), not metaphor pile-up.
- **Primary CTA:** *Book a fit call* / *Ver si encaja* — secondary: *See the 7-day map* (anchor or Method page).

**Supporting sections:**

1. **“Who this is for” / “Not for”** — Filters increase trust; they signal you turn down mis-fit revenue.
2. **“What you leave with”** — Bullet deliverables (voice guide skeleton, content pillars, profile positioning, visual direction, etc.) — **concrete**, not “magnetic content” alone.
3. **“How the 7 days work”** — Day-by-day is fine if each day has a **visible output artifact**.
4. **Proof** — Named where possible; otherwise “Role + industry + region” minimum.
5. **Principal voice** — Short first-person paragraph: why you built this, what you saw fail in “posting every day” strategies (ties to current quote on site without repeating anonymous pattern).

---

## 5. “Five methods” → MAXAE mapping (trust-forward renames)

Reframe each lever so it signals **clarity and client agency**, not **insider secrecy**.

| Original concept | Trust-forward label (examples) | What it means for the site |
|------------------|--------------------------------|----------------------------|
| **Flip status** | **Reframe the category** / *Cambio de marco* | Show *before/after* perception in the buyer’s market (how peers describe them). Copy: teach the **new frame** in plain language. |
| **Hijack myth** | **Challenge a common wrong belief** | Name the myth (“posting daily = pipeline”) and **replace** with your evidence-based model — not a “gotcha,” a **correction**. |
| **Hidden door** | **The non-obvious leverage point** | Present as **diagnostic** (“the lever is X for your profile”) — optional gated **checklist** PDF instead of “secret door” mystique. |
| **Ritual** | **Repeatable practice** / *Sistema semanal* | Rituals that are **documented** (steps, timebox, templates) read as **professional ops**, not esoteric. |
| **Superpower** | **Signature capability** / *Promesa singular* | One sharp sentence: *what only you compound over time* — grounded in **past work**, not prophecy. |

**Site voice rule:** Replace “secret / hidden / exclusive club” with **“non-obvious until explained”** — explain enough that a skeptical buyer feels **respected**.

---

## 6. Visual direction — trustworthy B2B / consulting patterns

**Reference patterns (conceptual, not prescriptive URLs):**

- **Editorial consulting:** generous whitespace, restrained accent color, **one** display moment (hero or single band), serif or humanist sans for gravitas on headings.
- **Productized services:** clear stepped timeline graphics, iconography that looks **operational** (not gaming UI), case cards with **metrics + context**.
- **Premium personal brand:** large photography of the **principal**, restrained motion, **no** neon-on-black for body text blocks.

**Palette / type evolution from current scrape:**

- Keep **one** brand accent if magenta is equity — but **narrow** its use (CTAs, key highlights); shift large surfaces to **near-black or deep charcoal** with **warm off-white** text alternatives for long reading.
- Consider pairing **Plus Jakarta Sans** or **DM Sans** with a **second heading** font with more editorial weight **or** use weight/size discipline only — avoid “startup meme” pink glow on every interactive.

**Motion & tech (R3F / shaders / liquid-glass):**

| Use subtly | Avoid |
|------------|--------|
| **Hero-only** ambient (paper texture, soft parallax on the diorama asset — §7) | Full-page shader that **hurts readability** or **CPU** on corporate laptops |
| **One** liquid-glass **panel** behind a **single** CTA or testimonial | Glassmorphism on **dense** text or **forms** |
| **Scroll-linked** depth on **Method** page as “delight” | Competing **three** WebGL scenes; **auto-play** heavy loops above fold |
| **Reduced motion** `prefers-reduced-motion` paths | Motion as a **substitute** for content |

**Rule:** Effects must **answer** “does this increase comprehension of the offer?” If not, cut.

---

## 7. Paper-diorama video as hero asset

- **Role:** Primary **metaphor** for *craft, layers, intentionality* — aligns with “built, not decorated” without saying “secret.”
- **Execution:** Short loop (6–12s) or static **poster frame** + play; **caption** overlay with **value** (what the visitor gets), not only mood.
- **Accessibility:** Pause control, no seizure-inducing flashes; provide **still** fallback (image) for `prefers-reduced-motion`.
- **Narrative handoff:** Cut from diorama to **your** face or **client outcome** within first scroll — so the metaphor **lands** then **converts**.

---

## 8. Implementation note (repo)

This Cursor workspace **does not** currently contain an application codebase for MAXAE. **If** you add one later: **Vite + React** (or Next.js if SEO/blog matters) is a natural fit for optional R3F in **isolated** routes/components; keep marketing pages **static-first** for performance and crawlability.

---

## 9. Optional research workflow (tools)

- **Mobbin MCP (install):** [https://mobbin.com/mcp#install](https://mobbin.com/mcp#install) — use to **sample** mobile patterns for booking flows, pricing clarity, and FAQ layouts from production apps (reference only, not copy).
- **awesome-design-md:** [https://github.com/VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) — curated design references / markdown-oriented design resources for **IA and component** inspiration when paired with your own brand rules.

---

## 10. Priority actions (for the next design pass)

1. **Rebalance hero:** Principal-led promise + diorama as craft signal; Vaexh demoted to **brand spice** with explicit “metaphor” framing if kept.
2. **Upgrade proof:** Minimum viable trust = **two** named-or-specific cases + **one** “what we did in 7 days” artifact list.
3. **Rename and expose the five methods** using the trust-forward vocabulary in §5 on a dedicated **Method** page with **no** dependency on mystery.

---

*End of brief.*
