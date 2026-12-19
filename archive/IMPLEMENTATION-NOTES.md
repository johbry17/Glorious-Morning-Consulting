# Implementation Notes
## Glorious Morning Consulting Website

*Prepared December 2026*

---

## What Was Built

This document explains the structure, design decisions, and maintenance workflow for the Glorious Morning Consulting website.

### Directory Layout

```
Glorious-Morning-Consulting/
│
├── design/                        # Original brand illustrations (do not modify)
│   ├── Antique Globe on Stacked Books.png
│   ├── Engraved Globe and Golden Sunburst.png
│   ├── Vintage Globe, Books, and Songbirds.png
│   ├── Glorious Morning Branding Moodboard.png
│   └── Six Directions for Glorious Morning Consulting.png
│
├── archive/
│   └── prototypes/                # Three homepage design explorations
│       ├── index.html             # Comparison page (open this first)
│       ├── prototype-a/           # Restrained Editorial
│       ├── prototype-b/           # First Light Synthesis (recommended)
│       └── prototype-c/           # The Curious Cabinet (most expressive)
│
├── temp/
│   ├── Glorious Morning A/        # Previous version A (reference only)
│   ├── Glorious Morning B/        # Previous version B (reference only)
│   ├── portfolio/                 # informedwanderer.com source (reference)
│   └── Glorious-Morning-Next/     # THE NEW SITE (this is what you're building)
│
├── DESIGN-STRATEGY.md             # Initial brand strategy document
├── RESEARCH-AND-POSITIONING.md    # Commercial positioning assessment
└── IMPLEMENTATION-NOTES.md        # This document
```

### New Site Structure (`temp/Glorious-Morning-Next/`)

```
Glorious-Morning-Next/
├── index.html                     # Homepage
├── investigations.html            # All investigations archive
├── services.html                  # Services description
├── about.html                     # About the practice
├── contact.html                   # Contact and inquiry form
├── investigations/
│   ├── trade-winds-and-headwinds.html   # Case study
│   └── tico-nomics.html                 # Case study
├── css/
│   └── main.css                   # Complete shared stylesheet (~2,000 lines)
├── js/
│   └── main.js                    # Mobile nav toggle + scroll behavior
├── favicon.svg                    # SVG globe+books emblem
└── resources/
    ├── images/
    │   ├── globe-books.png         # Antique Globe on Stacked Books
    │   ├── globe-sunburst.png      # Globe with Golden Sunburst (homepage hero)
    │   └── globe-songbirds.png     # Globe with Songbirds (about page)
    └── thumbnails/
        ├── trade-winds-thumb.webp
        ├── tico-nomics-thumb.webp
        ├── island-time-interrupted-thumb.webp
        ├── floodlines-thumb.webp
        ├── capital-crashpad-thumb.webp
        └── walk-to-mordor-thumb.webp
```

---

## Design Direction Selected

**Prototype B — First Light / Natural Inquiry Synthesis** was selected as the foundation for the full site.

### Why Prototype B

The three prototypes span a range from clean/commercial (A) to distinctive/expressive (C). Prototype B occupies the strongest position: warm enough to communicate the natural history/engraving aesthetic, professional enough to work for a range of prospective clients, and distinctive enough to be memorable.

Specific strengths that drove the selection:
- **Cormorant Garamond in italic** for the headline is genuinely unusual among consultancy sites without feeling antiquarian
- **Parchment/cream backgrounds** are consistent with the engraving illustrations
- **Circular medallion for the sunburst illustration** elevates it from decoration to emblem
- **DM Mono datelines on project cards** give the work a research-publication character
- **Intro band** between hero and services is an elegant editorial touch borrowed from Version B
- **Four-font system** (Cormorant + Source Serif 4 + Inter + DM Mono) is well-differentiated and appropriate to the work

### What Was Incorporated from Other Concepts

From **Prototype C**:
- Numbered definition-style service layout (available on the services page)
- The songbirds illustration assigned exclusively to the About page

From the **design moodboard**:
- The consistent palette of Navy / Sage / Gold / Terracotta / Cream
- The natural history character of the brand

---

## Site Architecture

```
Home (/)
│
├── Investigations (/investigations.html)
│   ├── Trade Winds & Headwinds (/investigations/trade-winds-and-headwinds.html)
│   └── Tico-nomics (/investigations/tico-nomics.html)
│
├── Services (/services.html)
│
├── About (/about.html)
│
└── Contact (/contact.html)
```

### Navigation

Navigation labels: **Investigations | Services | About | Contact**

The choice of "Investigations" over "Work" or "Portfolio" is intentional. It signals that the projects are independent analytical research — not commissioned deliverables and not generic portfolio pieces.

---

## Case Study Publishing Workflow

### Case Study Template Structure

Each investigation case study page follows this structure:

