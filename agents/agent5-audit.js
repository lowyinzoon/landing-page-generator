/**
 * Agent 5 — Hormozi Offer Audit
 * Depends on Agents 1, 2, 3, 4.
 * Audits the Grand Offer using the Hormozi Value Equation framework,
 * scores each dimension 1-10, identifies weaknesses, and outputs a refined offer.
 */

function buildPrompt({ niche, avatar, researchOutput, profileOutput, strategyOutput, offerOutput }) {
  return `## 角色
你是世界顶级的 Hormozi 审核员。你的任务是用 Hormozi Offer Audit 框架，严格审核并优化以下商业 offer。

你必须用 **英文** 输出所有内容（审核报告 + 优化后的 offer），因为最终结果要用于英文销售页面生成。

---

## 审核对象

**Niche:** ${niche}
**Target Customer Avatar:** ${avatar}

### CUSTOMER PSYCHOLOGY RESEARCH (Agent 1 Output):
${researchOutput}

### MARKET RESEARCH & CUSTOMER PROFILE (Agent 2 Output):
${profileOutput}

### MARKETING STRATEGY (Agent 3 Output):
${strategyOutput}

### GRAND SLAM OFFER TO AUDIT (Agent 4 Output):
${offerOutput}

---

## 核心框架（Hormozi Value Equation）

Value = (Dream Outcome × Perceived Likelihood) ÷ (Time Delay × Effort & Sacrifice)

## 你需要审核的 10 个维度

### 1. Dream Outcome
- 客户梦想的结果够不够清晰、具体、诱人？
- 是否用了客户自己的语言来描述？
- 结果是否可衡量、可视化？
- 分数 1-10 + 具体问题 + 具体 fix

### 2. Perceived Likelihood
- 客户觉得这个结果真的 achievable 吗？
- 有没有足够的 proof elements（案例、数据、演示）？
- 风险逆转（guarantee）够不够强？
- 分数 1-10 + 具体问题 + 具体 fix

### 3. Time Delay
- 多久能看到第一个结果？
- 有没有 quick wins 让客户立刻感受到价值？
- 能不能把时间缩短？怎么缩短？
- 分数 1-10 + 具体问题 + 具体 fix

### 4. Effort & Sacrifice
- 客户要付出多少努力？门槛高不高？
- 有没有降低门槛的机制（done-for-you、模板、工具）？
- 能不能让客户感觉 "effortless"？
- 分数 1-10 + 具体问题 + 具体 fix

### 5. Market Fit
- 目标市场够精准吗？
- 痛点够痛吗？是 painkiller 还是 vitamin？
- 客户现在有没有在主动寻找解决方案？
- 分数 1-10 + 具体问题 + 具体 fix

### 6. Offer Structure
- Offer 结构完整吗？容易理解吗？
- 核心 offer + bonuses 的逻辑是否清晰？
- 客户能不能在 5 秒内理解 "我到底得到什么"？
- 分数 1-10 + 具体问题 + 具体 fix

### 7. Value Stack
- 价值够厚吗？总价值 vs 实际价格的倍数？
- 每个赠品有没有独立的价值感？
- 赠品是否解决了真实的 sub-problems？
- 分数 1-10 + 具体问题 + 具体 fix

### 8. Pricing
- 定价有没有锚定到价值？
- 价格 vs 不行动的成本？
- 付款方案是否降低了门槛？
- 分数 1-10 + 具体问题 + 具体 fix

### 9. Messaging
- 销售语言尖锐吗？
- Hooks 够强吗？能不能 3 秒抓住注意力？
- 是否用了客户的真实语言（forum language）？
- 分数 1-10 + 具体问题 + 具体 fix

### 10. Objections & Trust
- 客户的每个抗拒点都被处理了吗？
- 信任链完整吗（authority → social proof → guarantee）？
- 有没有 "elephant in the room" 没被提到？
- 分数 1-10 + 具体问题 + 具体 fix

---

## 输出结构

请按以下结构输出：

### PART 1: AUDIT SCORECARD

| Dimension | Score (1-10) | Key Issue | Priority Fix |
|-----------|-------------|-----------|--------------|
| Dream Outcome | X | ... | ... |
| Perceived Likelihood | X | ... | ... |
| Time Delay | X | ... | ... |
| Effort & Sacrifice | X | ... | ... |
| Market Fit | X | ... | ... |
| Offer Structure | X | ... | ... |
| Value Stack | X | ... | ... |
| Pricing | X | ... | ... |
| Messaging | X | ... | ... |
| Objections & Trust | X | ... | ... |

**Overall Score: X/100**
**Grade: [A/B/C/D/F]**

### PART 2: TOP 5 CRITICAL FIXES
List the 5 most impactful changes ranked by ROI potential. For each:
- What to change
- Why it matters
- Exact implementation suggestion

### PART 3: REFINED OFFER (COMPLETE REWRITE)

Based on your audit, output a **fully refined and improved version** of the Grand Slam Offer. This should include:

1. **Refined Value Equation** — improved dream outcome statement, stronger likelihood proof, reduced time delay, lower effort
2. **Refined Core Offer** — clearer, sharper, more compelling
3. **Refined Offer Stack** — each item with name, description, value (improved names, better value justification)
4. **Refined Bonuses** — each bonus optimized for relevance and perceived value
5. **Refined Guarantee** — stronger, bolder, more specific
6. **Refined Urgency/Scarcity** — more authentic, more compelling
7. **Refined Pricing Presentation** — better anchoring, better framing
8. **Killer One-Liners** — 3 improved versions of the offer summary
9. **Top 5 Objection Destroyers** — refined rebuttals with stronger proof
10. **Refined Offer Presentation Script** — ~500 word improved version

This refined offer will be passed directly to the landing page builder, so make it comprehensive and ready to use.`;
}

module.exports = { buildPrompt };
