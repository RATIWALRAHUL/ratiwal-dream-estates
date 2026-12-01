# Content needed (facts I could not add without inventing them)

## 1. `/locations/kishangarh`: genuinely thin

The database record for Kishangarh holds about **34 words** of content: a short description and nothing else. `faq`, `microMarkets`, `infrastructureHighlights`, `connectivityHighlights` and the buyer sections are all empty. By comparison Jaipur has about 780 words, 3 FAQs, 3 micro-markets and 4 infrastructure items. (My earlier audit counted ~800 words for this page because it included site header/footer text; the real body is much smaller.)

**Status:** the page is live but is now served with `noindex` and is **excluded from the sitemap**, automatically (rule in `src/lib/location-indexability.ts`: no FAQs, micro-markets or infrastructure items). Adding that content in the dashboard re-enables indexing with no code change. I did **not** pad it. To bring it to sibling depth (about 1,200 words) I need verified facts for:

- 2-3 micro-markets (names, what is there, plot-size range, access)
- Infrastructure: which projects exist or are proposed, their authority and **stage** (proposed / sanctioned / under construction / operational) with a source
- Connectivity: distances and travel times to Ajmer, Jaipur and the nearest highway/rail/airport
- Buyer considerations specific to Kishangarh (approval authority, any local land-use rules)
- At least 3 FAQs a buyer actually asks
- Market observations you can stand behind (no invented prices or growth figures)

Until that exists the page stays noindex.

## 2. Insight articles: all under 1,000 words

Body word counts after this round of edits (each article gained a 40-60-word direct answer under its question headings; before the edit they were about 270-660):

| Article | Words | Sections | Suggested missing sections (use only facts you can verify) |
|---|---|---|---|
| `section-90a-land-conversion-rajasthan` | 737 | 4 | Typical timeline; fees; what a 90-A order looks like (annotated example); common objections |
| `types-of-jda-patta-jaipur-verification` | 821 | 4 | Worked example of a verification; FAQ on loans against each patta type |
| `essential-guide-plot-buying` | 642 | 4 | Step-by-step buying timeline; red-flag list; documents to hand over at registry |
| `understanding-property-documentation` | 523 | 3 | Sample revenue record walk-through; Jamabandi vs Khasra explained; checklist |
| `rera-fundamentals-for-plot-buyers` | 480 | 3 | How to file a complaint; what RERA does not cover; project-status glossary |
| `demystifying-land-pricing-additional-charges` | 475 | 3 | Worked example of a total cost with placeholder figures clearly labelled as illustrative; payment-plan basics |
| `site-visit-inspection-framework` | 425 | 3 | A printable checklist summary; what to photograph; questions to ask the developer |
| `evaluating-corridor-infrastructure-claims` | 374 | 2 | Worked example of tracing one claim to a gazette; the four stages explained individually |

## 3. Location pages: direct-answer paragraphs

I converted two location H2s into questions (`Why buy plots in {location}?`, `What should you review before buying in {location}?`) but did **not** add new answer paragraphs, because the body text comes from database records and I could not add claims. If you want 40-60-word direct answers there, send or approve the facts per location.
