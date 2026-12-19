# Design Strategy: The Curious Cabinet
## A Second Website Direction for Glorious Morning Consulting

*December 2026*

---

## Concept

**The Curious Cabinet** is the second visual direction for Glorious Morning Consulting, built in parallel with First Light. Where First Light is warm, editorial, and professionally accessible, The Curious Cabinet pushes the same underlying brand identity into distinctly more expressive territory.

The concept draws on the visual language of:
- 19th-century natural history societies and their publications
- Scientific field notebooks and specimen journals
- Editorial publications — not news magazines, but long-form scholarly periodicals
- Cabinets of curiosity (Wunderkammern): collections organized by a keen, specific intelligence

The result should feel like a website built by a specific person with a specific intellectual character — not assembled from a consultancy template.

---

## How It Differs from First Light

Both directions use the same design foundations: Cormorant Garamond + Source Serif 4 + Inter + DM Mono, the same color palette family, the same brand illustrations. The differences are in how those ingredients are deployed.

| Element | First Light | Curious Cabinet |
|---|---|---|
| Navigation | Sticky top nav with logo | Editorial masthead header; compact sticky nav secondary |
| Hero | Sunburst in circular medallion | Songbirds as a plate (not in a circle) |
| Typography scale | Standard editorial | Larger, more dramatic; h1 at 5rem+ italic |
| Section dividers | Thin ornamental rule | Double-rule ornamental bands (more elaborate) |
| Project tags | Rounded pills | Rectangular specimen labels (DM Mono) |
| Services layout | Numbered cards (top gold border) | Numbered Roman-numeral definitions |
| Project cards | White background, gold top border | Cabinet cards (fine border all around) |
| Case studies | Standard template | More editorial: thesis statement, specimen boxes, dashboard plates |
| About page | Standard professional biography | More personal; includes creative work sidebar (Walk to Mordor, Waypoints) |

---

## Visual Identity

### Color Palette

```css
--ink:        #1A1510;   /* Primary text — warm deep brown-black */
--gold:       #B8882A;   /* Accent — slightly more antique */
--sage:       #3D5430;   /* Deep forest green */
--terra:      #8B3018;   /* Deep terracotta */
--parchment:  #F5F0E6;   /* Primary background */
--cream:      #EAE4D4;   /* Secondary background */
--paper:      #FAF7F2;   /* Lightest surface */
--stone:      #7A7060;   /* Muted gray-brown for labels */
--rule:       #C8BC9E;   /* Borders and rules */
--navy:       #0F2436;   /* Deep sections, footer */
```

The palette is closely related to First Light but shifted slightly toward more antique, slightly more saturated tones. The gold is a touch darker and more ochre; the sage is deeper; the terra is heavier.

### Typography

Same four fonts as First Light, different deployment:

**Cormorant Garamond** — used at LARGER sizes. h1: clamp(2.8rem, 6vw, 5rem). The masthead name appears at 1.4rem small-caps tracking. Pull quotes at 2.2rem italic. This is a display font and it should behave like one.

**Source Serif 4** — same body text role as First Light.

**Inter** — same UI role; used more sparingly here because the design leans more into serif character.

**DM Mono** — slightly more prominent than in First Light. Specimen labels, datelines, methodology notes, page metadata.

### The Masthead

The Curious Cabinet opens with an editorial masthead that is unique among consultancy websites. Rather than a standard sticky nav, the page opens with a full-width header that reads like a journal's front matter:

```
════════════════════════════════════════════════════
              [BIRD MARK SVG]
         GLORIOUS MORNING CONSULTING
       Independent Research · Data Analysis
          Research · Visualization
════════════════════════════════════════════════════
   Investigations  ·  Services  ·  About  ·  Contact
════════════════════════════════════════════════════
```

The masthead is not sticky. Below it, a slim sticky nav takes over for scrolling. The masthead appears on every page at the top (non-sticky), giving the site a consistent editorial identity.

### The Double-Rule Ornament Band

Between every major section, a full-width ornamental band appears:

```
─────────────────── ✦ ───────────────────
─────────────────────────────────────────
```

Two parallel horizontal rules (outer 1.5px, gap 6px, inner 0.5px) in `--rule` color, with a centered `✦` in gold against the page background color. This is the Curious Cabinet's most distinctive recurring element.

