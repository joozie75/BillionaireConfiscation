const state = {
  confiscated: new Set(),
  sort: 'worth-desc',
  search: ''
};

function formatMoney(billions) {
  if (billions >= 1000) {
    return `$${(billions / 1000).toFixed(2)}T`;
  }
  return `$${billions.toFixed(1)}B`;
}

function formatPayout(totalBillions) {
  const perPerson = (totalBillions * 1_000_000_000) / US_POPULATION;
  if (perPerson < 1) return '$0.00';
  return `$${perPerson.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function getTotal() {
  let total = 0;
  for (const id of state.confiscated) {
    const b = BILLIONAIRES.find(x => x.id === id);
    if (b) total += b.netWorth;
  }
  return total;
}

function getMaxTotal() {
  return BILLIONAIRES.reduce((sum, b) => sum + b.netWorth, 0);
}

function getForswornProducts() {
  const seen = new Set();
  const products = [];
  for (const id of state.confiscated) {
    const b = BILLIONAIRES.find(x => x.id === id);
    if (!b) continue;
    for (const p of b.products) {
      if (!seen.has(p.name)) {
        seen.add(p.name);
        products.push(p);
      }
    }
  }
  return products;
}

function updateStats() {
  const total = getTotal();
  const max = getMaxTotal();

  document.getElementById('total-confiscated').textContent = formatMoney(total);
  document.getElementById('your-payout').textContent = formatPayout(total);
  document.getElementById('billionaires-hit').textContent =
    `${state.confiscated.size} / ${BILLIONAIRES.length}`;

  const pct = max > 0 ? (total / max) * 100 : 0;
  document.getElementById('payout-bar-fill').style.width = `${pct}%`;

  const barLabel = document.getElementById('payout-bar-label');
  barLabel.textContent = total > 0 ? `${formatPayout(total)} per person` : '';

  const section = document.getElementById('forsworn-section');
  const logosEl = document.getElementById('forsworn-logos');
  const countEl = document.getElementById('forsworn-count');
  const products = getForswornProducts();

  if (products.length > 0) {
    section.classList.add('has-items');
    countEl.textContent = products.length;
    logosEl.innerHTML = products
      .map(p => `
        <div class="forsworn-logo-bubble" title="${p.name}">
          <div class="bubble-icon">
            <img src="${p.logo}" alt="${p.name}">
          </div>
          <span class="bubble-label">${p.name}</span>
        </div>
      `)
      .join('');
  } else {
    section.classList.remove('has-items');
    logosEl.innerHTML = '';
    countEl.textContent = '0';
  }

  const allSelected = state.confiscated.size === BILLIONAIRES.length;
  const btn = document.getElementById('select-all-btn');
  btn.textContent = allSelected ? 'Give it all back' : 'Seize them all';
}

function createChaChing(card, billionaire, isConfiscating) {
  const rect = card.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'cha-ching' + (isConfiscating ? '' : ' refund');
  el.textContent = isConfiscating
    ? `+${formatMoney(billionaire.netWorth)}`
    : `-${formatMoney(billionaire.netWorth)}`;
  el.style.left = `${rect.left + rect.width / 2 - 40}px`;
  el.style.top = `${rect.top + rect.height / 2}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function playChaChing() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = freq;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.08 + 0.3);
    osc.start(audioCtx.currentTime + i * 0.08);
    osc.stop(audioCtx.currentTime + i * 0.08 + 0.3);
  });
}

function toggleConfiscate(id, cardEl) {
  const billionaire = BILLIONAIRES.find(b => b.id === id);
  if (!billionaire) return;

  const isConfiscating = !state.confiscated.has(id);

  if (isConfiscating) {
    state.confiscated.add(id);
    cardEl.classList.add('confiscated');
    playChaChing();
  } else {
    state.confiscated.delete(id);
    cardEl.classList.remove('confiscated');
  }

  createChaChing(cardEl, billionaire, isConfiscating);
  updateStats();
}

function renderCard(b) {
  const isConfiscated = state.confiscated.has(b.id);
  const card = document.createElement('div');
  card.className = `card${isConfiscated ? ' confiscated' : ''}`;
  card.dataset.id = b.id;

  const primaryLogo = b.products.length > 0 ? b.products[0].logo : null;
  const logoHtml = primaryLogo
    ? `<img class="card-logo" src="${primaryLogo}" alt="${b.company}" onerror="this.outerHTML='<div class=\\'card-logo-fallback\\'>${b.name[0]}</div>'">`
    : `<div class="card-logo-fallback">${b.name[0]}</div>`;

  card.innerHTML = `
    <div class="confiscated-stamp">CONFISCATED</div>
    <div class="card-header">
      ${logoHtml}
      <div class="card-info">
        <div class="card-name">${b.name}</div>
        <div class="card-company">${b.company}</div>
      </div>
    </div>
    <div class="card-worth">${formatMoney(b.netWorth)}</div>
    <div class="card-products">
      ${b.products.map(p => `<span class="product-tag">${p.name}</span>`).join('')}
    </div>
    <div class="card-quip">"${b.quip}"</div>
  `;

  card.addEventListener('click', () => toggleConfiscate(b.id, card));
  return card;
}

function getFilteredBillionaires() {
  let list = [...BILLIONAIRES];

  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter(b =>
      b.name.toLowerCase().includes(q) ||
      b.company.toLowerCase().includes(q) ||
      b.products.some(p => p.name.toLowerCase().includes(q))
    );
  }

  switch (state.sort) {
    case 'worth-desc':
      list.sort((a, b) => b.netWorth - a.netWorth);
      break;
    case 'worth-asc':
      list.sort((a, b) => a.netWorth - b.netWorth);
      break;
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return list;
}

function renderGrid() {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  const billionaires = getFilteredBillionaires();
  billionaires.forEach(b => grid.appendChild(renderCard(b)));
}

function init() {
  renderGrid();
  updateStats();

  document.getElementById('search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderGrid();
  });

  document.querySelectorAll('.sort-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.sort = btn.dataset.sort;
      renderGrid();
    });
  });

  document.getElementById('select-all-btn').addEventListener('click', () => {
    const allSelected = state.confiscated.size === BILLIONAIRES.length;
    if (allSelected) {
      state.confiscated.clear();
    } else {
      BILLIONAIRES.forEach(b => state.confiscated.add(b.id));
    }
    renderGrid();
    updateStats();
  });
}

document.addEventListener('DOMContentLoaded', init);
