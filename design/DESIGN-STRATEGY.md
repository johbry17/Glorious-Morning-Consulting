# Glorious Morning Consulting
## Design Strategy, Brand Identity & Creative Direction

*Prepared December 2026*

---

## Table of Contents

1. [Executive Assessment](#1-executive-assessment)
2. [Findings: Existing Website Implementations](#2-findings-existing-website-implementations)
3. [Assessment: Portfolio and Demonstrated Capabilities](#3-assessment-portfolio-and-demonstrated-capabilities)
4. [Recommended Positioning and Messaging](#4-recommended-positioning-and-messaging)
5. [Analysis: The Three Brand Illustrations](#5-analysis-the-three-brand-illustrations)
6. [Creative Direction A — "The Natural Inquiry"](#6-creative-direction-a--the-natural-inquiry)
7. [Creative Direction B — "First Light"](#7-creative-direction-b--first-light)
8. [Creative Direction C — "The Dispatch"](#8-creative-direction-c--the-dispatch)
9. [Comparison and Final Recommendation](#9-comparison-and-final-recommendation)
10. [Recommended Information Architecture](#10-recommended-information-architecture)
11. [Sample Copy](#11-sample-copy)
12. [Decisions Before Implementation](#12-decisions-before-implementation)

---

## 1. Executive Assessment

### The Practice

Glorious Morning Consulting is an independent analytical practice at a distinctive and potentially very interesting professional moment. It is not a startup consultancy trying to compete with McKinsey. It is not a freelancer's service page. It is something more specific: a single-practitioner intellectual enterprise built on the intersection of technical analytical rigor and genuine, substantive knowledge of the subjects being analyzed.

That intersection is the whole argument. It is what distinguishes the practice from someone who learned Python at a bootcamp, and from an environmental policy expert who cannot write a data pipeline. It is worth making that argument loudly and confidently, rather than presenting the two halves separately and hoping visitors connect them.

The practice is building a body of work rather than a client roster. The pipeline projects — Power Shift (South Africa's energy transition), Between the Reefs (USVI environmental oversight), Life Was Better (thirty years of American progress and decline), The Aid Ledger (USAID and foreign assistance), Capital Complaints (DC 311 response), The Invisible River (DC urban hydrology) — are, taken together, the beginning of a genuinely distinctive independent research portfolio. They span energy transitions in Africa, environmental vulnerability in the Caribbean, longitudinal American social statistics, and the urban geography of a capital city. They are interesting. They are substantive. They are the kind of work a curious, well-read, analytically rigorous person undertakes because the question is worth asking.

The website's job is to communicate that character: the curiosity, the rigor, the range, and the ability to explain complicated things clearly. It should attract the kind of clients and collaborators who value that combination — nonprofits with real policy questions, environmental organizations that need more than a dashboard, researchers who need an analytical partner, not just a vendor.

### The Central Challenge

Both existing implementations treat the website as a service directory with a distinctive visual skin. The design is better than average, but the underlying structure — services, projects, about, contact — is conventional. A prospective nonprofit client landing on either site would see a competent, well-presented consulting practice. They might not see what makes it unusual or particularly worth engaging.

The design strategy challenge is to build a visual and informational identity that communicates the distinctive character of the practice without requiring the visitor to read the full about page to understand it.

### What Should Be True of the Finished Site

- A nonprofit director or policy researcher arriving at the homepage should immediately understand what kind of mind is behind the work.
- The visual identity should be distinctive enough to be remembered.
- The copywriting should feel like it was written by a specific person with a specific point of view, not by a marketing team.
- The site should accommodate growth without requiring redesign.
- It should work on static hosting (GitHub Pages) with no backend dependencies.

---

## 2. Findings: Existing Website Implementations

Both implementations were inspected in full: source HTML, CSS, and all pages. The live sites at https://johbry17.github.io/Glorious-Morning/ (Version A) and https://johbry17.github.io/Glorious-Morning-Alt/ (Version B) were also reviewed.

### Version A — What Works

**Typography system.** Version A uses a three-font stack: Playfair Display (display), Source Serif 4 (body), and Inter (UI). The choice of Source Serif 4 as the body font is excellent — it has the warmth and readability of a scholarly publication, it supports italics well, and it creates a genuinely editorial atmosphere. This is Version A's most significant advantage over Version B.

**Light navigation.** The cream-colored sticky header with navy text sits better against the engraving-illustration aesthetic than a dark nav. It doesn't interrupt the page's visual logic.

**Ornamental dividers.** The `✦` separator between service sections on the services page is a small but meaningful design detail. It suggests the typographic sensibility of a printed page rather than a website template.

**Parchment/paper backgrounds.** The alternating `--cream` and `--paper` section backgrounds are soft and consistent. They feel appropriate to the illustration palette.

**About page voice.** The about copy is honest and direct: "Numbers don't speak for themselves. They require context, careful question formulation, and someone willing to ask uncomfortable questions about the methodology." This is good writing that accurately represents the practice.

### Version A — What Doesn't Work

**The logo treatment.** Using the full sunburst illustration image at 42px as a nav logo mark is a poor use of a nuanced illustration. At that scale, it reads as an indistinct brown oval. The illustration deserves either to appear large or to be abstracted into a proper mark.

**Structural conventionality.** Despite the refined aesthetic, Version A is a standard four-page consultancy website: hero → services preview → work preview → about teaser → CTA. There is nothing distinctive about the structure itself.

**The hero section.** "Complex questions. Clear answers." is functional but generic. Any analytical consultancy could use it. The illustration sits beside it somewhat awkwardly — large but not quite prominent enough to be a visual anchor.

**Service card icons.** The SVG icons for data analysis, research, and geospatial analysis are generic and add little. A well-typeset heading would do more.

**Missing personality in the structure.** The "Afternoons by appointment" detail appears only at the very bottom of the homepage CTA and the footer. It should be more prominent — it's one of the most distinctive things about the site.

### Version B — What Works

**The SVG emblem.** Version B uses a custom SVG mark — an abstract globe-on-books-with-sunburst rays — rather than the illustration photograph. This is a significant design advantage: it's scalable, monochromatic, designed, and consistent at all sizes. It's a real logo, not an image used as a logo. It should inform the direction of the final design.

**Intro band.** The thin italic sentence "From evidence to understanding — connecting data to context, and context to decisions" appearing as a strip between the hero and the service section is an elegant editorial element. It creates a moment of pause and communicates the practice's value proposition with more precision than the hero headline.

**Service card numbering.** The large, translucent `01 / 02 / 03` numerals on the service cards are more sophisticated than A's generic icons. They suggest precision and ordering without ornamentation.

**Project card structure.** Version B's project cards are better designed: a subtitle line, color-coded tags (geo, data, story, policy), and a footer with links. The colored tags are genuinely useful for communicating project character at a glance.

**About page copy.** Version B's about page is more personally written and more memorable: "came to data science by what might generously be called a scenic route," "I read data like a scientist and a room like a bartender." This is voice. The about page in Version B is significantly better than A's.

**Dark "Practice" section.** The navy section with the pull-quote creates visual rhythm and contrast on the homepage. The quote — "Independent by nature. Analytical by profession. Glorious by aspiration." — is the best single piece of copy in either site.

**Circular medallion treatment.** The hero medallion (white circle, parchment background, drop shadow, gold ring) is an elegant way to frame the illustration. It elevates it from decoration to emblem.

### Version B — What Doesn't Work

**Inter as body font.** The choice of Inter (a clean geometric sans-serif) as the body text font works against the engraving/natural-history aesthetic. It's efficient and readable, but it creates a visual dissonance between the warm, printed-page illustrations and the clean digital type. Source Serif 4 (or any humanist serif) is a better choice for body copy.

**Dark navy navigation.** The dark nav bar feels more "modern consultancy" than "scholarly independent practice." For a site built around antique engravings and parchment tones, a light navigation sits more naturally with the visual system.

**Navy hero background.** The deep navy background behind the hero section creates a dramatic contrast, but it requires the illustrations to be shown against a very different color environment than the rest of the site. When the medallion-framed illustration sits on deep navy, the surrounding parchment pages of the actual illustrations become somewhat invisible.

**Generic hero headline.** "Complex questions. Clear answers." appears on both sites. It is effective as copy but should not be a shared starting point in the design exercise — it's too much of a placeholder.

### What Neither Version Gets Right

**The illustrations are not really doing design work.** Both sites use the illustrations as decorative elements — they appear in the hero, in the about teaser, and in the footer logo. But neither site builds a visual language *from* them. The parchment color, the engraved line quality, the natural-history precision — these could be the design system itself, not just the source of the accent color.

**No clear thesis.** The practice has an argument: that analytical rigor and subject-matter understanding together produce better work than either alone. Neither site makes this argument visually. The about page makes it verbally, but that's not where the visitor goes first.

**Illustration use is inconsistent.** Version A uses the sunburst illustration in the nav and the about teaser; Version B uses the sunburst in the hero medallion and the books illustration on the about page. The third illustration (birds) doesn't appear prominently in either version. Each illustration has distinct character and use-case; using them deliberately would create a richer visual system.

**The work is undersold.** Both sites present projects as portfolio items — thumbnail + title + description + link. The projects deserve a more editorial treatment. Walk to Mordor alone is an extraordinary piece of data storytelling that could anchor an entire section of the site. Capital Crashpad contains a genuinely interesting finding. Floodlines demonstrates rigorous geospatial methodology. These should feel like investigations, not just samples.

**No accommodation for the upcoming work.** The pipeline projects are conceptually stronger than much of the existing portfolio. South Africa's energy transition, USAID's restructuring, thirty years of American social statistics — these are significant analytical subjects. The site structure needs to accommodate work that is in progress or coming.

---

## 3. Assessment: Portfolio and Demonstrated Capabilities

### Pages Inspected

The local portfolio source at `temp/portfolio/` was inspected in full. The live site at https://informedwanderer.com/ was not independently verified against a live fetch, but the local source is current and complete (confirmed by recent dates in source files).

**Navigation structure**: About | Field Notes | The Workshop | Hire | Contact

The portfolio uses a Bootstrap-based Clean Blog theme with customized typography (Lora + Open Sans). The masthead uses full-width photography (Cerro Chirripó appears on the homepage, suggesting the Costa Rican fieldwork background). This is a sensible portfolio site but feels stylistically disconnected from the consulting brand — intentionally so, as it appears to serve a different function (personal portfolio + job search) rather than client acquisition.

### Featured Work

**Floodlines** — Vermont flood risk and FEMA hazard-mitigation funding. A rigorous geospatial analysis using Python, GeoPandas, Leaflet, D3.js, scikit-learn, and Census/OpenFEMA data. The core question — do federal mitigation dollars reach the communities with the greatest flood risk and social vulnerability? — is well-framed and policy-relevant. The methodology (combining FEMA flood zone data, disaster claims, demographic data, and municipal-level comparison) demonstrates genuine analytical sophistication. This is the strongest showcase of method.

**Capital Crashpad** — DC Airbnb structural break. A sharp, specific finding: 1,800 listings vanished in one quarter, and the data pointed to platform governance rather than city regulation. Uses Python, PostgreSQL, Leaflet, and Inside Airbnb data. This demonstrates the ability to identify a surprising finding and investigate it seriously. The urban policy relevance is clear.

**Walk to Mordor** — 5,196 miles of real walking mapped onto three Tolkien journeys. This is data storytelling with genuine originality — the dual-timeline approach, the custom geospatial rendering of Middle-earth, the problem of parallel temporal structures. It demonstrates range, creativity, and the ability to do technically complex work in service of a narrative. It is also the kind of project that gets shared.

**Waypoints** — Personal travel atlas. Geographic record of places visited, with photographs and narrative. Demonstrates GIS integration and interface work. More personal than analytical, but shows an intimate relationship with place and geography that contextualizes the rest of the work.

### What the Portfolio Communicates

The portfolio demonstrates that the principal:
- Has genuine technical depth (not just tool familiarity — reproducible pipelines, documented methodologies)
- Has an independent analytical mind (all projects follow curiosity rather than assignments)
- Can communicate findings visually and narratively, not just computationally
- Has a sense of play alongside rigor (Walk to Mordor coexists with Floodlines)
- Takes geographic/spatial questions seriously at multiple scales (Vermont flood plains, DC neighborhoods, Middle-earth)

### What a Prospective Client Might Find Compelling

A nonprofit director looking at this portfolio would see: rigor, independence, range. They would likely want case studies — the why and how behind the numbers, not just the what. The workshop pages at informedwanderer.com provide this for existing projects (the case study links appear in both consulting sites), but the consulting site itself currently doesn't have case study pages of its own.

The upcoming pipeline projects — Power Shift, Between the Reefs, Life Was Better, The Aid Ledger — are, conceptually, even more compelling than the existing portfolio. South Africa's energy transition has clear relevance to international development and climate organizations. USVI environmental oversight is an environmental policy story with community vulnerability dimensions. The Aid Ledger takes on a genuinely important current question (what happened to US foreign aid). These projects, when complete, would substantially strengthen the consulting site's position.

### What a Prospective Client Might Not Immediately See

The portfolio communicates technical capability clearly. It communicates intellectual curiosity. What it doesn't yet communicate clearly enough is the subject-matter depth — the academic background in international development, environmental policy, sustainable tourism — that distinguishes the analysis from technically competent-but-shallow work. This is better articulated on the consulting site's about page than on the portfolio itself.

---

## 4. Recommended Positioning and Messaging

### Core Positioning Statement

*For nonprofits, environmental organizations, and public-interest researchers who need to understand a complicated question — Glorious Morning Consulting provides data analysis, research, and visualization grounded in both rigorous method and genuine subject-matter knowledge.*

This is not the tagline. It is the internal compass for all copy decisions.

### Tagline Family

The practice needs a family of related expressions, not a single tagline, because different contexts call for different emphasis:

**Primary (use in navigation logo, homepage headline region):**
> Independent analysis. Informed context.

**Secondary (use in hero sub-heading, about page):**
> Helping people understand complicated things so they can make better decisions.

**Tertiary / Eccentric (use in footer, CTA, low-key humor moments):**
> Independent by nature. Analytical by profession. Glorious by aspiration.

**On the morning / name reference:**
> Sometimes a question deserves a full morning's attention.

**The afternoons detail (use consistently, not buried):**
> Afternoons, by appointment. All inquiries shall receive due consideration.

### Headline Candidates (Homepage)

These are alternatives to "Complex questions. Clear answers." — which is functional but overused:

- *"Making the complicated legible."*
- *"The question comes before the dataset."*
- *"Evidence-based work for people who care about the answer."*
- *"Where analytical rigor meets the world it's analyzing."*
- *"Understanding complicated things. Communicating them clearly."*

The best headline for most concepts: **"Making the complicated legible."** It is direct, it describes the value proposition precisely, it has an intellectual register appropriate to the practice, and it is not a startup cliché.

### Voice Principles

1. **Write in the first person on the about page. Use "the practice" or "we" everywhere else.** The practice is one person, but the site should not feel like a freelancer's CV. The slight institutional formality ("The principal is available to discuss your question") is part of the character.

2. **Never use "solutions."** This word appears nowhere in either existing site, and it should stay that way. The practice solves problems but delivers findings and analysis.

3. **Use specific verbs.** "Investigate, examine, map, trace, synthesize, model, evaluate, contextualize" — not "provide, deliver, offer, support."

4. **The humor should be dry, not performed.** "Afternoons by appointment" works because it's understated. If you try to amplify it, it dies. Keep it small.

5. **Be honest about scope.** "I take on projects where I can do genuinely useful work, and I'm honest about what falls outside my area" is a good principle — it creates trust rather than fear.

### Messaging by Audience

**For environmental nonprofits and conservation organizations:** Emphasize the environmental policy and natural resource management background, the geospatial capability (flora, fauna, watershed, land-use questions), and the ability to synthesize scientific evidence for non-scientific audiences.

**For international development and policy organizations:** Emphasize the international affairs background, the foreign assistance and development finance knowledge (The Aid Ledger), and the ability to work across comparative contexts.

**For urban and community development organizations:** Emphasize the urban analysis work (Capital Crashpad, Capital Complaints, DC Shady Streets, The Invisible River) and the housing/community policy knowledge.

**For research organizations and analysts:** Emphasize the methodological rigor, reproducible pipelines, and evidence synthesis capabilities.

---

## 5. Analysis: The Three Brand Illustrations

The three illustrations are genuinely distinctive assets. They are not generic stock images and cannot be easily replicated or replaced. Their engraving/natural-history aesthetic is unusual in contemporary web design — which is both a risk (unconventional) and an opportunity (memorable).

### Individual Analysis

**1. "Antique Globe on Stacked Books"**
A globe resting on a stack of books. No sun, no birds — the foundational, quietest image. Parchment and grey with minimal color. This is the most typographically neutral illustration: it suggests scholarship, accumulated knowledge, the foundation of the practice. It is the most suitable for contexts that need seriousness without warmth — services pages, methodology sections, the footer.

**2. "Engraved Globe and Golden Sunburst"**
A globe on books with a sun emerging from behind it. The gold of the sunburst is the most prominent color in the system — #CF9D47 or similar warm gold. This is the "morning" image: optimism, emergence, light on the horizon. The name "Glorious Morning" maps directly onto this. It is the most suitable for the hero/homepage, as the primary brand image, and as the logo basis.

**3. "Vintage Globe, Books, and Songbirds"**
A globe on books accompanied by two songbirds perched on the stack. The birds introduce naturalist observation and life into the system — a direct connection to the natural history illustration tradition. The red of the birds' chests is the other color accent. This is the most distinctive and emotionally engaging illustration. It is suitable for the about page, for contexts that need warmth and humanity, or as the visual anchor for environmental and conservation work.

### Design System Implications

The three illustrations together suggest a visual language of:
- **Line quality**: Fine engraved lines, high contrast between line and white space, no gradients
- **Color**: Predominantly parchment/cream/warm grey; gold and brick-red as the selective color accents
- **Composition**: Centered, isolated objects on neutral backgrounds; generous white space
- **Character**: Scholarly precision + natural world observation + intellectual optimism

This language translates into a design system built on:
- Serif typography with historical character
- Parchment and warm-white backgrounds
- Gold and terracotta as the two accent colors
- Fine rules and borders rather than bold shapes
- Generous white space
- Small typographic ornaments (not clip-art, but traditional typographic marks: ✦ ◆ — ·)

### How NOT to Use the Illustrations

- Do not use all three on the same page. Each illustration has a distinct role; using them together dilutes all three.
- Do not place them against dark backgrounds. The fine engraving lines on a dark background lose their quality.
- Do not resize them below approximately 180px diameter — the engraving detail collapses.
- Do not use them as background images, watermarks, or texture fills.
- Do not add drop shadows, filters, or effects. The illustrations are already visually complex.
- Do not add color overlays. The selective gold/red in the illustrations is part of their character.

---

## 6. Creative Direction A — "The Natural Inquiry"

### A. Creative Premise

**Name:** The Natural Inquiry

**Underlying idea:** What if Glorious Morning Consulting presented itself not as a consulting service but as a kind of one-person natural history society for the analysis of human systems? The natural history society is an institution of independent scholars with a shared commitment to careful observation, rigorous documentation, and wonder at the complexity of the world. It publishes proceedings. It conducts field expeditions. It accumulates evidence. It is scholarly but not academic, serious but not corporate.

This concept builds the entire design language from the natural history illustration tradition: the visual grammar of a 19th-century scientific folio. Each page is treated as a carefully typeset document. Projects are "investigations" or "field dispatches." Services are described as "modes of inquiry." The illustrations are treated as proper frontispieces.

**Visitor experience:** The visitor should feel as though they have opened a carefully maintained journal from a small but distinguished research society. It is unusually designed. It is immediately recognizable. It is the furthest departure from either existing version.

### B. Visual Identity

**Typography:**
- Display: **Cormorant Garamond** (Google Fonts, free) — a narrower, more authentic old-print face than Playfair Display; superior italic; genuine historical character. Use at large sizes for headlines, section titles, pull quotes.
- Body: **EB Garamond** — the most historically faithful of the free Garamond revivals; excellent for running text; supports small caps which are essential for the ornamental label system.
- UI / Labels: **Spectral** in small caps, or **Libre Baskerville** for accessibility labels — these maintain the period character while remaining highly legible at small sizes.

**Color Palette:**
```
--parchment:     #F5EDD0   /* primary background, warm and old-paper */
--aged-ink:      #2C2016   /* primary text, darker and warmer than pure black */
--rust:          #8B3920   /* accent: iron-gall ink, terracotta warmth */
--moss:          #4A5C38   /* accent: field-notebook green */
--gold:          #B08B3A   /* accent: muted antique gold, from sunburst */
--cream:         #EDE5CE   /* secondary background */
--white:         #FAF7EE   /* lightest surface */
--border:        #C9BC9E   /* rule color: aged paper border */
```

**Backgrounds and Textures:**
The backgrounds are plain — no repeating patterns. The character comes from the typography and the borders, not from digital textures. Sections are separated by fine 1px horizontal rules rather than background color changes. The parchment/cream variation between sections is minimal and warm.

**Ornamental Details:**
Section breaks use typographic ornaments set in the display font: `✦`, `◆`, or the fleuron `❧`. Running headers use small caps. Page numbers or section identifiers appear in a small, tracking-heavy EB Garamond italic in the margins.

**Illustration Placement:**
The sunburst illustration appears on the homepage as a full centrepiece, given genuine white space to breathe — not in a circle, not on a dark background, but against the parchment background, slightly oversized (300–400px), with the engraving detail fully visible. The books illustration appears on the services or about page. The birds illustration appears only on the about page, specifically in the section about the practice's character. Never used at small sizes.

**Borders and Rules:**
Section containers use thin double-line borders (outer heavy at 1.5px, inner hairline at 0.5px, 4px gap) in the border color `#C9BC9E`. This is a direct historical reference to the border treatment in natural history folios and Victorian printing.

**Whitespace:**
Extremely generous. This design needs breathing room to work. Section padding should be 6–8rem top and bottom. Typeset column widths are narrow by modern standards — maximum 60ch.

### C. Homepage Composition

```
┌─────────────────────────────────────────────────────────┐
│  NAV: [Engraved mark / GMC wordmark in Cormorant]       │
│       [Investigations] [The Practice] [Commission] [—]  │
│  Light parchment background, fine bottom border rule    │
├─────────────────────────────────────────────────────────┤
│  MASTHEAD / FRONTISPIECE                                │
│                                                         │
│  ┌────────────────────────────┐                         │
│  │  [SUNBURST ILLUSTRATION]   │  GLORIOUS MORNING       │
│  │  380px × 380px             │  CONSULTING             │
│  │  On pure parchment         │                         │
│  │                            │  An Independent         │
│  └────────────────────────────┘  Practice of Data       │
│                                   Analysis, Research    │
│                                   & Visualization       │
│                                                         │
│  ◆ ─────────────────────────────────────── ◆           │
│                                                         │
│  Headline (Cormorant, large, italic):                   │
│  "Making the Complicated Legible"                       │
│                                                         │
│  Subhead (EB Garamond, body text):                      │
│  For organizations working to understand a complicated  │
│  world — independent data analysis, research, and       │
│  visualization grounded in both method and subject.     │
│                                                         │
│  [Commission an Inquiry →]   [Examine the Work →]       │
├─────────────────────────────────────────────────────────┤
│  MODES OF INQUIRY  (parchment section)                  │
│                                                         │
│  Cormorant small-caps label: "THE PRACTICE OFFERS"      │
│                                                         │
│  Three columns, each with:                              │
│  — Roman numeral (I, II, III) in large Cormorant        │
│  — Service title in display italic                      │
│  — 4–5 sentences of EB Garamond body text               │
│  — Fine bottom border rule                              │
│                                                         │
│  I. Data Analysis & Visualization                       │
│  II. Research & Evidence Synthesis                      │
│  III. Geospatial & Place-Based Analysis                 │
│                                                         │
│  ✦ ─────────────── centered ornament ───────────────── │
├─────────────────────────────────────────────────────────┤
│  RECENT INVESTIGATIONS  (cream section)                 │
│                                                         │
│  Three project entries, each set as:                    │
│  — Large italic numeral header (like a journal entry)   │
│  — Project title in Cormorant display                   │
│  — Italic sub-line: domain / geography                  │
│  — 2–3 sentences of body text                           │
│  — Typeset tags (small caps)                            │
│  — Project thumbnail (sized to match, with thin border) │
│                                                         │
│  "More investigations in the archive →"                 │
├─────────────────────────────────────────────────────────┤
│  THE PRACTICE  (narrow column, centered)                │
│                                                         │
│  Double-line border container                           │
│  Pull-quote in large Cormorant italic:                  │
│  "Independent by nature. Analytical by profession.      │
│  Glorious by aspiration."                               │
│                                                         │
│  Short paragraph about the practice's character.        │
│  Link to full practice notes.                           │
├─────────────────────────────────────────────────────────┤
│  COMMISSION AN INQUIRY  (parchment CTA)                 │
│                                                         │
│  "Have a question worth investigating?"                 │
│  Brief instruction. Contact link.                       │
│  Afternoons, by appointment. All inquiries shall        │
│  receive due consideration.                             │
├─────────────────────────────────────────────────────────┤
│  FOOTER  (aged-ink background, cream text)              │
│                                                         │
│  Small GMC mark. Navigation columns. Copyright.         │
│  "Consultations available in the afternoon."            │
└─────────────────────────────────────────────────────────┘
```

### D. Information Architecture

```
Home
├── Investigations (replaces "Work")
│   └── Individual investigation pages (optional future)
├── Modes of Inquiry (replaces "Services")
├── The Practice (replaces "About")
└── Commission (replaces "Contact")
```

The language matters. "Investigations" positions the work as self-initiated inquiry rather than deliverables. "Modes of Inquiry" is a slight arch-ness that fits the character. "Commission" suggests engagement with an independent researcher, not hiring a vendor.

### E. Voice and Copy Examples

**Homepage headline:** "Making the Complicated Legible"

**Services section header:** "Three modes of inquiry, applied as the question requires."

**Data Analysis description:**
> Every dataset carries more information than a table can show, and more assumptions than the methodology section typically reveals. Good analysis asks uncomfortable questions of itself: whether the measurement captures what it claims to measure, whether the patterns would survive a different set of choices. We document those questions transparently, alongside the findings.

**CTA:** "Describe the question. We will consider whether we're the right people to investigate it."

**Footer tag:** "Independent by nature. Analytical by profession. Glorious by aspiration."

### F. Illustration Integration

The sunburst illustration is the primary brand image and appears alone on the homepage, given full visual prominence. The books illustration appears on the Modes of Inquiry page as a frontispiece. The birds illustration appears on The Practice page as the defining personal image of the practice. All three illustrations are treated as designed visual elements — given full white space, fine borders, and appropriate scale — rather than as decoration.

### G. Strengths and Weaknesses

**Strengths:**
- Highly distinctive — there is no other consultancy website that looks like this
- Fully consistent with the illustration aesthetic and the practice's intellectual character
- Memorable; would be discussed and shared
- Communicates scholarly seriousness and independence effectively
- The language ("investigations," "modes of inquiry," "commission") frames the practice correctly

**Weaknesses:**
- Potentially alienating to prospective clients who want conventional professional signals
- Risk of feeling precious, antiquarian, or costume-y if executed imprecisely
- Requires genuine typographic care — EB Garamond body text needs careful sizing
- The ornamental vocabulary (double borders, fleurons) could easily become overwhelming
- May not perform well in SEO contexts — unusual navigation labels are harder to scan

**Commercial suitability:** Moderate — excellent for the right clients (environmental nonprofits, research organizations, policy institutes), potentially confusing for others

**Flexibility:** High — the structure can accommodate any number of new investigations; the IA is expandable by nature

---

## 7. Creative Direction B — "First Light"

### A. Creative Premise

**Name:** First Light

**Underlying idea:** Morning light is clarifying. The first good analysis of a question is like the first clear light of day on a landscape — it doesn't simplify the landscape, but it allows you to see it. This concept takes the practice's name literally and builds a warm, luminous, contemporary editorial identity from it.

This is the most commercially accessible direction, but it pursues commercial credibility through genuine editorial distinction rather than corporate convention. The reference points are contemporary independent publishers, analytical journalism (The Economist's data section, Urban Institute publications, Resources for the Future), and high-quality academic press spinoffs (Princeton UP's web presence). The illustrations are treated as the defining visual signature — large, prominent, carefully placed — but the surrounding design is clean and contemporary.

This concept keeps and refines the best elements of both existing versions: Version A's light navigation and Source Serif 4 body type; Version B's SVG emblem, circular medallion treatment, intro-band element, and project tag system.

**Visitor experience:** Warm, professional, clearly serious. The visitor immediately understands what the practice does and what distinguishes it. It feels like a well-edited publication more than a service website.

### B. Visual Identity

**Typography:**
- Display: **Playfair Display** — keep what works; use at large sizes with more boldness; explore the italic
- Body: **Source Serif 4** — the best single decision in Version A; warm, readable, editorial
- UI/Labels: **Inter** — keep for small UI elements (nav, tags, labels) but subordinate to the serif body

**Color Palette:**
```
--paper:         #FAF7F2   /* primary background */
--ink:           #11263A   /* primary text: deep navy */
--warm-gold:     #CF9D47   /* primary accent: sunburst gold */
--sage:          #546B40   /* secondary accent: green, used sparingly */
--terracotta:    #A05030   /* secondary accent: brick, birds' chests */
--cream:         #F0ECE0   /* secondary background */
--muted:         #58574E   /* body text in secondary contexts */
--rule:          #DDD5C2   /* borders and rules */
```

**Backgrounds:**
Alternating paper/cream for visual rhythm. No dark hero; the dark-section treatment is used sparingly (just the CTA or one "Practice" section), as a visual event rather than a default.

**Illustration Treatment:**
The sunburst illustration appears in the hero section, contained within a large circle (500–560px on desktop) set against the cream background. The circle has a subtle warm-cream fill, a fine gold ring, and generous white space around it. This is Version B's medallion treatment, executed with more care and given more space. The other illustrations appear at appropriate moments in the site, each given its own considered space.

**Rules and details:**
Thin 1px rules (at `--rule` color) separate sections and elements. The ornamental `✦` separator used in Version A's services page should be retained and elevated. Eyebrow labels use small caps in a muted gold color.

**Whitespace:**
Generous but not as extreme as Concept A. 4–5rem section padding. Standard editorial column widths (70ch maximum for body text).

### C. Homepage Composition

```
┌─────────────────────────────────────────────────────────┐
│  NAV: [SVG emblem / GMC wordmark in Playfair]           │
│       [Work] [Services] [About] [Get in Touch]          │
│  Parchment/cream background. Fine bottom border.        │
├─────────────────────────────────────────────────────────┤
│  HERO  (paper background, two-column split)             │
│                                                         │
│  LEFT COLUMN:                                           │
│  Eyebrow: INDEPENDENT DATA PRACTICE                     │
│  H1: "Making the Complicated Legible"                   │
│  Sub: Independent analysis, research, and               │
│  visualization for organizations working to             │
│  understand a complicated world.                        │
│                                                         │
│  [Explore the Work]  [Get in Touch]                     │
│                                                         │
│  RIGHT COLUMN:                                          │
│  [SUNBURST ILLUSTRATION in large medallion]             │
│  — cream-filled circle, gold ring, 480px diameter       │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  INTRO BAND  (cream, italic, centered)                  │
│  "The question comes before the dataset."               │
│  — single-sentence editorial statement                  │
├─────────────────────────────────────────────────────────┤
│  SERVICES  (paper background)                           │
│                                                         │
│  Eyebrow: WHAT WE DO                                    │
│  H2: "Three kinds of analytical work"                   │
│                                                         │
│  Three columns, plain and confident:                    │
│  01 Data Analysis & Visualization                       │
│  02 Research & Evidence Synthesis                       │
│  03 Geospatial & Place-Based Analysis                   │
│                                                         │
│  Each with 3–4 sentences of body text. No icons.        │
│  Arrow link: "More detail →"                            │
├─────────────────────────────────────────────────────────┤
│  SELECTED WORK  (cream background)                      │
│                                                         │
│  Eyebrow: SELECTED WORK                                 │
│  H2: "Investigations undertaken"                        │
│                                                         │
│  Three project cards (thumbnail + tags + title          │
│  + brief description + case study / live links)         │
│                                                         │
│  "View the full archive →"                              │
├─────────────────────────────────────────────────────────┤
│  THE PRACTICE  (ink/navy background)                    │
│                                                         │
│  Two-column:                                            │
│  LEFT: H2 + three paragraphs about the practice's       │
│  character. Link to full about page.                    │
│                                                         │
│  RIGHT: Pull-quote in large Playfair italic:            │
│  "Independent by nature. Analytical by profession.      │
│  Glorious by aspiration."                               │
│  — small books illustration below                       │
├─────────────────────────────────────────────────────────┤
│  CTA  (parchment/cream background)                      │
│                                                         │
│  H2: "Have a question worth investigating?"             │
│  Subtext. Contact button.                               │
│  Afternoons, by appointment.                            │
├─────────────────────────────────────────────────────────┤
│  FOOTER  (ink background, parchment text)               │
│  Three columns: Brand | Navigation | Services           │
│  "Consultations available in the afternoon."            │
└─────────────────────────────────────────────────────────┘
```

### D. Information Architecture

```
Home
├── Work (or Selected Work)
├── Services
├── About
└── Contact
```

Standard, navigable, familiar. The character comes from the content and execution, not from unusual labels. This is the right choice for a commercially accessible direction.

### E. Voice and Copy Examples

**Homepage headline:** "Making the Complicated Legible"

**Intro band:** "The question comes before the dataset. The method follows from there."

**Services intro:** "Every engagement begins with understanding the question — not the data."

**CTA:** "Have a question worth investigating? Describe what you're trying to understand, what the evidence should do, and what a useful answer looks like. We'll go from there. Afternoons, by appointment."

**Footer:** "Independent by nature. Analytical by profession. Glorious by aspiration. // Consultations available in the afternoon."

### F. Illustration Integration

The sunburst illustration is the primary hero image, given prominent circular framing (Version B's medallion concept, executed with more care and in a lighter context). The books illustration appears in the dark "Practice" section — against the navy background, the warm engraving tones are dramatic and effective. The birds illustration appears on the about page as the dominant visual, given full white space. All three are used intentionally once; none appears more than once at significant scale.

### G. Strengths and Weaknesses

**Strengths:**
- Most commercially accessible — clearest signals for prospective clients
- Builds directly on the best elements of both existing versions (no wasted development)
- Typography system is excellent (three-font: Playfair / Source Serif 4 / Inter)
- Project work is presented clearly and effectively
- Responsive and maintainable
- No learning curve for visitors

**Weaknesses:**
- Less distinctive than Concept A — could be confused with other well-made consultancy sites
- The "making the complicated legible" headline, while good, is not as arresting as a more unconventional choice
- The conventional IA doesn't signal the character of the practice through structure
- Risk of becoming just "a nicer Version A"

**Commercial suitability:** High — works for a broad range of prospective clients

**Flexibility:** High — conventional structure makes it easy to extend

---

## 8. Creative Direction C — "The Dispatch"

### A. Creative Premise

**Name:** The Dispatch

**Underlying idea:** A substantial departure from both existing versions. This concept asks: what if the website was organized around ongoing investigations and analytical perspectives, rather than a services menu? Like an independent analytical newsletter or the front page of an intelligence brief, the homepage would foreground the work as a living, ongoing inquiry — not as a finished portfolio. The practice's identity is not "what services do we offer" but "what questions are we currently investigating."

This concept draws from independent analytical journalism (Stratfor, The Browser, Delayed Gratification, and the independent data journalism tradition), but warm it up with the engraving aesthetic. The underlying structural metaphor is a dispatches service — think Reuters in 1870, or a Victorian gentleman sending dispatches from the field.

It is also the most forward-looking structure: as the pipeline projects develop, they feed naturally into this framework. The site doesn't become outdated — it becomes richer.

**Visitor experience:** The visitor arrives at something that feels less like a marketing website and more like the front page of something they want to read. The work and thinking are immediately visible, not behind a "Work" link. The personality is communicated through the structure itself, not just the about page.

### B. Visual Identity

**Typography:**
- Display: **Libre Baskerville** — a free, well-made Baskerville revival; more journalistic character than Playfair; works well at headline sizes and in small caps
- Body: **Source Serif 4** — consistent with Concept B; the best body serif in this application
- Dateline / Labels: **DM Mono** — a clean monospace for dates, labels, and coordinates; suggests precision and field-reporting simultaneously

**Color Palette:**
```
--paper:         #F8F4EC   /* primary background: slightly warmer than Concept B */
--ink:           #1A1410   /* primary text: warmer black than navy */
--dispatch-gold: #C49232   /* accent: slightly more antique than Concept B's gold */
--dispatch-red:  #9B3020   /* accent: darker, more serious red than terracotta */
--field-green:   #3E5830   /* accent: forest green, deeper than sage */
--grey:          #696358   /* secondary text */
--rule:          #C8BFA8   /* borders and rule lines */
--tint:          #F2EDE2   /* secondary background */
```

**Design language:**
The key typographic detail: **dates as datelines.** Each project entry carries a typeset dateline in DM Mono (like a press dispatch: "MPUMALANGA, SOUTH AFRICA — DECEMBER 2026"). This immediately signals that the work is field-based, specific, and ongoing. The date also makes the portfolio feel current rather than archived.

Navigation uses small-caps labels in a slightly unusual arrangement: a full-width horizontal rule under the nav, suggesting a newspaper page. The layout is more asymmetric than Concepts A and B — columns of different widths, the kind of editorial variation that characterizes a well-designed newspaper front page.

**Background:**
Plain, warm paper. No repeating textures. Visual interest comes from the layout grid and the typographic variation.

### C. Homepage Composition

```
┌─────────────────────────────────────────────────────────┐
│  NAV: [GMC mark/wordmark]                               │
│       [The Work] [The Practice] [Commission] [—]        │
│  ═══════════════════════════════════════════════════════│
│  Rule: heavy at top, thin at bottom of nav              │
├─────────────────────────────────────────────────────────┤
│  MASTHEAD / NAMEPLATE                                   │
│                                                         │
│  Centered, newspaper-nameplate style:                   │
│                                                         │
│      [small sunburst illustration, 120px]               │
│      GLORIOUS MORNING CONSULTING                        │
│      (large, centered, Libre Baskerville, tracking 0.1) │
│      ─────────────────────────────────────              │
│      Independent Data Analysis · Research               │
│      Geospatial Visualization · Evidence Synthesis      │
│      ─────────────────────────────────────              │
│                                                         │
│  This is the masthead — the newspaper-nameplate moment  │
├─────────────────────────────────────────────────────────┤
│  FEATURED DISPATCH  (the primary homepage content)      │
│                                                         │
│  Large two-column layout:                               │
│                                                         │
│  LEFT (wider, 2/3 width):                               │
│  DATELINE: "PRETORIA, SOUTH AFRICA — DECEMBER 2026"     │
│  H2 (large, Libre Baskerville): "Power Shift:           │
│  The Geography of South Africa's Energy Transition"     │
│  Body: 3–4 sentences about the investigation            │
│  Tags: [Energy] [Geospatial] [South Africa]             │
│  [Read the investigation →]                             │
│                                                         │
│  RIGHT (1/3 width):                                     │
│  Brief dispatch summary (2–3 sentences)                 │
│  + key finding or teaser                                │
│  + project thumbnail                                    │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  RECENT DISPATCHES  (3-column, editorial grid)          │
│                                                         │
│  Each entry:                                            │
│  — Dateline in DM Mono (small)                          │
│  — Project title in Baskerville                         │
│  — 2–3 sentences                                        │
│  — Domain tags                                          │
│                                                         │
│  "Complete archive of investigations →"                 │
├─────────────────────────────────────────────────────────┤
│  THE PRACTICE  (narrow column, full-bleed rule top)     │
│                                                         │
│  What the practice does and how it thinks.              │
│  Referencing the birds illustration here (small,        │
│  set into the text as a marginal image).                │
│                                                         │
│  "Afternoons, by appointment."                          │
│  Commission a dispatch →                                │
├─────────────────────────────────────────────────────────┤
│  FOOTER  (rule-bordered, editorial)                     │
│  "An independent practice. Analytical by profession."   │
└─────────────────────────────────────────────────────────┘
```

### D. Information Architecture

```
Home
├── The Work (archive of investigations, organized by domain)
│   ├── Environment & Conservation
│   ├── Geography & Urban Systems
│   ├── International Development & Policy
│   └── Society & Economy
├── About the Practice
│   ├── Methods & Approach
│   └── The Principal
└── Commission a Dispatch (contact + engagement model)
```

The key innovation: organizing the work by **domain** rather than by project, and doing so from the beginning (even with only a few projects, the domain structure signals future ambition). This also makes the site's growth path clear — each new investigation slot naturally into an existing domain.

### E. Voice and Copy Examples

**Nameplate tagline:** "Independent analysis of a complicated world."

**Featured dispatch intro:**
> PRETORIA, SOUTH AFRICA — DECEMBER 2026. South Africa's electricity grid still runs on coal, but the geography of its energy transition is shifting. This investigation maps where utility-scale renewables are being built, what that geography means for the coal-dependent workforce, and what the transition looks like from the ground up.

**Services (integrated into About the Practice):**
> The practice undertakes data analysis, research, and geospatial work. It doesn't offer packages or retainers. It investigates questions, documents findings, and helps organizations understand what the evidence actually shows. The method follows from the question.

**Commission a Dispatch CTA:**
> You have a question. It may be about how money moves, what the data shows about a place, whether a policy is working, or why things are the way they are. Describe it. We'll consider whether we're the right people to investigate it. If we are, we'll propose a scope and a timeline.
> 
> Afternoons, by appointment.

### F. Illustration Integration

The sunburst illustration appears in the masthead/nameplate at a contained but dignified size (120–160px), functioning as a press emblem rather than a hero image. The books illustration is used in the archive/work pages as a section divider. The birds illustration appears in the about section, set into the text margin-style — a nod to the natural history fieldwork tradition. The illustrations are smaller, more functional, and more integrated into the editorial layout than in Concepts A or B.

### G. Strengths and Weaknesses

**Strengths:**
- Most distinctive concept — no consultancy website looks like this
- Foregrounds the work immediately rather than burying it under a services pitch
- The dispatch/dateline format is immediately compelling
- Domain-based organization supports long-term expansion naturally
- Makes the practice feel like an active, ongoing research enterprise
- Appeals strongly to the most desirable clients (research organizations, policy institutes, journalists, foundations)
- The upcoming pipeline projects are perfectly suited to this format

**Weaknesses:**
- Requires the work to be there — a site with 3–4 projects can't fully populate a "front page of dispatches" homepage
- Higher maintenance: the homepage should update when new investigations launch; without that it goes stale
- May not communicate "consulting services" clearly enough for prospective clients who need to justify the engagement to their organization
- More technically complex to execute well (editorial grid, datelines, domain organization)
- The service offering is implicit rather than explicit — some clients need a clear "here is what I will do for you" before they will make contact

**Commercial suitability:** Moderate-to-High for research organizations and policy institutes; lower for smaller nonprofits that want conventional vendor signals

**Flexibility:** Highest of the three — the structure grows with the work

---

## 9. Comparison and Final Recommendation

### Comparison Matrix

```
                        A: Natural Inquiry    B: First Light    C: The Dispatch
                        ──────────────────    ──────────────    ───────────────
Professional credibility   Very High              High           High (different)
Distinctiveness            Highest                Moderate           Highest
Memorability               Very High              Moderate           High
Commercial accessibility   Moderate               Highest            Moderate
Clarity of services        Moderate               Highest            Lower
Suitability: nonprofits    High                   High           High (long-term)
Suitability: policy org.   Highest                High               Highest
Flexibility                High                   High               Highest
Ease of maintenance        Moderate               Highest            Moderate
Technical complexity       Moderate               Lower              Higher
```

### Trade-off Analysis

**A is the most distinctive.** It makes the strongest possible statement about the practice's character. If a prospective client arrives at this site, they will not confuse it with any other consultancy. The risk is that it may read as eccentric to prospective clients who want conventional professional signals, or as self-indulgent if executed imprecisely.

**B is the most commercially effective.** It communicates everything it needs to communicate clearly and confidently. A prospective client from a mid-sized nonprofit can land here and immediately understand what the practice offers and why they should contact it. The risk is that it may not be distinctive enough to be remembered — there are other well-designed analytical consultancy sites that look similar.

**C is the most flexible and future-looking.** It is the most ambitious structurally, the most aligned with the practice's actual character (curious, investigative, range-finding), and the most likely to grow meaningfully with the portfolio. The risk is that it requires the work to carry the site — if the investigations aren't there or aren't compelling, the homepage falls flat.

### Which Concept Is Strongest Overall?

**Concept B, executed with the ambition of Concept A.**

The strongest result is not a pure execution of any single concept but a synthesis of B's clarity and structure with A's typographic commitment and design conviction. Specifically:

1. Use Concept B's SVG emblem, circular medallion hero treatment, and project tag system.
2. Use Concept A's three-font typography stack (add Source Serif 4 as body — the single most important upgrade from B's current implementation).
3. Use Concept A's light navigation and parchment-tone vocabulary.
4. Use Concept B's dark "Practice" section as a visual event.
5. Adopt the navigation language from Concept C: rename "Work" to "Investigations" (or at minimum "Selected Work"), and explicitly signal the ongoing character of the practice.
6. Use Concept C's dateline convention for project cards — it costs nothing to implement and dramatically increases the editorial character.
7. Keep Concept B's about page copy (the "scenic route" and "bartender" lines are too good to lose).

### Primary Recommendation

**Execute Concept B with the following specific upgrades:**

1. **Typography**: Add Source Serif 4 as the body font (replace Inter as body); keep Inter for small UI labels only.
2. **Navigation**: Light (parchment/cream) background, not dark navy. Consistent with the engraving aesthetic.
3. **Illustrations**: Delineate illustration roles clearly — sunburst for homepage/hero, books for services/about teaser, birds for about page. No illustration below 200px diameter.
4. **Project cards**: Add DM Mono datelines to each project card ("BURLINGTON, VT — NOV 2026"). Small detail; large personality impact.
5. **Copy**: Replace "Complex questions. Clear answers." with "Making the Complicated Legible" or the positioning statement that emerges from these decisions.
6. **Rename "Work"** to "Investigations" in the navigation — the single-word change that most shifts the site's framing at no implementation cost.
7. **The afternoons detail**: Move it up the page. It should appear in the homepage hero area or the intro band, not buried in the footer CTA.

### Secondary Recommendation (if more ambition is on the table)

**Execute Concept C** when the pipeline projects are further along (mid-2026, when Power Shift, Between the Reefs, and Life Was Better are closer to publication). The dispatch format requires work to populate it. At that point, a site with 7–8 investigations across 4 domains would fully support the format and represent something genuinely unusual in the independent consultancy space.

### Strongest individual concept: A
### Most commercially effective: B
### Most distinctive for target clients (policy/research): C
### Most flexible for the practice's growth: C
### Best recommendation for immediate implementation: B with the listed upgrades

---

## 10. Recommended Information Architecture

### Recommended Structure

```
Glorious Morning Consulting
│
├── Home (/)
│   ├── Hero: headline + illustration
│   ├── Intro band: single-line positioning statement
│   ├── Services preview: 3 columns (no icons)
│   ├── Selected work: 3 featured investigations
│   ├── The practice teaser: 2-column text + illustration
│   └── CTA: contact + afternoons detail
│
├── Investigations (/investigations.html)
│   └── Full project grid, organized by domain OR chronology
│       └── [Future: individual investigation pages /investigations/name.html]
│
├── Services (/services.html)
│   ├── Three service blocks (numbered, sticky sidebar on desktop)
│   └── Engagement model / how we work
│
├── About (/about.html)
│   ├── The practice's character and philosophy
│   ├── Background (disciplines, not CV)
│   └── Analytical toolkit (not a skills list)
│
└── Contact (/contact.html)
    └── Form or simple email, plus the afternoons line
```

### Design Principles for IA

**Keep it flat.** Five pages maximum for now. Resist adding sub-navigation until there is meaningful content to separate.

**Don't create a blog.** The practice doesn't need a news feed or regular publishing commitment. The investigations serve as the content. If a "thinking" or "field notes" section is added eventually, it should be linked to from the portfolio page, not from the main nav — it shouldn't be a nav-level commitment until the content exists to support it.

**Case study pages are a valuable future addition.** Each investigation could have its own page (not just an external link to GitHub/portfolio) on the consulting site. This creates depth and gives the consulting site its own intellectual content rather than always linking out to informedwanderer.com or GitHub. This should be the first structural expansion.

**Domain organization for work, eventually.** When there are 7+ investigations, organizing them by domain (Environment & Conservation | Geography & Urban | International Development | Society & Economy) is more useful than chronological organization and more signal-rich than pure grid.

---

## 11. Sample Copy

### Homepage

**Eyebrow:** Independent Data Practice

**H1:** Making the Complicated Legible

**Sub-headline:** Independent data analysis, research, and visualization for organizations working to understand a complicated world.

---

### Services Page

**H1:** What We Do

**Lead:** Every engagement begins with the question. The method follows from there.

---

**Service I: Data Analysis & Visualization**

Every dataset carries more information than a table can show, and more assumptions than the methodology section typically acknowledges. Good analysis asks uncomfortable questions of itself: whether the data is representative, whether the measurement captures what it claims to measure, whether a different set of assumptions would materially change the conclusion. We document those questions alongside the findings, because work that cannot be scrutinized is not analytical work.

Findings that cannot be understood cannot be used. The analysis and the communication are inseparable.

*Typical deliverables:* Exploratory analysis reports; reproducible analytical workflows (Python, Jupyter); interactive dashboards and data stories; charts and figures for publications and presentations.

---

**Service II: Research & Evidence Synthesis**

Data analysis rarely stands alone. To understand what a finding means, you need to know what else has been studied, what the existing evidence shows, and where the gaps lie. We gather, evaluate, and synthesize research from wherever the relevant evidence actually lives — policy studies, social science, environmental research, applied fields — and present conclusions that are honest about uncertainty and disagreement.

Evidence synthesis is most useful when the question has real stakes: when a program model is being chosen, a policy position needs grounding, or an intervention is being designed.

*Typical deliverables:* Research briefs and evidence summaries; literature reviews with source annotations; framing documents and background memos; structured comparisons of approaches.

---

**Service III: Geospatial & Place-Based Analysis**

Geography shapes almost every policy and environmental question. Where something happens, who is affected, how resources are distributed across a landscape — these are spatial questions, and they need spatial tools. We apply GIS methods and spatial analysis to questions where place, distribution, and geographic context are part of the answer, not just the backdrop.

*Typical deliverables:* Interactive maps and spatial dashboards; spatial analysis reports; composite need or risk indices with geographic context; place-based visualizations for reports and presentations.

---

**Engagement model:**

Pricing is project-based. There are no fixed packages, no rate cards, and no surprises. Every project begins with a conversation about the question. The scope, deliverables, timeline, and fee follow from that conversation.

*Afternoons, by appointment. All inquiries shall receive due consideration.*

---

### About Page

**H1:** Analytical Rigor. Real-World Context.

**Lead:** Glorious Morning Consulting is an independent practice. It exists because good analytical work requires two things that don't always travel together: technical skill and genuine engagement with the subject.

---

I'm Bryan Johns. I came to data analysis by what might generously be called a scenic route — international affairs and development, environmental policy and natural resource management, sustainable tourism and hospitality management, and eventually a deliberate pivot into data science, programming, and geospatial analysis.

What that route gave me is the ability to approach a dataset with real curiosity about what it means, not just what it shows. Numbers don't speak for themselves. They require context, careful question formulation, and someone willing to ask uncomfortable questions about the methodology — including its own.

Before I had a Python environment, I had a working understanding of how development aid moves through international institutions, what it looks like when environmental policy fails to reach the communities it's supposed to protect, and why the framing of a research question is itself a methodological decision.

---

**On the approach:**

The question always comes before the dataset. The work is designed around understanding what decision needs to be made, what the evidence can and cannot show, and how findings should be communicated to the people who will use them.

This means being honest about uncertainty, transparent about methodology, and attentive to the difference between what the data shows and what it implies. It also means understanding the real-world context — the policy environment, the institutional constraints, the communities involved, and the competing interpretations that any serious analysis will have to reckon with.

I read data like a scientist and a room like a bartender. Both turn out to be useful.

---

**The aside note:**

> Independent by nature. Analytical by profession. Glorious by aspiration.
>
> The principal believes in thoughtful work, unhurried conversations, and the occasional second breakfast. Consultations available in the afternoon, by appointment.

---

### Contact Page

**H1:** Begin an Inquiry

**Lead:** Describe what you're trying to understand. The question, the available data, what a useful answer needs to do, and what your organization would do with the findings. That's where we start.

The principal is available to discuss your question, the evidence available, and what a useful scope of work might look like.

Afternoons, by appointment. All inquiries shall receive due consideration.

---

## 12. Decisions Before Implementation

The following decisions should be made before any implementation begins. They are roughly in priority order.

### Decision 1: Which creative direction?

The three concepts are described in sections 6–8. The recommendation in section 9 is Concept B with specific upgrades. This should be confirmed or revised before implementation begins.

**Key questions:**
- Is the conventional navigation structure acceptable, or should we adopt the Concept C domain-based work organization from the start?
- How immediately should the site accommodate in-progress investigations (Power Shift, Between the Reefs, etc.)? This affects whether the work section is a portfolio or a dispatches archive.

### Decision 2: The logo mark

Both existing sites make different choices:
- Version A uses the actual sunburst illustration photograph at 42px (too small, loses detail)
- Version B uses a custom SVG emblem (better: scalable, designed, consistent)

The SVG emblem in Version B is a credible start and should be the basis for the final mark. It may need refinement — tighter proportions, improved line weights, possible simplification. This is a one-time design decision that affects every page.

**Key question:** Refine Version B's existing SVG emblem, or commission a new custom mark?

### Decision 3: Illustration roles

Confirm the assignment:
- Sunburst illustration → Homepage hero (primary brand image)
- Books illustration → Services page or dark section (scholarship/foundation)
- Birds illustration → About page (character, nature, observation)

No illustration should appear at less than 180px effective diameter. No illustration should appear on a dark background.

### Decision 4: Navigation language

The existing "Services / Work / About / Contact" is functional but generic. Consider:
- "Investigations" in place of "Work" — signals character, costs nothing
- "The Practice" in place of "About" — slightly more institutional
- "Commission" or "Get in Touch" in place of "Contact" — the former is more character-appropriate, the latter is more accessible

Recommendation: **Investigations / Services / The Practice / Contact**. This is enough of a shift to communicate character without confusing navigation.

### Decision 5: Body font

This is the most technically straightforward decision with the most visible impact.

Recommendation: **Source Serif 4 for body text** (as in Version A). The contrast between Playfair Display headlines and Source Serif 4 body text is editorially appropriate and visually warm. Inter should remain only for small UI elements (navigation, tags, labels).

### Decision 6: Homepage headline

Both existing sites use "Complex questions. Clear answers." — it is functional but should be replaced with something more specific to this practice.

Options:
- "Making the Complicated Legible" ← **Recommended**
- "Understanding complicated things. Communicating them clearly."
- "The question comes before the dataset."
- "Independent analysis. Informed context."

### Decision 7: Whether to build investigation/case study pages

Currently both consulting sites link out to informedwanderer.com case study pages or GitHub repositories for detailed project documentation. This is a reasonable interim solution but means the consulting site itself has no depth — only summaries.

A richer version would have case study pages at gloriousconsulting.com/investigations/floodlines, etc. These would be independent of the portfolio site and would give the consulting site its own intellectual content. This is a significant additional build, but it would meaningfully improve the site's ability to demonstrate capability.

**Recommendation:** Build at least one case study page as a template, then expand. This is more important than any visual design decision.

### Decision 8: How to handle upcoming projects

The pipeline projects (Power Shift, Between the Reefs, Life Was Better, etc.) are either in-progress or recently completed. They should appear on the consulting site.

Options:
- List them with "in progress" status and minimal description
- Wait until they're complete to list them
- Feature them prominently with a placeholder treatment ("Currently investigating...")

**Recommendation:** A "Current Investigations" section that is honest about status is preferable to either hiding them or waiting. It signals that the practice is active and intellectually engaged.

### Decision 9: Relationship to informedwanderer.com

The portfolio at informedwanderer.com and the consulting site at gloriousmorning.com (or the GitHub Pages equivalent) serve different audiences and purposes. Currently they are closely linked — the consulting site's project case studies often link back to the portfolio.

Long-term, the consulting site should be able to stand independently. It should not require the portfolio site to explain its work. The case study pages referenced in Decision 7 would address this.

**Recommendation:** Plan for the consulting site to become self-sufficient over 12–18 months. In the interim, links to informedwanderer.com case studies are acceptable but should be clearly labeled.

### Decision 10: Hosting and deployment

Both existing sites use GitHub Pages (static hosting, no backend). This is the right choice for this practice:
- Zero infrastructure cost
- Simple deployment
- Complete control
- No vendor dependency

Maintain this. Any design direction proposed here is fully implementable on GitHub Pages with vanilla HTML, CSS, and minimal JavaScript.

### Summary of Pre-Implementation Checklist

```
[ ] 1. Choose creative direction (A, B, C, or B+upgrades)
[ ] 2. Decide on logo mark (refine existing SVG or new mark)
[ ] 3. Confirm illustration assignment (sunburst/books/birds roles)
[ ] 4. Confirm navigation language
[ ] 5. Confirm body font (Source Serif 4 recommended)
[ ] 6. Write and approve homepage headline
[ ] 7. Decide on case study pages (yes/no, timeline)
[ ] 8. Decide how to handle upcoming/in-progress investigations
[ ] 9. Decide on relationship to informedwanderer.com (links ok?)
[10. ] Review and approve About page copy (the most critical page)
```

---

*This document prepared as part of the brand strategy and creative direction process for Glorious Morning Consulting. December 2026.*

*Independent by nature. Analytical by profession. Glorious by aspiration.*