### The Plate (Illustration Display)

The songbirds illustration appears in the hero as a "plate" — a bordered rectangular frame with a thin caption line, like a plate in a natural history book. No circle, no medallion, no shadow effect. Just the illustration in its proper rectangular context, with space to breathe.

### Cabinet Cards (Project Cards)

Where First Light uses cards with a gold top border, the Curious Cabinet uses fine-bordered "cabinet" cards:

```
┌──────────────────────────────────────────┐
│  [THUMBNAIL IMAGE]                        │
│ ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ │
│  [SPECIMEN LABELS]  DATELINE             │
│  H3 Project Title                        │
│  "Italicized tagline / sub"              │
│  Description text...                     │
│  [Footer links]                          │
└──────────────────────────────────────────┘
```

The fine border all around, the thin rule between image and content, and the specimen labels differentiate these from standard cards.

### Specimen Labels

Where First Light uses rounded pill tags, the Curious Cabinet uses rectangular DM Mono specimen labels:

```
┌──────────────┐ ┌───────────────────┐
│ GEOSPATIAL   │ │ ENVIRONMENTAL     │
│              │ │ POLICY            │
└──────────────┘ └───────────────────┘
```

Small, rectangular, DM Mono text. Light border, no fill. These look like taxonomy labels or specimen tags.

---

## Homepage Structure

```
┌─────────────────────────────────────────────────┐
│  [MASTHEAD: rule, bird mark, name, rule, nav]   │
├─────────────────────────────────────────────────┤
│  [STICKY NAV: compact, activates on scroll]     │
├─────────────────────────────────────────────────┤
│  HERO (parchment bg)                            │
│  ┌────────────────┐  ┌───────────────────────┐  │
│  │ — small rule — │  │  [SONGBIRDS PLATE]    │  │
│  │ "An Independent│  │  bordered rectangle   │  │
│  │  Research..."  │  │  illustration         │  │
│  │                │  │  caption line below   │  │
│  │  H2 "Making    │  └───────────────────────┘  │
│  │  the           │                             │
│  │  Complicated   │                             │
│  │  Legible"      │                             │
│  │                │                             │
│  │  [links]       │                             │
│  │ — small rule — │                             │
│  └────────────────┘                             │
├─────────────────────────────────────────────────┤
│  [DOUBLE-RULE ORNAMENT BAND]                    │
├─────────────────────────────────────────────────┤
│  SERVICES (cream bg)                            │
│  WHAT I DO                                      │
│  Three modes of analytical work                 │
│                                                 │
│  I.   Data Analysis & Visualization            │
│  II.  Research & Evidence Synthesis            │
│  III. Geospatial & Place-Based Analysis        │
├─────────────────────────────────────────────────┤
│  [DOUBLE-RULE BAND]                             │
├─────────────────────────────────────────────────┤
│  INVESTIGATIONS (parchment bg)                  │
│  Three cabinet cards: Floodlines, Capital       │
│  Crashpad, Trade Winds                          │
├─────────────────────────────────────────────────┤
│  [DOUBLE-RULE BAND]                             │
├─────────────────────────────────────────────────┤
│  ABOUT TEASER (deep navy bg)                    │
│  "Analysis grounded in something"               │
│  Pull quote: "I read data like a scientist      │
│  and a room like a bartender."                  │
├─────────────────────────────────────────────────┤
│  [DOUBLE-RULE BAND]                             │
├─────────────────────────────────────────────────┤
│  CTA (parchment bg, centered)                   │
│  "Have a question worth investigating?"         │
├─────────────────────────────────────────────────┤
│  FOOTER (deep navy bg)                          │
└─────────────────────────────────────────────────┘
```

---

## Case Study System

The Curious Cabinet introduces a more flexible case study framework than First Light's standard template.

### Two Case Study Types

**Type A: Dashboard-led investigations** (Floodlines, Capital Crashpad)

For projects that are primarily interactive analytical products:

