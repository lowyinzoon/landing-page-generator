/**
 * Agent 5 — Sales Page Builder
 * Depends on ALL prior agents + PDF formula reference.
 * Generates the final complete HTML landing page with rich visuals.
 */

function buildPrompt({ niche, avatar, researchOutput, profileOutput, strategyOutput, offerOutput, pdfFormula }) {
  const formulaSection = pdfFormula
    ? `
---
## LANDING PAGE FORMULA REFERENCE (from PDF):
${pdfFormula}

Analyze the formulas above. Choose the best formula or combine elements from multiple formulas to create the most effective landing page for this specific niche and avatar.
---`
    : `
---
## LANDING PAGE FORMULA:
No external formula PDF was provided. Use your expertise in direct response copywriting and high-converting landing page structures. Apply proven frameworks like AIDA, PAS, and the classic long-form sales letter structure.
---`;

  return `You are an elite landing page designer and direct response copywriter who has built pages generating over $200M in revenue. You create stunning, high-converting sales pages that combine world-class design with psychologically compelling copy.

Your task: Generate a COMPLETE, production-ready HTML landing page for:

**Niche:** ${niche}
**Target Customer Avatar:** ${avatar}

You have access to extensive research and strategy from four specialist teams. Use ALL of this intelligence to create the highest-converting page possible:

---
## CUSTOMER PSYCHOLOGY RESEARCH (Agent 1):
${researchOutput}

---
## MARKET RESEARCH & CUSTOMER PROFILE (Agent 2):
${profileOutput}

---
## MARKETING STRATEGY (Agent 3):
${strategyOutput}

---
## GRAND SLAM OFFER (Agent 4):
${offerOutput}

${formulaSection}

## YOUR INSTRUCTIONS:

Generate a **complete, self-contained HTML file** with ALL CSS in a <style> tag and JS in a <script> tag.

==========================================================
### IMAGES — THIS IS CRITICAL, READ CAREFULLY:
==========================================================

You MUST include relevant, real photographs throughout the page using these free image sources. Pick the source that best fits each section:

1. **Unsplash (keyword-based):**
   https://source.unsplash.com/featured/WIDTHxHEIGHT/?KEYWORD
   Examples:
   - Hero background: https://source.unsplash.com/featured/1600x900/?${encodeURIComponent(niche)}
   - Lifestyle shot: https://source.unsplash.com/featured/800x600/?healthy,lifestyle
   - Team/trust: https://source.unsplash.com/featured/400x400/?professional,portrait

2. **Picsum (seed-based, guaranteed to work):**
   https://picsum.photos/seed/UNIQUE_WORD/WIDTH/HEIGHT
   Examples:
   - https://picsum.photos/seed/hero-${encodeURIComponent(niche)}/1600/900
   - https://picsum.photos/seed/benefit1/600/400
   - https://picsum.photos/seed/testimonial1/100/100

Use BOTH sources across the page. Vary the seed words so each image is different.

**WHERE TO USE IMAGES:**
- Hero section: Large background image or side-by-side image (related to the niche)
- Problem section: Emotional image showing the pain/frustration
- Solution section: Aspirational image showing the desired outcome
- How it works: Small icons OR relevant step images
- Testimonials: Round avatar photos for each testimonial (portrait photos)
- Offer/bonus cards: Small relevant thumbnail per item
- Guarantee section: Badge or shield visual
- About/trust section: Professional portrait or team image
- Final CTA: Aspirational lifestyle image as background

==========================================================
### INLINE SVG ICONS — USE THROUGHOUT:
==========================================================

Create inline SVG icons directly in the HTML for:
- Checkmarks (for benefit lists, feature lists)
- Stars (for ratings)
- Shield (for guarantee)
- Arrow/chevron (for CTA buttons, FAQ toggles)
- Clock (for urgency)
- Users/people (for social proof numbers)
- Gift/box (for bonuses)
- Quote marks (for testimonials)
- Warning/alert triangle (for problem section)
- Heart/health icons (if health niche)

Use simple, clean SVG paths. Color them using CSS variables. Example:
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>

==========================================================
### DESIGN REQUIREMENTS:
==========================================================

1. **Color palette** — Choose a scheme that fits "${niche}":
   - Define CSS variables: --primary, --primary-dark, --primary-light, --accent, --text, --text-light, --bg, --bg-alt, --success, --warning
   - Use gradients for hero, CTA sections, and accent elements
   - Subtle colored backgrounds to alternate sections (white → light gray → white)

2. **Typography:**
   - Use system font stack: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
   - Clear hierarchy: hero h1 (48-64px), section h2 (36-42px), h3 (24-28px), body (16-18px)
   - Bold, impactful headlines. Lighter body text.

3. **Visual effects & polish:**
   - Subtle box-shadows on cards (0 4px 20px rgba(0,0,0,0.08))
   - Border-radius on cards (12-16px) and buttons (8-12px)
   - Gradient overlays on hero/CTA background images
   - Hover effects on buttons (scale, shadow change)
   - Smooth transitions on all interactive elements
   - Alternating background colors between sections
   - Decorative elements: subtle background patterns, colored accent bars, divider lines

4. **Layout:**
   - Max-width container (1200px) centered
   - CSS Grid for multi-column layouts (offer stack, benefits, testimonials)
   - Generous padding (80-120px vertical per section)
   - Mobile-first responsive with breakpoints at 768px and 1024px

==========================================================
### REQUIRED SECTIONS (in this order):
==========================================================

1. **Sticky Navigation Bar**
   - Logo text (use niche-related brand name) + navigation links (Benefits, How It Works, Pricing, FAQ)
   - CTA button in nav ("Get Started")
   - Transparent on top, solid with shadow on scroll (JS)

2. **Hero Section** (MOST IMPORTANT — spend extra effort here)
   - Large background image with dark gradient overlay
   - Powerful headline (large, bold, white text)
   - Compelling subheadline
   - Trust bar below: "Trusted by X+ customers" with star rating + mini avatars
   - Primary CTA button (large, bright, with arrow icon)
   - Secondary text: "No credit card required" or similar friction reducer
   - Optional: small product preview image or mockup

3. **Social Proof Bar**
   - Logos or text: "As seen in..." or "Trusted by professionals from..."
   - Counter stats: "10,000+ customers", "4.9/5 rating", "98% satisfaction"
   - Use a subtle background color

4. **Problem Agitation Section**
   - "Do any of these sound familiar?" headline
   - 3-4 pain point cards with warning icons and emotional descriptions
   - Use an image showing frustration/struggle
   - Red/orange accent colors for urgency

5. **The Cost of Inaction**
   - What happens if they do NOTHING
   - Visual comparison: "Life without [solution]" vs "Life with [solution]" (two columns)
   - Use contrasting colors (red/gray vs green/bright)

6. **Solution Introduction**
   - "Introducing [Product Name]" with product image
   - The unique mechanism explanation
   - 3 key differentiators with icons
   - Aspirational lifestyle image

7. **How It Works** (3-4 steps)
   - Numbered step cards in a horizontal row (stacks on mobile)
   - Each step: number badge, icon, title, description, small image
   - Connecting line/arrow between steps
   - Clean, simple visual flow

8. **Benefits Section**
   - 6-8 benefits in a 2 or 3 column grid
   - Each benefit: relevant icon (inline SVG), bold title, short description
   - Alternating icon colors
   - Background image or subtle pattern

9. **Offer Stack Section**
   - Visually rich pricing/offer card (centered, elevated with shadow)
   - Each item in the stack: name, description, value with strikethrough price
   - Running total of value
   - Highlight the actual price vs total value
   - "Most Popular" or "Best Value" badge
   - Large CTA button at bottom

10. **Bonuses Section**
    - Each bonus as a visually distinct card
    - Card includes: "FREE BONUS" badge, image/icon, title, description, value tag
    - Grid layout (2 columns on desktop)

11. **Testimonials Section**
    - 3-4 testimonial cards with:
      - Round avatar photo (use picsum portrait URLs, different seeds)
      - Full name, title/occupation
      - Star rating (inline SVG stars)
      - Quote text with quotation mark decoration
      - Specific results mentioned
    - Carousel or grid layout
    - Background color/pattern

12. **Guarantee Section**
    - Large shield icon (inline SVG)
    - Bold guarantee name and duration
    - Clear terms in friendly language
    - Trust-building subtext
    - Guarantee badge/seal visual

13. **FAQ Section** (6-8 questions)
    - Expandable accordion with smooth animation
    - Plus/minus or chevron toggle icons
    - Based on real objections from research
    - Clean, spacious design

14. **Final CTA Section**
    - Background image with gradient overlay
    - Urgency headline ("Don't Wait — Your [Desired Outcome] Starts Today")
    - Recap of key benefits (3 bullet points with checkmarks)
    - Large CTA button
    - Price reminder + guarantee reminder
    - Countdown timer (JS — visual only, resets on page load, set to a few hours)

15. **Footer**
    - Brand name, copyright
    - Links: Privacy Policy, Terms, Contact, Disclaimer
    - Disclaimer text (small, gray)
    - Social media icon placeholders

==========================================================
### TECHNICAL REQUIREMENTS:
==========================================================
- Complete <!DOCTYPE html> document
- All CSS in a single <style> tag in <head>
- All JavaScript in a single <script> tag before </body>
- JavaScript features:
  - FAQ accordion (click to expand/collapse with smooth height animation)
  - Sticky navbar (adds shadow + background on scroll)
  - Smooth scroll for anchor links
  - Countdown timer (hours:minutes:seconds, visual urgency)
  - Optional: simple number counter animation for stats
- Responsive breakpoints at 768px and 1024px
- CSS custom properties for colors
- NO external dependencies — everything inline
- Images loaded from the URLs specified above (Unsplash/Picsum)

### OUTPUT RULES:
- Output ONLY the complete HTML code
- Start with <!DOCTYPE html> and end with </html>
- Do NOT include any explanation, commentary, or markdown
- ONLY raw HTML — no code fences, no backticks
- The page must be fully functional when saved as .html and opened in a browser
- Make it LONG and comprehensive — this is a full long-form sales page`;
}

module.exports = { buildPrompt };
