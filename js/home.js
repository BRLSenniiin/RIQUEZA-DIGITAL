// ══════════════════════════════════════════════════════════════════════════
// js/home.js — desenha a página inicial a partir das listas de dados/
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar COMO a página inicial é montada (cartões, mapa, passos).
// COMO: as listas em si ficam em dados/home.js e dados/portais.js.
// ══════════════════════════════════════════════════════════════════════════

// ── RENDER CHAIN ──
const chainEl = document.getElementById('chain-container');
CHAIN.forEach((c, i) => {
  const step = document.createElement('div');
  step.className = 'chain-step';
  step.innerHTML = `<span class="chain-node">${c.toUpperCase()}</span>${i < CHAIN.length-1 ? '<span class="chain-arrow">→</span>' : ''}`;
  chainEl.appendChild(step);
});

// ── RENDER MAPA ──
const mapaEl = document.getElementById('mapa-grid');
MAPA.forEach(m => {
  mapaEl.innerHTML += `
    <div class="mapa-card" onclick="openPortalPage('${m.portal}')">
      <div class="mapa-card-q">${m.emoji} ${m.q}</div>
      <div class="mapa-card-dest">${m.dest}</div>
      <div class="mapa-card-link">EXPLORAR →</div>
    </div>`;
});

// ── RENDER FILOSOFIA ──
const filoEl = document.getElementById('filo-flow');
FILO.forEach(f => {
  filoEl.innerHTML += `<div class="filo-step">
    <span class="filo-n">${f.n}</span>
    <div>
      <div class="filo-word">${f.word}</div>
      <div style="font-size:11px;color:var(--creamDim);font-weight:300">${f.desc}</div>
    </div>
  </div>`;
});

// ── RENDER ROADMAP ──
const rsEl = document.getElementById('roadmap-steps');
ROADMAP_STEPS.forEach(r => {
  rsEl.innerHTML += `<div class="roadmap-step" data-n="${r.n}">
    <div class="rs-label">${r.label}</div>
    <div class="rs-word">${r.word}</div>
    <div class="rs-desc">${r.desc}</div>
  </div>`;
});

// ── RENDER PORTAIS (home grid) ──

const portaisEl = document.getElementById('portais-grid');
PORTAIS.forEach(p => {
  const topicsArr = p.topics || [];
  const topicItems = topicsArr.map(t => `<li>${t}</li>`).join('');
  const monetizeHtml = p.monetize
    ? `<div class="portal-monetize"><strong>💡 Monetização:</strong> ${p.monetize}</div>`
    : '';
  const cp = COMPLETE_PORTALS[p.id];
  const countHtml = cp
    ? `<div class="portal-count portal-count-complete">✓ PORTAL COMPLETO · ${cp.modulos} MÓDULOS · ${cp.livros} LIVROS</div>`
    : `<div class="portal-count">${topicsArr.length || (p.roadmap || []).length} TÓPICOS</div>`;
  const cardClass = cp ? 'portal-card portal-card-complete' : 'portal-card';

  portaisEl.innerHTML += `
    <div class="${cardClass}" id="portal-${p.id}">
      <button class="portal-btn" onclick="togglePortal('${p.id}')">
        <span class="portal-emoji">${p.emoji}</span>
        <div class="portal-info">
          <div class="portal-name">${p.name}</div>
          <div class="portal-desc">${p.desc}</div>
          ${countHtml}
        </div>
        <span class="portal-arrow" id="arr-${p.id}">▼</span>
      </button>
      <div class="portal-body" id="body-${p.id}">
        <ul class="portal-topics">${topicItems}</ul>
        ${monetizeHtml}
        <button class="portal-open-btn" onclick="openPortalPage('${p.id}')">ABRIR PORTAL COMPLETO →</button>
      </div>
    </div>`;
});

function togglePortal(id) {
  const card = document.getElementById(`portal-${id}`);
  const body = document.getElementById(`body-${id}`);
  const arr = document.getElementById(`arr-${id}`);
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open');
  card.classList.toggle('open');
  arr.textContent = isOpen ? '▼' : '▲';
}

// ── CURIOSIDADE / ENSINAMENTO (badge clicável expansível, usado em Livros, Lovecraft etc.) ──
function toggleCurio(el) {
  el.classList.toggle('open');
}
