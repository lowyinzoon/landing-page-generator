require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const OpenAI = require('openai');

const agent1 = require('./agents/agent1-research');
const agent2 = require('./agents/agent2-profile');
const agent3 = require('./agents/agent3-strategy');
const agent4 = require('./agents/agent4-offer');
const agent5 = require('./agents/agent5-audit');
const agent6 = require('./agents/agent6-builder');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- PDF Formula Parsing ---
let pdfFormulaText = null;

async function loadPdfFormula() {
  const pdfPath = path.join(__dirname, 'pdf', 'landing-page-formula.pdf');
  if (!fs.existsSync(pdfPath)) {
    console.log('[PDF] No landing-page-formula.pdf found in /pdf folder. Agent 6 will use built-in formulas.');
    return;
  }
  try {
    const pdfParse = require('pdf-parse');
    const dataBuffer = fs.readFileSync(pdfPath);
    const data = await pdfParse(dataBuffer);
    pdfFormulaText = data.text;
    console.log(`[PDF] Loaded landing page formula (${pdfFormulaText.length} chars)`);
  } catch (err) {
    console.error('[PDF] Error parsing PDF:', err.message);
  }
}

// --- OpenAI API Helper ---
const AGENT_TIMEOUT = 180_000; // 3 minutes per agent call
const MAX_RETRIES = 1;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function truncate(text, maxChars) {
  if (!text || text.length <= maxChars) return text;
  const cut = text.slice(0, maxChars);
  const lastBreak = cut.lastIndexOf('\n\n');
  return (lastBreak > maxChars * 0.5 ? cut.slice(0, lastBreak) : cut) + '\n\n[... truncated for brevity]';
}

async function callLLM(prompt, agentName) {
  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      if (attempt > 0) {
        console.log(`[${agentName}] Retry attempt ${attempt}...`);
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), AGENT_TIMEOUT);

      // Agent 6 (page builder) uses gpt-4o-mini (higher rate limits for large prompts)
      // All other agents use gpt-4o
      const model = agentName === 'agent6' ? 'gpt-4o-mini' : 'gpt-4o';
      const maxTokens = agentName === 'agent6' ? 16000 : 8000;

      console.log(`[${agentName}] Calling ${model} (prompt ~${Math.round(prompt.length / 4)} tokens)...`);

      const response = await openai.chat.completions.create({
        model,
        max_tokens: maxTokens,
        messages: [{ role: 'user', content: prompt }],
      }, { signal: controller.signal });

      clearTimeout(timeout);

      return response.choices[0].message.content;
    } catch (err) {
      lastError = err;
      console.error(`[${agentName}] Attempt ${attempt} failed:`, err.message);
    }
  }

  throw new Error(`${agentName} failed after ${MAX_RETRIES + 1} attempts: ${lastError.message}`);
}