1. **Investigation hero** — Parchment background, breadcrumb, domain tags (DM Mono pills), dateline, H1 title, italic subtitle, external links (Full Study + GitHub)
2. **Key findings bar** — Navy background, 4 statistics in Cormorant Garamond + DM Mono labels
3. **The Question** — 1–2 paragraphs: what was being investigated and why
4. **Why It Matters** — 1–2 paragraphs: the real-world stakes
5. **The Approach** — 1–2 paragraphs: research design without excessive technical detail
6. **Selected Findings** — 3-column grid of finding cards (`.case-findings`)
7. **What This Work Demonstrates** — Bulleted list with ✦ markers
8. **Closing CTA** — "Working on a similar question? Get in touch →"

### How to Add a New Case Study

1. **Copy the template**:
   ```
   copy temp\Glorious-Morning-Next\investigations\tico-nomics.html
        temp\Glorious-Morning-Next\investigations\new-project-name.html
   ```

2. **Update the `<head>`**: title, description meta tag

3. **Update the hero section**: breadcrumb slug, domain tags, dateline, H1, subtitle, external links (full study URL + GitHub URL)

4. **Update the findings bar**: 4 key statistics. Use actual numbers from the project.

5. **Update the four case sections**: The Question, Why It Matters, The Approach, Selected Findings

6. **Update the demonstrates list**: What capabilities does this project demonstrate?

7. **Add a thumbnail**: Copy the project thumbnail to `resources/thumbnails/` and add it to `investigations.html`

8. **Add to investigations.html**: Either as a full-width featured card (for major investigations) or as a grid card (for smaller investigations)

9. **Add to index.html selected work** (optional): If it should appear on the homepage, update the three featured project cards

### Content Decisions for Case Studies

The case study is a **commercial document**, not a technical document. Write for a foundation program officer or a tourism authority director, not a methodologist.

The case study answers:
- What was the question?
- Why did it matter?
- What was found?
- What does this demonstrate about the practice's capabilities?
- How would you engage similar work?

**Do not duplicate the full methodology documentation.** The external links to the full study (johbry17.github.io/Project/) and GitHub repository contain complete technical documentation. The case study links there for visitors who want that depth.

---

## Contact Form Setup

