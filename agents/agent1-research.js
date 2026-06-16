/**
 * Agent 1 — Deep Customer Psychology Research
 * Runs in parallel with Agents 2 and 3.
 * Produces deep research on customer pain points, desires, objections, and language patterns.
 */

function buildPrompt({ niche, avatar }) {
  return `You are an elite customer psychology researcher specializing in direct response marketing.

Your task: Conduct deep customer psychology research for the following:

**Niche:** ${niche}
**Target Customer Avatar:** ${avatar}

Deliver a comprehensive research report covering ALL of the following:

## 1. PAIN POINTS & FRUSTRATIONS
- List the top 10 most emotionally charged pain points this avatar experiences related to "${niche}"
- For each pain point, provide the EXACT language/phrases this avatar would use to describe it (as if overheard in conversation or read on a forum)
- Rate each pain from 1-10 on emotional intensity

## 2. DEEPEST DESIRES & ASPIRATIONS
- What does this avatar REALLY want? (surface-level AND deeper emotional desires)
- What does their ideal outcome look like in vivid detail?
- What would achieving this mean for their identity, status, relationships, and daily life?

## 3. FEARS & OBJECTIONS
- What are their top 10 objections to buying a solution in the "${niche}" space?
- What have they tried before that failed? Why did it fail?
- What makes them skeptical about new solutions?
- What's the #1 reason they would NOT buy?

## 4. CURRENT BELIEFS & WORLDVIEW
- What do they currently believe about "${niche}"?
- What misconceptions do they hold?
- What "aha moment" would shift their thinking?
- What authority figures or information sources do they trust?

## 5. EMOTIONAL TRIGGERS
- What emotions drive their purchasing decisions?
- What stories or scenarios would resonate most powerfully?
- What social proof elements would be most convincing?

## 6. LANGUAGE PATTERNS & VOICE
- Provide 20 exact phrases, complaints, or questions this avatar uses when discussing "${niche}"
- Include forum-style comments, search queries they would type, and conversation snippets
- Note the vocabulary level, tone, and communication style

## 7. BUYING BEHAVIOR
- Where do they currently look for solutions?
- What price sensitivity do they have?
- What would make them buy immediately vs. procrastinate?
- What's their decision-making process?

Be extremely specific and detailed. Use real-world examples. Write as if you've spent months embedded in this community, reading their forums, hearing their conversations, and understanding their world deeply.

Format your response with clear headers and bullet points for easy scanning.`;
}

module.exports = { buildPrompt };