// --- SSE Helper ---
function sendSSE(res, event, data) {
  if (res.writableEnded) return;
  res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

// --- Cache ---
const resultCache = new Map();

function getCacheKey(niche, avatar) {
  return `${niche.trim().toLowerCase()}|${avatar.trim().toLowerCase()}`;
}

function extractHTML(raw) {
  let html = raw;
  const htmlMatch = html.match(/```html\s*([\s\S]*?)```/);
  if (htmlMatch) {
    html = htmlMatch[1].trim();
  } else {
    const docMatch = html.match(/(<!DOCTYPE[\s\S]*<\/html>)/i);
    if (docMatch) {
      html = docMatch[1];
    }
  }
  return html;
}

function setupSSE(res) {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  const keepAlive = setInterval(() => {
    if (!res.writableEnded) res.write(': keepalive\n\n');
  }, 15000);
  return keepAlive;
}

// --- Full Generation Endpoint (all 6 agents) ---
app.post('/api/generate', async (req, res) => {
  const { niche, avatar } = req.body;

  if (!niche || !avatar) {
    return res.status(400).json({ error: 'Both niche and avatar are required.' });
  }

  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your-api-key-here') {
    return res.status(500).json({ error: 'OPENAI_API_KEY is not configured. Add it to the .env file.' });
  }

  const keepAlive = setupSSE(res);

  try {
    const input = { niche, avatar };

    // --- Phase 1: Agents 1, 2, 3 in parallel ---
    sendSSE(res, 'status', { agent: 'agent1', status: 'running', label: 'Customer Psychology Research' });
    sendSSE(res, 'status', { agent: 'agent2', status: 'running', label: 'Market Research & Profiling' });
    sendSSE(res, 'status', { agent: 'agent3', status: 'running', label: 'Marketing Strategy' });

    const [result1, result2, result3] = await Promise.all([
      callLLM(agent1.buildPrompt(input), 'agent1').then(r => { sendSSE(res, 'status', { agent: 'agent1', status: 'done' }); return r; })
        .catch(err => { sendSSE(res, 'status', { agent: 'agent1', status: 'error', message: err.message }); throw err; }),
      callLLM(agent2.buildPrompt(input), 'agent2').then(r => { sendSSE(res, 'status', { agent: 'agent2', status: 'done' }); return r; })
        .catch(err => { sendSSE(res, 'status', { agent: 'agent2', status: 'error', message: err.message }); throw err; }),
      callLLM(agent3.buildPrompt(input), 'agent3').then(r => { sendSSE(res, 'status', { agent: 'agent3', status: 'done' }); return r; })
        .catch(err => { sendSSE(res, 'status', { agent: 'agent3', status: 'error', message: err.message }); throw err; }),
    ]);

    // --- Phase 2: Agent 4 — Grand Offer (depends on 1+2+3) ---
    sendSSE(res, 'status', { agent: 'agent4', status: 'running', label: 'Grand Offer Creation' });

    const result4 = await callLLM(agent4.buildPrompt({
      ...input,
      researchOutput: result1,
      profileOutput: result2,
      strategyOutput: result3,
    }), 'agent4');
    sendSSE(res, 'status', { agent: 'agent4', status: 'done' });

    // --- Phase 3: Agent 5 — Offer Audit (depends on 1+2+3+4) ---
    sendSSE(res, 'status', { agent: 'agent5', status: 'running', label: 'Hormozi Offer Audit' });

    const result5 = await callLLM(agent5.buildPrompt({
      ...input,
      researchOutput: truncate(result1, 3000),
      profileOutput: truncate(result2, 3000),
      strategyOutput: truncate(result3, 3000),
      offerOutput: result4,
    }), 'agent5');
    sendSSE(res, 'status', { agent: 'agent5', status: 'done' });

    // Cache results from agents 1-5
    const cacheKey = getCacheKey(niche, avatar);
    resultCache.set(cacheKey, { niche, avatar, result1, result2, result3, result4, result5 });
    console.log(`[Cache] Stored results for "${cacheKey}"`);

    // --- Phase 4: Agent 6 — Page Builder (depends on all + PDF) ---
    sendSSE(res, 'status', { agent: 'agent6', status: 'running', label: 'Building Landing Page' });

    const result6 = await callLLM(agent6.buildPrompt({
      ...input,
      researchOutput: truncate(result1, 3000),
      profileOutput: truncate(result2, 3000),
      strategyOutput: truncate(result3, 3000),
      offerOutput: truncate(result5, 8000),  // Use AUDITED offer (agent5) instead of raw offer
      pdfFormula: truncate(pdfFormulaText, 12000),
    }), 'agent6');
    sendSSE(res, 'status', { agent: 'agent6', status: 'done' });

    sendSSE(res, 'result', { html: extractHTML(result6) });
    sendSSE(res, 'complete', { success: true });

  } catch (err) {
    console.error('[Generate] Error:', err.message);
    sendSSE(res, 'error', { message: err.message });
  } finally {
    clearInterval(keepAlive);
    res.end();
  }
});

// --- Regenerate Endpoint (Agent 6 only, uses cached 1-5) ---
app.post('/api/regenerate', async (req, res) => {
  const { niche, avatar } = req.body;

  if (!niche || !avatar) {
    return res.status(400).json({ error: 'Both niche and avatar are required.' });
  }

  const cacheKey = getCacheKey(niche, avatar);
  const cached = resultCache.get(cacheKey);

  if (!cached) {
    return res.status(400).json({ error: 'No cached results found. Run a full generation first.' });
  }

  const keepAlive = setupSSE(res);

  try {
    // Mark agents 1-5 as cached
    sendSSE(res, 'status', { agent: 'agent1', status: 'done', label: 'Cached' });
    sendSSE(res, 'status', { agent: 'agent2', status: 'done', label: 'Cached' });
    sendSSE(res, 'status', { agent: 'agent3', status: 'done', label: 'Cached' });
    sendSSE(res, 'status', { agent: 'agent4', status: 'done', label: 'Cached' });
    sendSSE(res, 'status', { agent: 'agent5', status: 'done', label: 'Cached' });

    // Run only Agent 6
    sendSSE(res, 'status', { agent: 'agent6', status: 'running', label: 'Rebuilding Landing Page' });

    console.log(`[Regenerate] Running Agent 6 only (using cached agents 1-5)`);
    const result6 = await callLLM(agent6.buildPrompt({
      niche: cached.niche,
      avatar: cached.avatar,
      researchOutput: truncate(cached.result1, 3000),
      profileOutput: truncate(cached.result2, 3000),
      strategyOutput: truncate(cached.result3, 3000),
      offerOutput: truncate(cached.result5, 8000),  // Use audited offer
      pdfFormula: truncate(pdfFormulaText, 12000),
    }), 'agent6');
    sendSSE(res, 'status', { agent: 'agent6', status: 'done' });

    sendSSE(res, 'result', { html: extractHTML(result6) });
    sendSSE(res, 'complete', { success: true });

  } catch (err) {
    console.error('[Regenerate] Error:', err.message);
    sendSSE(res, 'error', { message: err.message });
  } finally {
    clearInterval(keepAlive);
    res.end();
  }
});

// --- Start Server ---
async function start() {
  await loadPdfFormula();
  app.listen(PORT, () => {
    console.log(`\n  Landing Page Generator running at http://localhost:${PORT}\n`);
  });
}

start();