The contact form uses [Formspree](https://formspree.io/). The current form action is a placeholder:

```html
<form action="https://formspree.io/f/REPLACE_WITH_FORM_ID" method="POST">
```

**To activate the contact form:**

1. Create a free account at [formspree.io](https://formspree.io/)
2. Create a new form linked to `bryan.johns@informedwanderer.com`
3. Copy the form ID (the hash in the form URL)
4. Replace `REPLACE_WITH_FORM_ID` in `contact.html` with the actual ID
5. Test the form

Formspree free tier: 50 submissions/month, no backend required, works with GitHub Pages.

**Alternative**: Remove the form entirely and use a plain mailto link:
```html
<a href="mailto:bryan.johns@informedwanderer.com">bryan.johns@informedwanderer.com</a>
```

---

## Previewing the Site Locally

The site is a static HTML/CSS/JS project with no build step or server requirements. You can preview it in several ways:

### Option 1: VS Code Live Server (recommended)
1. Install the Live Server extension in VS Code
2. Open `temp/Glorious-Morning-Next/index.html`
3. Click "Go Live" in the status bar
4. Browser opens at `http://127.0.0.1:5500/`

### Option 2: Python simple server
```powershell
cd "C:\Users\johbr\Data-Analyst\Projects\Glorious-Morning-Consulting\temp\Glorious-Morning-Next"
python -m http.server 8080
```
Then open `http://localhost:8080/` in a browser.

### Option 3: Open directly in browser
Open `index.html` directly with a browser. Some features (fonts, relative paths) work best with a server, but the structure and layout are visible directly.

### Viewing prototypes
Open `archive/prototypes/index.html` in a browser to see the comparison page. Each prototype links to its own standalone page.

---

## Deploying to GitHub Pages

The site can be deployed as-is to GitHub Pages:

1. **Option A — Repository root**: Move the contents of `temp/Glorious-Morning-Next/` to the repository root (or a new dedicated repository)
2. **Option B — `/docs` folder**: Move contents to a `/docs/` folder and configure GitHub Pages to serve from there
3. **Option C — Dedicated repository**: Create a new repository (`glorious-morning-consulting`) and push the site files there

For GitHub Pages, the site must be at the root of the served folder. All paths are relative, so this works without modification.

**Custom domain**: Add a `CNAME` file to the repository containing your domain name, then configure DNS.

---

## Technical Details

### CSS Architecture

The main stylesheet (`css/main.css`) is organized into 24 numbered sections:

1. CSS Custom Properties (design tokens)
2. Reset & Base
3. Typography
4. Layout (container, grids, section padding)
5. Navigation
6. Buttons and links
7. Hero section
8. Intro band
9. Service cards
10. Project cards
11. Section background variants
12. About teaser (navy section)
13. CTA section
14. Page heroes (inner pages)
15. Footer
16. Ornamental dividers
17. Service detail layout (services page)
18. Investigation grid layout
19. Case study styles
20. Contact form
21. About page specific
22. Responsive breakpoints (1024px, 768px)
23. Supplementary utility classes
24. Print styles

### JavaScript

`js/main.js` does exactly two things:
- Mobile navigation toggle (hamburger menu opens/closes)
- Scroll shadow on navigation (adds `.scrolled` class after 50px)

No frameworks. No dependencies. No jQuery.

### Fonts

All fonts load from Google Fonts:
- **Cormorant Garamond** — display/headlines
- **Source Serif 4** — body text
- **Inter** — navigation and UI
- **DM Mono** — metadata, datelines, tags

The site renders correctly without Google Fonts (all stacks fall back to Georgia and system-ui).

### Images

All images are served locally from `resources/`. No external image CDN dependencies.

Illustration images (`.png`) range 200–800KB. For production, consider compressing with:
```
# Using ImageMagick or similar
convert globe-sunburst.png -quality 85 -resize 480x480 globe-sunburst-opt.png
```

Thumbnail images (`.webp`) are already optimized from the original portfolio source.

---

## Decisions Remaining

The following decisions require your input before the site goes live:

### 1. Contact form backend
Choose Formspree (free tier) or a plain mailto link. See the Contact Form Setup section above.

### 2. Final homepage headline
"Better questions. Clearer views." is the current choice. Consider alternatives:
- "Making the Complicated Legible"
- "Understanding complicated things. Communicating them clearly."
- "The question comes before the dataset."

### 3. Illustration roles — confirm or adjust
Current assignment:
- **Sunburst** → Homepage hero (primary brand image)
- **Songbirds** → About page
- **Books** → Services page (subtle supporting role)

### 4. Services page copy refinement
The services page currently uses the full case study-style copy from the design strategy. You may want to tighten each service description to 2–3 paragraphs for the web.

### 5. About page copy review
The about page contains the essential story but should be reviewed for personal accuracy and voice before publication. Particularly:
- The "scenic route" framing
- The specific claim about working in USVI
- The EB White quote (consider whether to include it on the consulting site vs. portfolio)

### 6. Deployment location
Decide on the GitHub Pages deployment approach (repository root, `/docs/` folder, or dedicated repository).

### 7. CNAME / domain
If a custom domain is planned for the consulting site, it needs to be set up separately from the portfolio domain.

### 8. Future case study pages
The two completed case studies (Trade Winds & Headwinds, Tico-nomics) are templates for future additions. When Power Shift, Between the Reefs, Life Was Better, The Aid Ledger, etc. are completed, add them following the case study workflow above.

### 9. Analytics
If you want to track site visits, add a simple analytics solution:
- **Plausible** (privacy-friendly, $9/month)
- **Fathom** (similar)
- **Google Analytics** (free, more complex)
- **No analytics** (perfectly reasonable for a small practice)

---

## Relationship to the Portfolio

The consulting site (`Glorious-Morning-Next`) and the portfolio (`informedwanderer.com`) serve different audiences:

| Consulting site | Portfolio |
|---|---|
| Prospective clients | Employers, collaborators, peers |
| "What can you do for us?" | "What is the full range of your work?" |
| Completed Field Notes only | All projects (Field Notes + Workshop) |
| Services-first framing | Work-first framing |
| First person + institutional "the practice" | First person throughout |

**How they link:**
- Consulting site investigation case studies → link to full portfolio project pages for detailed methodology
- Consulting site about page → mentions the portfolio for additional context
- Portfolio hire page → could reference the consultancy as the engagement channel for independent work

**What to avoid:**
- Do not duplicate full project documentation across both sites
- Do not create a separate blog/field-notes section on the consulting site
- Do not let the two sites become visually identical (they serve different purposes)

---

## What to Refine Together

After reviewing the site in a browser, the most likely areas for iterative refinement are:

1. **Copy voice on the about page** — The agent's draft is accurate but may benefit from personalization
2. **Services page length** — Currently detailed; may want condensed versions for web reading
3. **Homepage hero headline** — "Better questions. Clearer views." is good; worth considering alternatives
4. **Project selection** — The three homepage featured projects (Trade Winds, Tico-nomics, Floodlines) represent the strongest current evidence; reconsider if other projects are better suited
5. **Afternoon line placement** — Currently in the CTA and footer; consider whether it should appear earlier
6. **Mobile layout testing** — The responsive breakpoints need browser testing at various screen sizes

---

*Implementation by Glorious Morning Consulting, December 2026.*
*The site is a static HTML/CSS/JS project, compatible with GitHub Pages, requiring no backend dependencies.*
