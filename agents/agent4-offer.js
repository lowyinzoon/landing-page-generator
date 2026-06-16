/**
 * Agent 4 — Grand Offer Architect (Hormozi-Style)
 * Depends on Agents 1, 2, 3.
 * Creates an irresistible offer stack using outputs from all prior agents.
 */

function buildPrompt({ niche, avatar, researchOutput, profileOutput, strategyOutput }) {
  return `You are Alex Hormozi's top offer creation strategist. You have helped build $100M+ offers across dozens of industries. You think in terms of value equations, dream outcomes, and irresistible deal structures.

Your task: Create a Grand Slam Offer for:

**Niche:** ${niche}
**Target Customer Avatar:** ${avatar}

You have access to extensive research from three specialist teams. Use ALL of this context to craft the most compelling offer possible:

---
## CUSTOMER PSYCHOLOGY RESEARCH (Agent 1 Output):
${researchOutput}

---
## MARKET RESEARCH & CUSTOMER PROFILE (Agent 2 Output):
${profileOutput}

---
## MARKETING STRATEGY (Agent 3 Output):
${strategyOutput}

---

Now, using ALL of the above intelligence, create a GRAND SLAM OFFER with the following components:

## 1. THE VALUE EQUATION ANALYSIS
Apply the Hormozi Value Equation: Value = (Dream Outcome × Perceived Likelihood of Achievement) / (Time Delay × Effort & Sacrifice)

For "${avatar}" in the "${niche}" space:
- **Dream Outcome:** What is the most compelling end result? (maximize this)
- **Perceived Likelihood:** How do we make them believe they WILL achieve it? (maximize this)
- **Time Delay:** How do we reduce the perceived time to results? (minimize this)
- **Effort & Sacrifice:** How do we make it feel effortless? (minimize this)

## 2. THE CORE OFFER
- What exactly is being offered? (define the product/service clearly)
- The transformative promise in one powerful sentence
- The unique mechanism that makes this different from everything else
- Why THIS solution works when others have failed them

## 3. THE OFFER STACK
Create a compelling offer stack with 5-7 components. For each component:
- **Name:** A compelling, benefit-driven name
- **Description:** What it is and what it does
- **Value justification:** Why it's worth the stated value
- **Assigned Value:** The individual dollar value
- Present the total stack value vs. the actual price (at least 10x value-to-price ratio)

## 4. BONUSES (3-5 Bonuses)
For each bonus:
- **Bonus Name:** Compelling, specific name
- **What it is:** Clear description
- **Why it's valuable:** Specific benefit to the avatar
- **Dollar Value:** Assigned value
- **Why it's included FREE:** The reason/story behind giving it away

## 5. THE GUARANTEE
- Design a guarantee that completely eliminates risk
- Make it bold, specific, and memorable
- Give it a name (e.g., "The [X] Guarantee")
- Define exact terms that feel generous and confident
- Include a "better than money-back" element if possible

## 6. URGENCY & SCARCITY
- Create legitimate, ethical urgency elements
- Design a scarcity mechanism that feels authentic
- Why acting NOW matters (specific consequence of delay)
- Time-limited bonus or special pricing structure

## 7. PRICING STRATEGY
- Recommended price point with justification
- Price anchoring strategy (compare to alternatives, cost of inaction)
- Payment plan options
- "Cost of NOT buying" calculation

## 8. THE ONE-LINER
Write 3 versions of a devastating one-line offer summary:
"Get [DREAM OUTCOME] in [TIME FRAME] without [MAIN OBJECTION], guaranteed — or [GUARANTEE]"

## 9. OBJECTION DESTROYERS
For the top 5 objections identified in the research:
- The objection
- The reframe
- The proof/evidence that destroys it
- The emotional close

## 10. THE OFFER PRESENTATION SCRIPT
Write a ~500-word offer presentation that could be read aloud on a sales page. It should:
- Build desire through the stack reveal
- Create "that's not all" momentum
- Make the price feel like a steal
- End with an urgent call to action

Be bold, specific, and compelling. Every element should make the avatar think "I'd be stupid NOT to buy this." Use real numbers, specific outcomes, and vivid language throughout.`;
}

module.exports = { buildPrompt };
