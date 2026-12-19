# Research and Positioning — Revised
## Glorious Morning Consulting: A More Complete Assessment

*Prepared December 2026 — updated after full project review*

---

## A note on this document

This document supersedes the initial RESEARCH-AND-POSITIONING.md from the First Light build. That document relied primarily on README files and portfolio summaries. This version is based on actual inspection of the live projects, their research designs, their outputs, and the LinkedIn profile. The assessment and positioning recommendations have changed in important ways.

---

## Table of Contents

1. [What the Full Project Review Revealed](#1-what-the-full-project-review-revealed)
2. [Comparative Project Assessment](#2-comparative-project-assessment)
3. [Walk to Mordor and Waypoints — A Separate Question](#3-walk-to-mordor-and-waypoints--a-separate-question)
4. [Professional Identity — What LinkedIn and the Portfolio Actually Say](#4-professional-identity--what-linkedin-and-the-portfolio-actually-say)
5. [Revised Positioning](#5-revised-positioning)
6. [Target Audiences and Clients](#6-target-audiences-and-clients)
7. [Services and Deliverables](#7-services-and-deliverables)
8. [Brand Concept and Personality](#8-brand-concept-and-personality)
9. [Website Messaging](#9-website-messaging)
10. [What Not to Claim](#10-what-not-to-claim)
11. [Items Requiring Review Before Publication](#11-items-requiring-review-before-publication)

---

## 1. What the Full Project Review Revealed

The previous positioning document treated all five Field Notes as roughly equivalent demonstrations of analytical capability. That was wrong. The five projects are genuinely different in kind, scale, and commercial relevance.

The most important correction: **Floodlines and Capital Crashpad are not research reports. They are sophisticated interactive analytical products.** They have dashboards, guided tours, multiple visualization types, neighborhood/town-level detail panels, and PostgreSQL or GeoPandas backends. They demonstrate a meaningfully different — and more demanding — set of capabilities than a Quarto research report.

The previous document also overweighted tourism and international development as the primary commercial lens because those subjects dominated the first three Field Notes examined. After inspecting all projects, the more accurate description is that the practice's strongest work addresses **environmental risk and public investment** (Floodlines), **urban market structure and platform governance** (Capital Crashpad), and **tourism economics and disaster recovery** (Trade Winds). These span multiple domains and cannot be reduced to a single sector identity.

Additional findings from the review:

- **Floodlines is the flagship.** The LinkedIn profile lists it first. The research is the most rigorous. The article "The Geography of Institutional Memory" is excellent analytical writing that doubles as a demonstration of policy literacy. The project demonstrates geospatial engineering, statistical analysis, federal data integration, dashboard engineering, and institutional knowledge — simultaneously.

- **Capital Crashpad demonstrates different strengths.** The PostgreSQL pipeline and structural-break analysis are the most technically demanding data engineering in the portfolio. The dashboard visualizations (Lorenz curve, violin plots, Pareto analysis, neighborhood density maps) are sophisticated. The policy question — platform governance vs. city regulation — is sharp and commercially relevant.

- **The academic background is more directly relevant than previously understood.** The American University MA thesis was on forest conservation finance in Costa Rica (PES and REDD+). The UPEACE degree involved fieldwork with rural and indigenous communities on the Osa Peninsula. These are not incidental. They are the reason Tico-nomics exists and the reason the approach to environmental risk in Floodlines is rooted in something beyond technique.

---

## 2. Comparative Project Assessment

### Floodlines
**Tagline**: *Risk is not equally distributed. Neither is the money to address it.*

**What it actually is**: An index-based spatial analysis of FEMA hazard-mitigation funding alignment across Vermont's 250+ towns, combined with an interactive dashboard and companion analytical article.

**Research quality**: Excellent. The central question is precisely framed. The methodology is rigorous: three risk model specifications (expected annual loss, EAL per capita, FEMA NRI), 20+ sensitivity tests including leave-one-variable-out analysis and normalization comparison, Moran's I spatial autocorrelation, logistic regression (AUC ~0.70), and OLS regression (R² ≈ 0 for funding amounts). The key finding — that past insurance claims predict funding (~0.55 Spearman) far better than modeled need (0.10–0.30) — is well-supported and honestly presented. The article "The Geography of Institutional Memory" provides the institutional argument that explains *why* this pattern exists.

**Data capability**: Excellent. Six federal and state data sources (FEMA NRI, FEMA HMA via OpenFEMA, NFIP claims, ACS demographics, Vermont ANR River Corridors, Census TIGER/Line). Full ETL pipeline in reproducible Jupyter notebooks. Inflation-adjusted to 2025 dollars. Log-transformed funding distribution. Town-level spatial join.

**Technical capability**: Excellent. Python, GeoPandas, Leaflet, D3.js, scikit-learn, Shepherd.js for the guided tour. Full GIS preprocessing pipeline. Dynamic model switching in the dashboard. Town-level detail panel. Mobile-responsive layout.

**Communication**: Excellent. The dashboard is well-designed: a Shepherd-guided narrative tour, choropleth with six metrics, model switcher, scatter plot, town snapshot panel, and rankings table. The companion article is substantive and readable. The infographic provides a research-at-a-glance overview.

**Domain expertise**: Strong. Demonstrates understanding of FEMA's program structure (HMGP, BRIC, FMA), disaster declaration triggers, presidential declarations, benefit-cost analysis requirements, and administrative capacity constraints. This is not technical knowledge; it is institutional knowledge.

**Commercial relevance**: Very high. Organizations that work on climate risk, disaster mitigation, environmental equity, community resilience, or public investment can directly engage with this question. The methodology (index construction, need vs. investment comparison) is transferable to many other policy domains.

**What it demonstrates to a prospective client**: That independent analytical work can combine technical rigor with genuine policy literacy; that an interactive tool can communicate complex findings to non-technical audiences; and that the analysis will be honest about what it cannot show.

---

### Capital Crashpad
**Tagline**: *What followed was not a gradual cooling but a visible structural break.*

**What it actually is**: An interactive dashboard analyzing the structural change in Washington, D.C.'s short-term rental market following Airbnb's 2024 platform-wide identity verification and listing-quality enforcement.

**Research quality**: Very good. The structural break finding — 1,777 listings dropped between Q1 and Q2 2024, timing aligned with Airbnb's platform changes rather than D.C.'s 2022 STR law — is well-supported. The analysis is specific and evidence-based, not speculative.

**Data capability**: Very good. PostgreSQL as the analytical backbone. Python ETL from Inside Airbnb quarterly scrapes. Geospatial join with Census Reporter neighborhood data. Quarterly reconciliation.

**Technical capability**: Very good. Leaflet interactive map, D3 visualizations (violin plots, Lorenz curve, Pareto analysis), neighborhood-level detail panel, density normalization. The Lorenz curve and Gini coefficient for revenue concentration are sophisticated choices that reveal market structure beyond simple counts.

**Communication**: Excellent. The dashboard is well-structured with clear metric definitions, relative vs. absolute toggle, and multiple distribution visualizations. The case study article provides the structural break analysis in narrative form with inline visualizations.

**Domain expertise**: Good. Demonstrates understanding of platform economics, STR regulation (D.C. law, licensing categories), minimum-night threshold gaming, host structure (single- vs. multi-property), and the limits of municipal regulation when platforms can act unilaterally.

**Commercial relevance**: High. Directly applicable to housing nonprofits, tenant advocacy organizations, urban policy research, platform governance research, and local government analytical offices. The underlying methodology (structural break identification, market segmentation, operator concentration) is reusable.

**What it demonstrates**: Data engineering depth (PostgreSQL pipeline), market structure analysis, geospatial skills at urban scale, and the ability to identify and investigate a surprising finding rather than simply describe what the data shows.

---

### Trade Winds & Headwinds
**Tagline**: *Air arrivals came back. The tourism economy did not — not entirely.*

**What it actually is**: A descriptive longitudinal analysis of the USVI tourism economy over 25 years, examining recovery across five indicator categories (visitor activity, accommodation, employment, economic output, geographic patterns) after two major disruptions.

**Research quality**: Very good. The design decision to refuse the simple narrative of "arrivals returned = recovery" is analytically honest and substantively important. Multi-source reconciliation (8 datasets) with explicit acknowledgment of comparability limitations. Well-calibrated conclusions: descriptive, not causal.

**Data capability**: Good. Eight sources (USVIBER, FRED/BLS, BEA, NPS IRMA, BLS QCEW, Census Economic Census, World Bank WDI, mainland CPI-U as inflation proxy). Careful about source-specific coverage and limitations.

**Technical capability**: Good. Python analysis, Quarto report, well-designed chart series (indexed to 2016). The presentation of multiple independent sources telling a consistent story is methodologically credible.

**Communication**: Very good. The Quarto report is well-written and well-organized. The indexed comparison charts make the multi-indicator divergence legible. The personal connection (worked in USVI tourism; returned post-COVID) adds authentic context.

**Domain expertise**: Strong — the most direct connection to USVI and tourism economics in the portfolio. Personal credibility from having worked there.

**Commercial relevance**: Good for specific audiences. Destination management organizations, tourism authorities, Caribbean development organizations, and small-island economic development programs would find this directly relevant.

---

### Island Time, Interrupted
**Tagline**: *Exposure predicts the shock. It doesn't predict the recovery.*

**What it actually is**: A comparative cross-country analysis of tourism dependence and economic recovery across 29 small island developing states following COVID-19.

**Research quality**: Good. The central finding is counter-intuitive and carefully supported: pre-pandemic tourism dependence predicted the depth of the 2020 shock (R² ~41%, p < 0.05) but was not significantly associated with 2024 GDP recovery. The analysis sensibly tests robustness (alternative exposure measure, Maldives influence, alternative baseline years). Appropriate epistemic modesty throughout.

**Data capability**: Good. World Bank WDI, Our World in Data tourism receipts, UN-OHRLLS SIDS classification. R analysis.

**Technical capability**: Good. R, Quarto, ggplot2 scatter plots with confidence intervals, indexed trajectory charts.

**Communication**: Very good. The writing is clear and the finding is communicated with appropriate nuance ("vulnerability and resilience are not mirror images").

**Domain expertise**: Good. Comparative development economics, SIDS framework, tourism dependence literature.

**Commercial relevance**: Moderate — specialized audience. Most relevant to international development organizations, climate resilience programs, and regional development banks working with small island economies.

---

### Tico-nomics
**Tagline**: *The relationship evolved as both changed.*

**What it actually is**: A descriptive historical analysis of the World Bank Group's 45-year financing relationship with Costa Rica, tracing IBRD, IFC, and MIGA engagement across four institutional periods.

**Research quality**: Good. Well-designed descriptive study. The decision to express historical commitments in constant 2025 dollars (GDP deflator) and to analyze instrument composition separately from sector composition is methodologically sound. Explicit about data gaps (no 1990s abstracts, incomplete sector allocations for 2020s DPLs).

**Data capability**: Good. Four World Bank data sources reconciled across different formats (statement of loans, projects portal, API extract, IFC disclosures). R analysis.

**Technical capability**: Good. R, Quarto, ggplot2 figure series.

**Communication**: Excellent. The narrative is the strongest writing in the portfolio. The historical context — Costa Rica's social compact, the SAL III cancellation, the transition to Payments for Environmental Services, the 2020s fiscal-decarbonization convergence — is genuinely interesting and shows real institutional knowledge.

**Domain expertise**: Strong — particularly deep given the MA thesis on PES and REDD+ in Costa Rica. The analysis is grounded in familiarity with the country, not just the data.

**Commercial relevance**: Good but narrow. Best suited for development finance researchers, think tanks doing institutional analysis (CGD, ODI, 3ie), and organizations analyzing World Bank program effectiveness.

**Note**: The direct connection between the MA thesis (Costa Rica forest conservation finance) and this project is a credibility signal worth making explicit. This is not random subject-matter knowledge; it comes from sustained academic engagement.

---

### Summary Comparative Table

| Dimension | Floodlines | Capital Crashpad | Trade Winds | Island Time | Tico-nomics |
|---|---|---|---|---|---|
| Research quality | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★☆☆ | ★★★☆☆ |
| Data capability | ★★★★★ | ★★★★☆ | ★★★☆☆ | ★★★☆☆ | ★★★☆☆ |
| Technical capability | ★★★★★ | ★★★★☆ | ★★★☆☆ | ★★★☆☆ | ★★★☆☆ |
| Communication | ★★★★★ | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★★ |
| Domain expertise | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★☆☆ | ★★★★☆ |
| Commercial relevance | ★★★★★ | ★★★★☆ | ★★★☆☆ | ★★☆☆☆ | ★★☆☆☆ |

### Editorial Decisions for the Consulting Site

**Prominent placement (homepage and investigations page featured cards)**: Floodlines, Capital Crashpad

**Investigations page grid (all completed Field Notes)**: Trade Winds, Island Time, Tico-nomics

**Formal investigations page only**: None need to be excluded; all five belong as completed Field Notes.

---

## 3. Walk to Mordor and Waypoints — A Separate Question

### Walk to Mordor

Walk to Mordor is a technically sophisticated and genuinely memorable project. 806 days of real walking data mapped onto three parallel Tolkien journey timelines, with custom geospatial rendering of Middle-earth, dual temporal modeling, and interactive maps. It demonstrates things the other projects do not: creative problem-solving, complex temporal data structures, the ability to make data engaging and fun.

**The intellectual property question**: Tolkien's works (The Hobbit, The Lord of the Rings, their characters and fictional geography) are under copyright held by the Tolkien Estate and licensed to various parties. Copyright does not expire for decades. While using fictional geography for a personal/educational project has clear fair-use arguments, the same usage on a *commercial consulting website* is more ambiguous. Featuring it as evidence of analytical capability could be construed as commercial use of copyrighted material even if no money changes hands. This is a low-probability risk but not a zero risk.

**Recommendation**: Feature Walk to Mordor on the About page as an example of creative data work and visualization craft, with clear framing that it is a personal creative project using fictional geography — not a formal investigation and not a commercial product. Do not place it among the formal Field Notes on the Investigations page.

This framing is also more authentic: it shows the person behind the work (the curiosity, the wit, the willingness to invest real effort in something intrinsically interesting) rather than attempting to sell it as consulting capability.

**Specific language**: "A creative personal project using fictional geography. This appears here as a demonstration of visualization and storytelling craft, not a formal investigation."

This should be noted explicitly somewhere visible (About page creative sidebar) so there is no ambiguity.

### Waypoints

Waypoints is a custom geospatial project: an interactive atlas of places lived, worked, and traveled. It demonstrates Leaflet, GeoJSON, Google Sheets API integration, marker clustering, and the personal geography behind the work.

**Recommendation**: Include a brief mention on the About page as a demonstration of geospatial capability and personal connection to place. No IP concerns. No formal Investigations page placement.

---

## 4. Professional Identity — What LinkedIn and the Portfolio Actually Say

The LinkedIn profile confirms and deepens what the portfolio suggests.

**Education (in order):**
- B.A., International Development — Evergreen State College (minors: Environmental Studies, Natural Sciences)
- Field Studies in International Development — University of Minnesota, based in Jaipur, India (participatory rural development, traditional knowledge, integrated water resource management)
- M.A., International Affairs, concentration Environmental Policy & Sustainable Development — American University, Washington DC. Thesis: *PES and REDD+: The Case of Costa Rica* (forest conservation finance mechanisms)
- M.A., Natural Resources and Sustainable Development — UN University for Peace, San José, Costa Rica. Fieldwork with rural and indigenous communities on the Osa Peninsula and with the BriBri.
- G.W. Data Analytics Boot Camp (2023, 24-week)
- Plus: HarvardX CS50 (Cybersecurity, AI with Python, Intro), Stanford ISLP statistical learning, Google Data Analytics and Advanced Analytics certifications

**Professional experience:**
- Independent Data Analyst (self-employed, 2023–present)
- Supervisor and Lead Bartender, Tonic Restaurant, Washington DC (2012–present, ongoing — over a decade)

**Key insight**: The hospitality background is not just a brief biography item. A decade of bar supervision in a fast-paced service environment — managing teams, reading customers, making operational decisions under pressure — is real professional experience that shapes how findings get communicated and how clients get listened to. It is also commercially differentiating: very few people with this analytical background also have this kind of frontline human-service experience.

**The professional headline**: "Data Analyst & Storyteller | Making Data Useful for People, Places & Policy"

**The core professional statement** (from About): "I help people understand the world so they can take better care of it."

**The key self-description**: "I read data like a scientist and a room like a bartender."

These formulations are well-established in the existing professional identity. The consulting site should be consistent with them, not contradict them.

---

## 5. Revised Positioning

### What the Previous Positioning Got Wrong

The first RESEARCH-AND-POSITIONING.md positioned the practice primarily around tourism economics and international development because those were the most prominent projects examined. This produced an overly narrow identity.

The revised positioning: **the practice is not defined by its subject-matter domains but by the kind of analytical work it does and how it does it.**

What is consistent across all five Field Notes:
1. Questions about how public resources, risks, and consequences are distributed across places and communities
2. Transparent, reproducible methods with honest limitations
3. Findings communicated as interactive products or well-written research rather than raw outputs
4. Policy and institutional literacy alongside technical capability

### Core Positioning Statement

**For use internally:**
*Bryan Johns is an independent analyst who investigates how data about places, communities, and systems can answer questions that matter. He brings technical analytical rigor, subject-matter knowledge across environmental policy, development, and urban systems, and the ability to build research products that communicate findings clearly — from interactive dashboards to written research.*

**For use in copy (homepage):**
*"Independent data analysis, research, and visualization — grounded in both rigorous method and genuine knowledge of the subject."*

### Revised Tagline Options

Option A: **"Making the complicated legible."**
Precise, owns a specific capability, slightly literary. Best for Curious Cabinet direction.

Option B: **"Better questions. Clearer views."**
More accessible, balanced, clean. Best for First Light direction.

Option C: **"Analysis grounded in something."**
More personal, distinctive, slightly unusual. Fits the authentic biography.

**Recommendation**: "Making the complicated legible." for Curious Cabinet; "Better questions. Clearer views." for First Light. Both are good; neither needs to be "wrong."

### On Using First Person vs. Institutional "We"

The practice is one person. Write in first person on the About page. Use "the practice" or simply refer to the work directly in services and investigation descriptions. Never use "we" in a way that implies a team. Never use "The Principal."

---

## 6. Target Audiences and Clients

Revised based on the actual projects:

**Tier 1 — Strongest fit, most direct evidence**

1. **Environmental nonprofits and conservation organizations** — climate risk, disaster mitigation, land use, watershed analysis, environmental policy. *Floodlines* is direct evidence. The MA thesis and UPEACE fieldwork provide subject-matter credibility.

2. **Community development and housing organizations** — housing policy, neighborhood change, platform governance, public investment equity. *Capital Crashpad* is direct evidence. *Floodlines* also relevant.

3. **Climate and disaster risk programs** — FEMA-adjacent organizations, climate resilience programs, disaster risk reduction. *Floodlines* is very direct evidence.

**Tier 2 — Good fit, demonstrated capabilities**

4. **Tourism and destination organizations** — destination management, Caribbean and island economies, disaster recovery analysis. *Trade Winds* and *Island Time* are direct evidence.

5. **International development organizations** — development finance, multilateral institutions, program analysis, Costa Rica / Latin America context. *Tico-nomics* is evidence; MA thesis adds credibility.

6. **Policy research institutes and think tanks** — any organization that commissions independent research on policy questions.

7. **Urban policy and planning organizations** — housing, STR regulation, urban systems, platform economics. *Capital Crashpad* is evidence.

**Tier 3 — Potential fit, requires further development**

8. **Public agencies dealing with disaster risk** — FEMA-adjacent, state emergency management, disaster preparedness. The methodology is there; direct client relationships are not yet established.

9. **Foundations working in environmental, development, or social policy** — particularly those that commission analytical research for strategic planning or grantmaking.

10. **Academic research support** — the methodology is rigorous; could serve as an analytical partner or co-researcher.

---

## 7. Services and Deliverables

Revised from the previous version to reflect the actual range of work demonstrated:

### I. Data Analysis and Visualization

Turning complex datasets into findings that can be understood and acted on. This includes exploratory analysis, statistical methods, geospatial computation, and the design of interactive tools and static visualizations that communicate evidence to non-technical audiences.

*What a client might receive:* Exploratory data analysis report; reproducible analytical workflow; interactive dashboard (Leaflet, D3, Python); charts and figures for publications and reports; data documentation.

*When this is most valuable:* When an organization has data it has not fully explored, needs to present complex findings to a diverse audience, or needs a reproducible framework it can maintain and update.

### II. Research and Evidence Synthesis

Assembling, evaluating, and communicating what is known about a question — identifying what the evidence shows, what it cannot show, and what it means in context. This draws on social science, environmental research, policy studies, and applied fields.

*What a client might receive:* Research brief or evidence summary; literature review with source annotations; framing document or background memo; structured comparison of approaches; policy analysis.

*When this is most valuable:* When a decision depends on understanding the existing evidence base; when the question spans multiple disciplines; when the gap between what is technically knowable and what is institutionally acted on needs to be explained.

### III. Geospatial and Place-Based Analysis

Connecting data to geography through GIS, spatial analysis, and cartographic work. For questions where place, distribution, and geographic context are part of the answer, not just the backdrop.

*What a client might receive:* Interactive map or spatial dashboard; spatial analysis report; composite need or risk index; demographic or geographic profile; place-based visualization for a report or presentation.

*When this is most valuable:* When the question involves distribution, equity, or geography — who is affected, where resources are going, what patterns look different when mapped.

### Additional capabilities not yet fully demonstrated at scale:
- Statistical modeling and causal inference (developing)
- Machine learning for classification or prediction (demonstrated at bootcamp level in the Workshop; not yet demonstrated in Field Notes)
- Longitudinal panel data analysis across countries (Island Time is an early demonstration)

---

## 8. Brand Concept and Personality

### What Glorious Morning Should Communicate

The name "Glorious Morning" has specific character: optimism, the beginning of inquiry, a morning light that clarifies rather than blinds. It suggests both a moment of discovery and a commitment to doing serious work.

Combined with the engraving illustrations (globe, books, songbirds), the brand communicates:
- Intellectual curiosity and learning
- Geographic and place-based perspective
- Scholarly seriousness without self-importance
- Independence and a slightly eccentric character
- The world as something worth studying and caring about

### The Right Balance

The practice should feel like it comes from a specific person with specific interests — not an agency template. The personality is:
- Intellectually curious and rigorous
- Personal and direct (first person on the About page)
- Witty in a dry, understated way (the "bartender" line; "afternoons by appointment")
- Confident without boasting (the work speaks; don't oversell it)
- Honest about limitations and scope

The two risks to avoid:
1. **Too corporate**: Institutional language, inflated numbers, implied team size, generic "solutions." The practice is small and new. That is not a weakness to hide; it is a characteristic to own authentically.
2. **Too precious**: Over-designed, eccentricity as performance, natural-history aesthetic pushed to cosplay. The design serves the work, not the other way around.

### The E.B. White Principle

The E.B. White quote used at the bottom of the portfolio about page — "I arise in the morning torn between a desire to improve the world and a desire to enjoy it. This makes it hard to plan the day." — captures something essential about this practice's character. It is the right amount of wit, the right amount of self-awareness, the right acknowledgment that the tension between intellectual ambition and human delight is real and productive.

This quote is best suited to the portfolio's personal about page, not the consulting site. The consulting site should *embody* that sensibility without quoting it.

---

## 9. Website Messaging

### Core Positioning Statement (for use in homepage hero)

"Making the complicated legible."
*or*
"Analysis grounded in both rigorous method and genuine knowledge of the subject."

### Homepage Messaging Hierarchy

1. **What**: Independent data analysis, research, and geospatial visualization
2. **For whom**: Organizations navigating complex, evidence-rich questions
3. **Why different**: The combination of technical analytical capability and genuine subject-matter understanding — in environmental policy, development, urban systems, and place-based research
4. **Evidence**: The investigations (lead with Floodlines and Capital Crashpad)
5. **How to begin**: "Have a question worth investigating? Get in touch."

### Services Language

Avoid: "solutions," "deliverables-focused," generic skill lists, agency language.
Use: "investigations," "analytical work," "findings," "questions worth asking," specific capability descriptions.

### About Page Narrative Arc

1. The direct statement: what this practice does and why
2. The authentic biography: the route here (not apologetically, but with specificity — Jaipur, Osa Peninsula, behind a bar, two graduate degrees)
3. What that background enables: approaching data with context, not just method
4. The approach: reproducible, honest, limited in scope by design

### Calls to Action

Primary: "Have a question worth investigating? Get in touch."
Secondary: "Explore the investigations."
Evenings/afternoons line: "Afternoons, by appointment. All inquiries receive due consideration."

Avoid: "Let's connect!", "solutions-oriented," "leverage," "impactful," any startup vocabulary.

---

## 10. What Not to Claim

The following claims should not appear on the consulting site, the portfolio, or any professional materials:

**Do not claim:**
- Client engagements (the Field Notes are independent research; they are not commissioned work)
- An established consulting practice (it is new and emerging)
- Machine learning expertise beyond what the portfolio demonstrates (bootcamp-level, one project)
- Causal inference methods (described as a development priority, not demonstrated)
- A team or staff (this is a solo practice)
- Extensive client track record
- That Walk to Mordor is a formal investigation (it is a creative personal project)

**Do not imply:**
- That the practice is larger or more established than it is
- That independent research projects were commissioned by the organizations they study
- That a portfolio of independent work is equivalent to a portfolio of client engagements

**Be careful about:**
- Any claims about specific dollar figures for "impact" (the LinkedIn uses the word; the consulting site should not quantify impact from independent research)
- Describing statistical results without appropriate uncertainty language
- Applying the word "analysis" to what are estimates or approximations

---

## 11. Items Requiring Review Before Publication

The following specific items on the consulting site require your review and approval before publication:

1. **Email address**: `bryan.johns@informedwanderer.com` appears throughout. Confirm this is the correct contact for the consulting practice, or specify an alternative.

2. **Phone number**: The LinkedIn lists `(802) 922-5358`. This does not appear on the consulting sites. Confirm whether to include it or leave it off.

3. **Walk to Mordor framing**: The About page includes Walk to Mordor with the language "a creative personal project using fictional geography." Confirm this framing is accurate and acceptable to you.

4. **Bar management experience**: The About page references the bar supervision and hospitality background as part of the professional story. Confirm the accuracy of the framing and the comfort level with this appearing on a consulting site.

5. **Graduate thesis description**: The Tico-nomics case study and About page reference the American University MA thesis on PES and REDD+ in Costa Rica. Confirm the thesis title and characterization are accurate.

6. **UPEACE fieldwork**: The About page describes fieldwork with rural and indigenous communities on the Osa Peninsula and with the BriBri. Confirm accuracy.

7. **Certifications**: The LinkedIn lists Stanford ISLP (issued Jan 2026), CS50 AI (Sep 2025), and Google Advanced Analytics (May 2025). These are referenced in the services context ("since completing…"). Confirm which should appear explicitly and which should remain background context.

8. **Floodlines article title**: Referenced throughout as *The Geography of Institutional Memory*. Confirm this is the final title.

9. **Any Floodlines statistics** that appear on the consulting site (52% of Vermont municipalities, Spearman 0.10–0.30, AUC ~0.70, etc.) — confirm these are from the final published analysis.

10. **Capital Crashpad statistics** (1,777 listings, Q2 2024, etc.) — confirm accuracy from the final published analysis.

---

*This document is the revised strategic foundation for the Curious Cabinet website build and all future Glorious Morning Consulting brand development.*

*December 2026 — following complete inspection of all projects, LinkedIn profile, and academic background.*