1. Investigation hero with plate-preview of the actual dashboard
2. Large italic "thesis" statement (the central finding, one sentence)
3. Key findings (4 specimen-numbered observations)
4. The Question — 2 paragraphs
5. Why It Matters — 2 paragraphs
6. Data and Approach — prose + specimen-box aside (data sources, tools, methodology key facts)
7. Selected Findings — 3 visual cards with specific findings
8. The Dashboard and Guided Tour — large CTA + description of the interactive experience
9. What This Work Demonstrates — bullet list
10. Closing contact invitation

The dashboard plate is a prominent visual element in Type A: a bordered preview frame with the thumbnail, an overlay with an "Explore the Dashboard" CTA, and a caption line showing key numbers (towns, metrics, etc.).

**Type B: Report-led investigations** (Trade Winds, Tico-nomics, Island Time)

For projects that are primarily research reports:

1. Investigation hero
2. Central research question as the opening
3. Key metrics/findings as a small data bar
4. Sections: Background, Question, Approach, Findings, Conclusions
5. Selected charts from the report
6. What it demonstrates
7. Closing CTA

Both types share: common nav, common footer, common ornamental elements, and the specimen-label tag system.

### Why Two Templates?

Floodlines and Capital Crashpad are fundamentally different from the three report-led investigations. They are interactive products with dashboards, guided tours, neighborhood/town-level detail panels, and multiple visualization types. Forcing them into the same case-study structure as a Quarto report obscures what makes them distinctive.

The Type A template foregrounds the interactive nature of the work. It treats the dashboard as a primary artifact, not a supplementary link. The guided tour gets its own section. This better communicates what someone commissioning similar work would actually receive.

---

## The New Brand Mark

The Curious Cabinet uses a new SVG brand mark that incorporates the songbird from the songbirds illustration.

Design specifications:
- A small songbird (profile silhouette, simplified) perched on top of a globe
- The globe rests on a stack of books
- Fine engraved-style lines (thin strokes, not solid fills)
- Navy (#0F2436) for all lines; gold (#B8882A) for the bird's chest accent
- Parchment fill (#F5F0E6) for the book spines
- viewBox="0 0 64 80" to accommodate the bird above the globe
- Legible at 28-32px (favicon size) through line simplification

The mark is distinct from First Light's globe+sunburst in that:
- It includes the bird (connecting to the songbirds illustration)
- No sunburst rays (that element remains specific to the sunburst illustration)
- The composition is taller (bird adds height)

Both marks are related (globe + books) but visually differentiated. Someone familiar with both sites would recognize them as the same brand, but the marks are not identical.

---

## Information Architecture

Same five pages as First Light:
- Home
- Investigations
- Services
- About
- Contact

Two case study pages:
- investigations/floodlines.html
- investigations/capital-crashpad.html

The investigations page shows all five completed Field Notes. Trade Winds, Tico-nomics, and Island Time appear as cabinet cards (smaller than the featured Floodlines/Capital Crashpad full-width cards). Links go to their respective full study pages (johbry17.github.io/...) rather than to local case study pages on the consulting site.

Walk to Mordor and Waypoints appear only on the About page, in a "Creative Work" sidebar, clearly labeled as personal projects not formal investigations.

---

## Comparison with First Light

Both sites are complete, credible, and appropriate for Glorious Morning Consulting. They make genuinely different design bets:

| Dimension | First Light | Curious Cabinet |
|---|---|---|
| Opening impression | Warm, professional, accessible | Distinctive, editorial, curious |
| Prospective client interpretation | "This is a professional consulting practice" | "This is an unusual and interesting person" |
| Risk | Generic | Too eccentric for some audiences |
| Strength | Broadly commercial | Memorable, distinctive, more authentic |
| Best audience | Broad range of nonprofits and orgs | Research institutes, foundations, policy orgs |

Neither is "right." They are different bets about who the most valuable audience is and what will convert that audience into clients or collaborators.

---

## Implementation Notes

The Curious Cabinet is located at:
`temp/Glorious-Morning-Curious-Cabinet/`

The CSS is in `css/curious.css`. The JavaScript is in `js/curious.js`.

The site uses the same fonts and color family as First Light but different CSS classes and layouts. The two sites share no CSS.

For deployment, both sites can coexist in separate repositories:
- First Light: existing `johbry17/Glorious-Morning` repo (or new)
- Curious Cabinet: new repo

---

*Design strategy document for Glorious Morning Consulting, December 2026.*
