(() => {
  const form = document.getElementById('generate-form');
  const nicheInput = document.getElementById('niche');
  const avatarInput = document.getElementById('avatar');
  const generateBtn = document.getElementById('generate-btn');
  const inputSection = document.getElementById('input-section');
  const statusSection = document.getElementById('status-section');
  const previewSection = document.getElementById('preview-section');
  const previewIframe = document.getElementById('preview-iframe');
  const downloadBtn = document.getElementById('download-btn');
  const regenerateBtn = document.getElementById('regenerate-btn');
  const newBtn = document.getElementById('new-btn');
  const progressBar = document.getElementById('progress-bar');
  const progressLabel = document.getElementById('progress-label');
  const progressPct = document.getElementById('progress-pct');
  const errorMessage = document.getElementById('error-message');

  let generatedHTML = null;
  let isRunning = false;

  // Agent tracking
  const agentNames = {
    agent1: 'Customer Psychology Research',
    agent2: 'Market Research & Profiling',
    agent3: 'Marketing Strategy',
    agent4: 'Grand Offer Creation',
    agent5: 'Hormozi Offer Audit',
    agent6: 'Building Landing Page',
  };

  const agentWeights = { agent1: 15, agent2: 15, agent3: 15, agent4: 20, agent5: 15, agent6: 20 };
  let agentStates = {};

  function resetAgentStates() {
    agentStates = {};
    for (const id of Object.keys(agentNames)) {
      agentStates[id] = 'pending';
    }
  }

  function updateProgress() {
    let total = 0;
    for (const [id, state] of Object.entries(agentStates)) {
      if (state === 'done') total += agentWeights[id];
      else if (state === 'running') total += agentWeights[id] * 0.3;
    }
    const pct = Math.min(Math.round(total), 100);
    progressBar.style.width = pct + '%';
    progressPct.textContent = pct + '%';

    const running = Object.entries(agentStates).filter(([, s]) => s === 'running').map(([id]) => agentNames[id]);
    if (running.length > 0) {
      progressLabel.textContent = running.join(' + ');
    } else {
      const done = Object.values(agentStates).filter(s => s === 'done').length;
      if (done === 6) {
        progressLabel.textContent = 'Complete!';
      }
    }
  }

  function updateAgentCard(agentId, status, label) {
    const card = document.querySelector(`.agent-card[data-agent="${agentId}"]`);
    if (!card) return;

    agentStates[agentId] = status;

    card.classList.remove('running', 'done', 'error', 'cached');
    card.classList.add(status === 'done' && label === 'Cached' ? 'cached' : status);
    if (status === 'done') card.classList.add('done');

    // Update icon area
    const iconDiv = card.querySelector('.agent-icon');
    if (status === 'running') {
      iconDiv.innerHTML = '<div class="agent-spinner"></div>';
    } else if (status === 'done') {
      iconDiv.innerHTML = '<div class="agent-check">&#10003;</div>';
    } else if (status === 'error') {
      iconDiv.innerHTML = '<div class="agent-error-icon">!</div>';
    }

    // Update label if provided
    if (label) {
      card.querySelector('.agent-label').textContent = label;
    }

    // Update badge
    const badge = card.querySelector('.agent-status-badge');
    if (status === 'running') {
      badge.innerHTML = '<span class="inline-block px-2 py-0.5 text-xs rounded-full bg-blue-900/50 text-blue-300">Running</span>';
    } else if (status === 'done' && label === 'Cached') {
      badge.innerHTML = '<span class="inline-block px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-300">Cached</span>';
    } else if (status === 'done') {
      badge.innerHTML = '<span class="inline-block px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-300">Done</span>';
    } else if (status === 'error') {
      badge.innerHTML = '<span class="inline-block px-2 py-0.5 text-xs rounded-full bg-red-900/50 text-red-300">Failed</span>';
    }

    updateProgress();
  }

  function resetAgentCards() {
    document.querySelectorAll('.agent-card').forEach(card => {
      card.classList.remove('running', 'done', 'error', 'cached');
      const agentId = card.dataset.agent;
      const number = agentId.replace('agent', '');
      card.querySelector('.agent-icon').innerHTML =
        `<div class="w-10 h-10 mx-auto rounded-full bg-gray-800 flex items-center justify-center text-gray-500 text-lg font-bold">${number}</div>`;
      card.querySelector('.agent-status-badge').innerHTML =
        '<span class="inline-block px-2 py-0.5 text-xs rounded-full bg-gray-800 text-gray-500">Pending</span>';
    });

    progressBar.style.width = '0%';
    progressPct.textContent = '0%';
    progressLabel.textContent = 'Starting...';
    errorMessage.classList.add('hidden');
  }

  function resetUI() {
    resetAgentCards();
    previewSection.classList.add('hidden');
    generatedHTML = null;
  }

  function showError(message) {
    errorMessage.classList.remove('hidden');
    errorMessage.querySelector('div').textContent = message;
  }

  function setButtonsDisabled(disabled) {
    isRunning = disabled;
    generateBtn.disabled = disabled;
    regenerateBtn.disabled = disabled;
    if (disabled) {
      generateBtn.textContent = 'Generating...';
    } else {
      generateBtn.textContent = 'Generate Landing Page';
    }
  }

  // --- Shared SSE stream reader ---
  async function runSSERequest(url, body) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: 'Server error' }));
      throw new Error(err.error || `HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop();

      let currentEvent = null;
      for (const line of lines) {
        if (line.startsWith('event: ')) {
          currentEvent = line.slice(7).trim();
        } else if (line.startsWith('data: ') && currentEvent) {
          try {
            const data = JSON.parse(line.slice(6));
            handleSSEEvent(currentEvent, data);
          } catch (_) { /* ignore */ }
          currentEvent = null;
        } else if (line.trim() === '') {
          currentEvent = null;
        }
      }
    }
  }

  function handleSSEEvent(event, data) {
    switch (event) {
      case 'status':
        updateAgentCard(data.agent, data.status, data.label);
        if (data.status === 'error') {
          showError(`${agentNames[data.agent] || data.agent} failed: ${data.message || 'Unknown error'}`);
        }
        break;

      case 'result':
        generatedHTML = data.html;
        previewSection.classList.remove('hidden');
        previewIframe.srcdoc = generatedHTML;
        setTimeout(() => {
          previewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
        break;

      case 'complete':
        progressBar.style.width = '100%';
        progressPct.textContent = '100%';
        progressLabel.textContent = 'Complete!';
        break;

      case 'error':
        showError(data.message);
        break;
    }
  }

  // --- Full Generation (all 5 agents) ---
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isRunning) return;

    const niche = nicheInput.value.trim();
    const avatar = avatarInput.value.trim();
    if (!niche || !avatar) return;

    resetAgentStates();
    resetUI();
    statusSection.classList.remove('hidden');
    setButtonsDisabled(true);

    try {
      await runSSERequest('/api/generate', { niche, avatar });
    } catch (err) {
      showError(err.message);
    } finally {
      setButtonsDisabled(false);
    }
  });

  // --- Regenerate (Agent 5 only) ---
  regenerateBtn.addEventListener('click', async () => {
    if (isRunning) return;

    const niche = nicheInput.value.trim();
    const avatar = avatarInput.value.trim();
    if (!niche || !avatar) {
      showError('Niche and avatar are required.');
      return;
    }

    // Reset UI but keep status section visible
    resetAgentStates();
    resetAgentCards();
    previewSection.classList.add('hidden');
    statusSection.classList.remove('hidden');
    setButtonsDisabled(true);
    generateBtn.textContent = 'Regenerating...';

    try {
      await runSSERequest('/api/regenerate', { niche, avatar });
    } catch (err) {
      showError(err.message);
    } finally {
      setButtonsDisabled(false);
    }
  });

  // --- Download ---
  downloadBtn.addEventListener('click', () => {
    if (!generatedHTML) return;

    const blob = new Blob([generatedHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;

    const niche = nicheInput.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
    a.download = `landing-page-${niche || 'generated'}.html`;

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // --- New Page ---
  newBtn.addEventListener('click', () => {
    resetUI();
    statusSection.classList.add('hidden');
    previewSection.classList.add('hidden');
    nicheInput.value = '';
    avatarInput.value = '';
    nicheInput.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
