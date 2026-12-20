(() => {
  'use strict';

  const TOONS = Array.isArray(window.TOON_DATA) ? window.TOON_DATA : [];
  const TWISTEDS = Array.isArray(window.TWISTED_DATA) ? window.TWISTED_DATA : [];
  const TRINKETS = Array.isArray(window.TRINKET_DATA) ? window.TRINKET_DATA : [];
  const MASTERY = window.MASTERY_DATA || {};
  const REF = window.REFERENCE_DATA || { items: [], cards: [], statusEffects: [] };
  const MACHINES = Array.isArray(window.MACHINE_DATA) ? window.MACHINE_DATA : [];

  const PLAYABLE_TOONS = TOONS.filter((c) => c.category !== 'Lethal');
  const TOON_BY_ID = new Map(TOONS.map((c) => [c.id, c]));
  const TWISTED_BY_TOON_ID = new Map(TWISTEDS.map((t) => [t.toonId, t]));
  const TRINKET_BY_ID = new Map(TRINKETS.map((tr) => [tr.id, tr]));

  // Exact Wiki Star-to-Number Tables
  const EXT_BY_STAR = [0, 0.75, 0.85, 1.0, 1.2, 1.5];
  const BENCHMARK_TWISTEDS = [
    { name: 'Boxten/Vee', speed: 18 },
    { name: 'Shelly/Toodles', speed: 20 },
    { name: 'Cocoa', speed: 21 },
    { name: 'Pebble/Glisten', speed: 24 },
    { name: 'Bobette', speed: 25 },
    { name: 'Gourdy', speed: 26 }
  ];

  const CATEGORY_DEFS = [
    { key: 'all', label: 'All Toons', test: () => true },
    { key: 'mains', label: 'Main Characters', test: (c) => c.category === 'Main' || c.category === 'Event Main' },
    { key: 'starters', label: 'Starters', test: (c) => c.category === 'Starter' },
    { key: 'regular', label: 'Regular', test: (c) => c.category === 'Regular' },
    { key: 'christmas', label: 'Christmas', test: (c) => c.event === 'Christmas' },
    { key: 'easter', label: 'Easter', test: (c) => c.event === 'Easter' },
    { key: 'halloween', label: 'Halloween', test: (c) => c.event === 'Halloween' },
    { key: 'lethal', label: 'Lethal / NPC', test: (c) => c.category === 'Lethal' }
  ];

  const TWISTED_FILTER_DEFS = [
    { key: 'all', label: 'All Twisteds', test: () => true },
    { key: 'Lethal', label: 'Lethal', test: (t) => t.rarity === 'Lethal' },
    { key: 'Main', label: 'Main', test: (t) => t.rarity === 'Main' },
    { key: 'Rare', label: 'Rare', test: (t) => t.rarity === 'Rare' },
    { key: 'Uncommon', label: 'Uncommon', test: (t) => t.rarity === 'Uncommon' },
    { key: 'Common', label: 'Common', test: (t) => t.rarity === 'Common' },
    { key: 'Event', label: 'Seasonal Event', test: (t) => Boolean(t.event) }
  ];

  const TRINKET_CAT_DEFS = [
    { key: 'all', label: 'All Categories', test: () => true },
    { key: 'Extraction Speed', label: 'Extraction', test: (t) => t.statCategory === 'Extraction Speed' },
    { key: 'Skill Check', label: 'Skill Check', test: (t) => t.statCategory === 'Skill Check' },
    { key: 'Movement Speed', label: 'Movement Speed', test: (t) => t.statCategory === 'Movement Speed' },
    { key: 'Stamina', label: 'Stamina', test: (t) => t.statCategory === 'Stamina' },
    { key: 'Stealth', label: 'Stealth', test: (t) => t.statCategory === 'Stealth' },
    { key: 'Other', label: 'Other / Utility', test: (t) => t.statCategory === 'Other' }
  ];

  const CATEGORY_ORDER = { Main: 0, 'Event Main': 1, Starter: 2, Regular: 3, Event: 4, Lethal: 5 };
  const RARITY_ORDER = { Lethal: 0, Main: 1, Rare: 2, Uncommon: 3, Common: 4 };
  const SOURCE_ORDER = {
    "Dandy's Store": 0,
    'Main Research': 1,
    'Lethal Research': 2,
    'Regular Research': 3,
    'Event Research': 4,
    'Group Reward': 5
  };

  const TRINKET_TINTS = {
    'Skill Check': { glow: 'rgba(209, 148, 86, 0.32)', border: 'rgba(209, 148, 86, 0.5)' },
    'Movement Speed': { glow: 'rgba(209, 209, 94, 0.30)', border: 'rgba(209, 209, 94, 0.5)' },
    Stamina: { glow: 'rgba(92, 209, 90, 0.28)', border: 'rgba(92, 209, 90, 0.5)' },
    Stealth: { glow: 'rgba(92, 145, 209, 0.30)', border: 'rgba(92, 145, 209, 0.5)' },
    'Extraction Speed': { glow: 'rgba(155, 107, 255, 0.32)', border: 'rgba(155, 107, 255, 0.52)' },
    Other: { glow: 'rgba(148, 163, 184, 0.22)', border: 'rgba(148, 163, 184, 0.38)' }
  };

  const STAT_META = [
    { key: 'skillCheck', short: 'SC', label: 'Skill Check' },
    { key: 'movementSpeed', short: 'SPD', label: 'Movement Speed' },
    { key: 'stamina', short: 'STA', label: 'Stamina' },
    { key: 'stealth', short: 'STL', label: 'Stealth' },
    { key: 'extractionSpeed', short: 'EXT', label: 'Extraction Speed' }
  ];

  const PRESETS = {
    extractor: { toon: 'vee', slots: ['vee-s-remote', 'magnifying-glass'] },
    skillcheck: { toon: 'shelly', slots: ['participation-award', 'magnifying-glass'] },
    distractor: { toon: 'pebble', slots: ['dog-plush', 'speedy-shoes'] },
    floorspeed: { toon: 'looey', slots: ['clown-horn', 'ribbon-spool'] },
    survival: { toon: 'teagan', slots: ['savory-charm', 'vanity-mirror'] }
  };

  const SQUAD_PRESETS = {
    meta: ['pebble', 'goob', 'vee', 'shelly', 'sprout', 'astro', 'yatta', 'boxten'],
    speedrun: ['pebble', 'vee', 'gourdy', 'shelly', 'squirm', 'glisten', 'yatta', 'sprout'],
    holiday: ['bobette', 'bassie', 'gourdy', 'coal', 'ginger', 'cocoa', 'eclipse', 'soulvester'],
    clear: []
  };

  // Load saved Mastery checkboxes from localStorage safely
  const MASTERY_STORAGE_KEY = 'dw_hub_mastery_checks_v1';
  function loadMasteryProgress() {
    try {
      return JSON.parse(localStorage.getItem(MASTERY_STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }
  function saveMasteryProgress(obj) {
    try {
      localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(obj));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }

  const state = {
    activeHub: 'toons',
    // Toons
    category: 'all',
    role: 'all',
    sort: 'default',
    query: '',
    filteredToons: [...TOONS],
    // Twisteds
    twistedRarity: 'all',
    twistedSort: 'rarity',
    twistedQuery: '',
    filteredTwisteds: [...TWISTEDS],
    // Trinkets & Loadout
    trinketCat: 'all',
    trinketSource: 'all',
    trinketSort: 'source',
    trinketQuery: '',
    filteredTrinkets: [...TRINKETS],
    loadoutToonId: 'astro',
    loadoutSlots: ['star-pillow', 'vee-s-remote'],
    // Compare Calculator (#1)
    compareCount: 3,
    compareFloor: 'odd',
    compareLooeyHearts: 1,
    compareBlackout: false,
    comparePanic: false,
    compareCols: [
      { toonId: 'pebble', t1: 'dog-plush', t2: 'speedy-shoes' },
      { toonId: 'looey', t1: 'dog-plush', t2: 'clown-horn' },
      { toonId: 'vee', t1: 'participation-award', t2: 'magnifying-glass' }
    ],
    // 8-Toon Squad Builder (#3)
    squad: ['pebble', 'vee', 'sprout', 'shelly'],
    squadSearch: '',
    // Mastery Checklist (#4)
    masteryChecks: loadMasteryProgress(),
    // Reference Hub (#5)
    refType: 'items',
    refQuery: '',
    // Machines Guide & Simulator
    activeMachineId: 'default',
    machineViewState: 'extracting',
    simMode: 'default',
    simToonId: 'shelly',
    simTrinketId: '',
    // Dialog
    activeDialogId: null,
    dialogMode: 'normal',
    activeSkinByToon: {}
  };

  // DOM References
  const hubTabs = Array.from(document.querySelectorAll('.hub-tab[role="tab"]'));
  const hubPanels = {
    toons: document.getElementById('panel-toons'),
    twisteds: document.getElementById('panel-twisteds'),
    trinkets: document.getElementById('panel-trinkets'),
    machines: document.getElementById('panel-machines'),
    compare: document.getElementById('panel-compare'),
    squad: document.getElementById('panel-squad'),
    reference: document.getElementById('panel-reference')
  };

  // Toons DOM
  const gridEl = document.getElementById('toonGrid');
  const filterPillsEl = document.getElementById('filterPills');
  const searchInputEl = document.getElementById('searchInput');
  const searchClearEl = document.getElementById('searchClear');
  const roleSelectEl = document.getElementById('roleSelect');
  const sortSelectEl = document.getElementById('sortSelect');
  const resultsStatusEl = document.getElementById('resultsStatus');

  // Twisteds DOM
  const twistedGridEl = document.getElementById('twistedGrid');
  const twistedPillsEl = document.getElementById('twistedFilterPills');
  const twistedSearchEl = document.getElementById('twistedSearchInput');
  const twistedSearchClearEl = document.getElementById('twistedSearchClear');
  const twistedSortEl = document.getElementById('twistedSortSelect');
  const twistedStatusEl = document.getElementById('twistedStatus');

  // Trinkets DOM
  const trinketGridEl = document.getElementById('trinketGrid');
  const trinketPillsEl = document.getElementById('trinketFilterPills');
  const trinketSearchEl = document.getElementById('trinketSearchInput');
  const trinketSearchClearEl = document.getElementById('trinketSearchClear');
  const trinketSourceEl = document.getElementById('trinketSourceSelect');
  const trinketSortEl = document.getElementById('trinketSortSelect');
  const trinketStatusEl = document.getElementById('trinketStatus');
  const loadoutToonSelectEl = document.getElementById('loadoutToonSelect');
  const loadoutToonPreviewEl = document.getElementById('loadoutToonPreview');
  const loadoutSlot1El = document.getElementById('loadoutSlot1');
  const loadoutSlot2El = document.getElementById('loadoutSlot2');
  const loadoutSynergyEl = document.getElementById('loadoutSynergy');

  // Compare DOM
  const compareGridEl = document.getElementById('compareGrid');
  const compareFloorEl = document.getElementById('compareFloorSelect');
  const compareLooeyHeartsEl = document.getElementById('compareLooeyHearts');
  const compareBlackoutEl = document.getElementById('compareBlackout');
  const comparePanicEl = document.getElementById('comparePanic');
  const toggleThirdCompareBtn = document.getElementById('toggleThirdCompareBtn');

  // Squad DOM
  const squadStatusEl = document.getElementById('squadStatus');
  const squadSlotsGridEl = document.getElementById('squadSlotsGrid');
  const squadSearchInputEl = document.getElementById('squadSearchInput');
  const squadPickerGridEl = document.getElementById('squadPickerGrid');
  const squadRolesEl = document.getElementById('squadRoles');
  const squadAlertsEl = document.getElementById('squadAlerts');
  const squadAggroLadderEl = document.getElementById('squadAggroLadder');

  // Reference DOM
  const refGridEl = document.getElementById('refGrid');
  const refStatusEl = document.getElementById('refStatus');
  const refSearchEl = document.getElementById('refSearchInput');
  const refSearchClearEl = document.getElementById('refSearchClear');
  const refTypePillsEl = document.getElementById('refTypePills');

  // Machines & Simulator DOM
  const machinePillsEl = document.getElementById('machineSelectorPills');
  const machineShowcaseEl = document.getElementById('machineShowcase');
  const machineSubtabs = Array.from(document.querySelectorAll('.machine-subtab[role="tab"]'));
  const machineSubpanels = {
    guide: document.getElementById('machineSubpanelGuide'),
    sim: document.getElementById('machineSubpanelSim')
  };
  const simModePillsEl = document.getElementById('simModePills');
  const simSoundBtnEl = document.getElementById('simSoundBtn');
  const simToonSelectEl = document.getElementById('simToonSelect');
  const simTrinketSelectEl = document.getElementById('simTrinketSelect');
  const simStatChipsEl = document.getElementById('simStatChips');
  const simStageEl = document.getElementById('simStage');
  const simProgressFillEl = document.getElementById('simProgressFill');
  const simProgressPctEl = document.getElementById('simProgressPct');
  const simProgressLabelEl = document.getElementById('simProgressLabel');
  const simFeedbackEl = document.getElementById('simFeedback');
  const simStartBtnEl = document.getElementById('simStartBtn');
  const simActionBtnEl = document.getElementById('simActionBtn');
  const simSprintBtnEl = document.getElementById('simSprintBtn');
  const simResetBtnEl = document.getElementById('simResetBtn');
  const simGreatCountEl = document.getElementById('simGreatCount');
  const simGoodCountEl = document.getElementById('simGoodCount');
  const simMissCountEl = document.getElementById('simMissCount');
  const simElapsedEl = document.getElementById('simElapsed');
  const simHintTextEl = document.getElementById('simHintText');

  // Dialog DOM
  const dialogEl = document.getElementById('toonDialog');
  const dialogTitleEl = document.getElementById('dialogTitle');
  const dialogBadgeEl = document.getElementById('dialogBadge');
  const dialogBodyEl = document.getElementById('dialogBody');
  const dialogPrevBtn = document.getElementById('dialogPrev');
  const dialogNextBtn = document.getElementById('dialogNext');
  const dialogCloseBtn = document.getElementById('dialogClose');
  const dialogModeTabs = Array.from(document.querySelectorAll('.mode-tab[role="tab"]'));

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function totalStars(char) {
    const s = char.stats;
    return s.skillCheck + s.movementSpeed + s.stamina + s.stealth + s.extractionSpeed;
  }

  function baseStealthUnits(char) {
    if (char.id === 'shrimpo') return -99;
    return 5 * (char.stats.stealth - 1);
  }

  function getBadgeInfo(char) {
    if (char.category === 'Main') return { text: 'Main', cls: 'badge-main' };
    if (char.category === 'Event Main') {
      const cls = char.event === 'Christmas' ? 'badge-christmas'
        : char.event === 'Easter' ? 'badge-easter' : 'badge-halloween';
      return { text: `${char.event} Main`, cls };
    }
    if (char.category === 'Starter') return { text: 'Starter', cls: 'badge-starter' };
    if (char.category === 'Event') {
      const cls = char.event === 'Christmas' ? 'badge-christmas'
        : char.event === 'Easter' ? 'badge-easter' : 'badge-halloween';
      return { text: char.event, cls };
    }
    if (char.category === 'Lethal') return { text: 'Lethal NPC', cls: 'badge-lethal' };
    return { text: 'Regular', cls: 'badge-regular' };
  }

  function getRarityBadge(rarity) {
    const map = { Lethal: 'badge-lethal', Main: 'badge-main', Rare: 'badge-rare', Uncommon: 'badge-uncommon', Common: 'badge-common' };
    return map[rarity] || 'badge-common';
  }

  function formatDate(iso) {
    if (!iso) return 'Unknown';
    const d = new Date(`${iso}T12:00:00Z`);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatHearts(count) {
    return '♥'.repeat(count);
  }

  // ---- Top-layer exit fallback (Modern Web Guidance) ----
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  // ---- Hub Tabs Switching ----
  function switchHub(hubKey, { scroll = false, focusTab = false } = {}) {
    if (!hubPanels[hubKey]) return;
    state.activeHub = hubKey;

    hubTabs.forEach((tab) => {
      const selected = tab.dataset.hub === hubKey;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) tab.focus();
      if (selected) tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });

    Object.entries(hubPanels).forEach(([key, panel]) => {
      if (!panel) return;
      if (key === hubKey) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', 'until-found');
    });

    if (hubKey !== 'machines' && typeof stopMachineSim === 'function') {
      stopMachineSim(false);
    }

    if (scroll) document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' });
  }

  // ========================================================================
  // 1. TOONS DIRECTORY
  // ========================================================================
  function renderFilterPills() {
    if (!filterPillsEl) return;
    filterPillsEl.innerHTML = CATEGORY_DEFS.map((def) => {
      const count = TOONS.filter(def.test).length;
      const active = state.category === def.key;
      return `
        <button type="button" class="filter-pill" data-category="${escapeHtml(def.key)}" aria-pressed="${active ? 'true' : 'false'}">
          <span>${escapeHtml(def.label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function applyToonFilters() {
    const catDef = CATEGORY_DEFS.find((d) => d.key === state.category) || CATEGORY_DEFS[0];
    const q = state.query.trim().toLowerCase();

    const filtered = TOONS.filter((c) => {
      if (!catDef.test(c)) return false;
      if (state.role !== 'all') {
        const roles = `${c.role} ${c.secondaryRole || ''}`.toLowerCase();
        if (!roles.includes(state.role.toLowerCase())) return false;
      }
      if (q) {
        const haystack = [
          c.name, c.fullName, c.species, c.category, c.event || '',
          c.role, c.secondaryRole || '', c.designation || '', c.costDisplay, c.description,
          ...c.abilities.map((a) => `${a.name} ${a.detail}`),
          ...c.requirements
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case 'name': return a.name.localeCompare(b.name);
        case 'newest': return (b.releaseDate || '').localeCompare(a.releaseDate || '') || a.name.localeCompare(b.name);
        case 'extraction': return b.stats.extractionSpeed - a.stats.extractionSpeed || b.stats.skillCheck - a.stats.skillCheck || a.name.localeCompare(b.name);
        case 'speed': return b.stats.movementSpeed - a.stats.movementSpeed || b.stats.stamina - a.stats.stamina || a.name.localeCompare(b.name);
        case 'stealth': return b.stats.stealth - a.stats.stealth || a.name.localeCompare(b.name);
        case 'skillCheck': return b.stats.skillCheck - a.stats.skillCheck || a.name.localeCompare(b.name);
        case 'stamina': return b.stats.stamina - a.stats.stamina || a.name.localeCompare(b.name);
        case 'cost': return a.ichorCost - b.ichorCost || a.name.localeCompare(b.name);
        default: {
          const rankDiff = (CATEGORY_ORDER[a.category] ?? 9) - (CATEGORY_ORDER[b.category] ?? 9);
          return rankDiff !== 0 ? rankDiff : a.name.localeCompare(b.name);
        }
      }
    });

    state.filteredToons = filtered;
    renderToonGrid();
  }

  function renderToonGrid() {
    if (!gridEl) return;
    const total = TOONS.length;
    const shown = state.filteredToons.length;

    if (resultsStatusEl) {
      resultsStatusEl.textContent = shown === total
        ? `Showing all ${total} characters (40 playable + 4 Lethal NPCs)`
        : `Showing ${shown} of ${total} characters`;
    }

    if (shown === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching Toons found</h3>
          <p>Try clearing your search or switching category and role filters.</p>
          <button type="button" class="btn btn-primary" id="resetToonFiltersBtn">Reset Toon filters</button>
        </div>
      `;
      document.getElementById('resetToonFiltersBtn')?.addEventListener('click', () => {
        state.category = 'all'; state.role = 'all'; state.sort = 'default'; state.query = '';
        if (searchInputEl) searchInputEl.value = '';
        if (searchClearEl) searchClearEl.hidden = true;
        if (roleSelectEl) roleSelectEl.value = 'all';
        if (sortSelectEl) sortSelectEl.value = 'default';
        renderFilterPills();
        applyToonFilters();
      });
      return;
    }

    const fragment = document.createDocumentFragment();
    state.filteredToons.forEach((char) => {
      const isMain = char.category === 'Main' || char.category === 'Event Main';
      const isLethal = char.category === 'Lethal';
      const badge = getBadgeInfo(char);
      const glowColor = `${char.accent[0]}3d`;
      const primaryAbility = char.abilities[0];

      const miniStatsHtml = STAT_META.map((m) => {
        const val = char.stats[m.key];
        const isMax = val === 5 && !isLethal;
        return `
          <div class="mini-stat ${isMax ? 'is-max' : ''}" title="${m.label}: ${val} out of 5 stars">
            <span class="mini-stat-label">${m.short}</span>
            <span class="mini-stat-val">${val}★</span>
          </div>
        `;
      }).join('');

      const wrap = document.createElement('div');
      wrap.className = 'toon-card-wrap';
      wrap.innerHTML = `
        <article class="toon-card ${isMain ? 'is-main' : ''} ${isLethal ? 'is-lethal' : ''}">
          <button type="button" class="card-trigger" data-open-toon="${escapeHtml(char.id)}" data-open-mode="normal"
            aria-label="Inspect ${escapeHtml(char.name)} (${escapeHtml(badge.text)} — ${escapeHtml(char.role)})">
            <div class="card-visual" style="--card-glow-a: ${escapeHtml(glowColor)};">
              <div class="card-top-bar">
                <span class="type-badge ${badge.cls}">${escapeHtml(badge.text)}</span>
                <span class="hearts-pill ${isMain ? 'is-main-hearts' : ''}" aria-label="${char.hearts} Hearts">${formatHearts(char.hearts)}</span>
              </div>
              <img src="${escapeHtml(char.image)}" alt="${escapeHtml(char.name)} character render" width="210" height="210" loading="lazy" decoding="async">
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-name">${escapeHtml(char.name)}</h3>
                ${char.designation ? `<span class="designation-tag">${escapeHtml(char.designation.split(' ')[0])}</span>` : ''}
              </div>
              <div class="card-meta">
                <span>${escapeHtml(char.species)}</span>
                <span aria-hidden="true">·</span>
                <span class="role-chip">${escapeHtml(char.role)}</span>
              </div>
              <div class="card-ability-preview">
                <strong>${escapeHtml(primaryAbility.name)}</strong> (${escapeHtml(primaryAbility.type)})${char.abilities.length > 1 ? ` + <strong>${escapeHtml(char.abilities[1].name)}</strong>` : ''}
              </div>
              <div class="mini-stats" aria-label="Base stat stars">${miniStatsHtml}</div>
              <div class="card-footer">
                <span class="cost-label">${escapeHtml(char.costDisplay)}</span>
                <span class="details-cta" aria-hidden="true">Inspect →</span>
              </div>
            </div>
          </button>
        </article>
      `;
      fragment.appendChild(wrap);
    });

    gridEl.innerHTML = '';
    gridEl.appendChild(fragment);
  }

  // ========================================================================
  // 2. TWISTED COUNTERPARTS DIRECTORY
  // ========================================================================
  function renderTwistedPills() {
    if (!twistedPillsEl) return;
    twistedPillsEl.innerHTML = TWISTED_FILTER_DEFS.map((def) => {
      const count = TWISTEDS.filter(def.test).length;
      const active = state.twistedRarity === def.key;
      return `
        <button type="button" class="filter-pill" data-twisted-rarity="${escapeHtml(def.key)}" aria-pressed="${active ? 'true' : 'false'}">
          <span>${escapeHtml(def.label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function applyTwistedFilters() {
    const def = TWISTED_FILTER_DEFS.find((d) => d.key === state.twistedRarity) || TWISTED_FILTER_DEFS[0];
    const q = state.twistedQuery.trim().toLowerCase();

    const filtered = TWISTEDS.filter((tw) => {
      if (!def.test(tw)) return false;
      if (q) {
        const trinket = TRINKET_BY_ID.get(tw.trinketId);
        const hay = [
          tw.name, tw.rarity, tw.event || '', tw.movementType,
          tw.mechanic, tw.counterplay, tw.detectionSummary,
          trinket ? `${trinket.name} ${trinket.effect}` : ''
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.twistedSort === 'name') return a.name.localeCompare(b.name);
      if (state.twistedSort === 'speed') return b.chaseSpeed - a.chaseSpeed || b.walkSpeed - a.walkSpeed || a.name.localeCompare(b.name);
      const rDiff = (RARITY_ORDER[a.rarity] ?? 9) - (RARITY_ORDER[b.rarity] ?? 9);
      return rDiff !== 0 ? rDiff : a.name.localeCompare(b.name);
    });

    state.filteredTwisteds = filtered;
    renderTwistedGrid();
  }

  function renderTwistedGrid() {
    if (!twistedGridEl) return;
    const total = TWISTEDS.length;
    const shown = state.filteredTwisteds.length;

    if (twistedStatusEl) {
      twistedStatusEl.textContent = shown === total
        ? `Showing all ${total} Twisted counterparts`
        : `Showing ${shown} of ${total} Twisted counterparts`;
    }

    if (shown === 0) {
      twistedGridEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching Twisteds found</h3>
          <p>Try a different mechanic keyword or clear your rarity filter.</p>
          <button type="button" class="btn btn-crimson" id="resetTwistedFiltersBtn">Reset Twisted filters</button>
        </div>
      `;
      document.getElementById('resetTwistedFiltersBtn')?.addEventListener('click', () => {
        state.twistedRarity = 'all'; state.twistedSort = 'rarity'; state.twistedQuery = '';
        if (twistedSearchEl) twistedSearchEl.value = '';
        if (twistedSearchClearEl) twistedSearchClearEl.hidden = true;
        if (twistedSortEl) twistedSortEl.value = 'rarity';
        renderTwistedPills();
        applyTwistedFilters();
      });
      return;
    }

    const fragment = document.createDocumentFragment();
    state.filteredTwisteds.forEach((tw) => {
      const trinket = TRINKET_BY_ID.get(tw.trinketId);
      const rarityCls = `rarity-${tw.rarity.toLowerCase()}`;
      const speedText = tw.chaseSpeed > 0 ? `${tw.walkSpeed} → ${tw.chaseSpeed} SPD` : 'Stationary';
      const shortMech = tw.mechanic.length > 118 ? `${tw.mechanic.slice(0, 115)}…` : tw.mechanic;

      const wrap = document.createElement('div');
      wrap.className = 'toon-card-wrap';
      wrap.innerHTML = `
        <article class="toon-card is-twisted-card ${rarityCls}">
          <button type="button" class="card-trigger" data-open-toon="${escapeHtml(tw.toonId)}" data-open-mode="twisted"
            aria-label="Inspect ${escapeHtml(tw.name)} (${escapeHtml(tw.rarity)} Twisted)">
            <div class="card-visual">
              <div class="card-top-bar">
                <span class="type-badge ${getRarityBadge(tw.rarity)}">${escapeHtml(tw.rarity)}${tw.event ? ` · ${escapeHtml(tw.event)}` : ''}</span>
                <span class="speed-pill">${escapeHtml(speedText)}</span>
              </div>
              <img src="${escapeHtml(tw.image)}" alt="${escapeHtml(tw.name)} official render" width="210" height="210" loading="lazy" decoding="async">
            </div>
            <div class="card-body">
              <div class="card-title-row"><h3 class="card-name">${escapeHtml(tw.name)}</h3></div>
              <div class="card-meta">
                <span class="threat-chip">${escapeHtml(tw.movementType)}</span>
                <span aria-hidden="true">·</span>
                <span>Attention: ${escapeHtml(tw.attentionSpan)}</span>
              </div>
              <div class="card-ability-preview">${escapeHtml(shortMech)}</div>
              ${trinket ? `
                <div class="twisted-trinket-drop">
                  <img src="${escapeHtml(trinket.image)}" alt="" width="32" height="32" loading="lazy" decoding="async">
                  <div class="twisted-trinket-drop-text">
                    <small>100% Research Reward</small>
                    <span>${escapeHtml(trinket.name)}</span>
                  </div>
                </div>
              ` : ''}
              <div class="card-footer">
                <span class="cost-label">Click for Counterplay</span>
                <span class="details-cta" aria-hidden="true">Dossier →</span>
              </div>
            </div>
          </button>
        </article>
      `;
      fragment.appendChild(wrap);
    });

    twistedGridEl.innerHTML = '';
    twistedGridEl.appendChild(fragment);
  }

  // ========================================================================
  // 3. TRINKETS DIRECTORY & 2-SLOT LOADOUT TESTER
  // ========================================================================
  function populateLoadoutToonSelect() {
    if (!loadoutToonSelectEl) return;
    const playable = [...PLAYABLE_TOONS].sort((a, b) => a.name.localeCompare(b.name));
    loadoutToonSelectEl.innerHTML = playable.map((c) => `
      <option value="${escapeHtml(c.id)}" ${c.id === state.loadoutToonId ? 'selected' : ''}>
        ${escapeHtml(c.name)} (${escapeHtml(c.role)})
      </option>
    `).join('');
  }

  function renderLoadoutTray() {
    const toon = TOON_BY_ID.get(state.loadoutToonId) || TOONS[0];
    if (loadoutToonPreviewEl && toon) {
      loadoutToonPreviewEl.innerHTML = `
        <img src="${escapeHtml(toon.image)}" alt="${escapeHtml(toon.name)}" width="46" height="46">
        <div>
          <div style="font-family: var(--font-display); font-weight: 700;">${escapeHtml(toon.name)} · ${formatHearts(toon.hearts)}</div>
          <div style="font-size: 0.78rem; color: var(--text-muted);">
            SC ${toon.stats.skillCheck}★ · SPD ${toon.stats.movementSpeed}★ · STA ${toon.stats.stamina}★ · STL ${toon.stats.stealth}★ · EXT ${toon.stats.extractionSpeed}★
          </div>
        </div>
      `;
    }

    [loadoutSlot1El, loadoutSlot2El].forEach((el, idx) => {
      if (!el) return;
      const tid = state.loadoutSlots[idx];
      const tr = tid ? TRINKET_BY_ID.get(tid) : null;
      el.classList.toggle('is-filled', Boolean(tr));
      if (!tr) {
        el.innerHTML = `
          <div class="loadout-slot-head"><span>Trinket Slot ${idx + 1}</span></div>
          <p class="loadout-slot-empty">Empty — click “Equip” on any Trinket below.</p>
        `;
      } else {
        el.innerHTML = `
          <div class="loadout-slot-head">
            <span>Trinket Slot ${idx + 1} · ${escapeHtml(tr.statCategory)}</span>
            <button type="button" class="slot-remove-btn" data-remove-slot="${idx}" aria-label="Remove ${escapeHtml(tr.name)} from Slot ${idx + 1}">Remove ×</button>
          </div>
          <div class="loadout-slot-content">
            <img src="${escapeHtml(tr.image)}" alt="${escapeHtml(tr.name)} icon" width="48" height="48">
            <div>
              <div style="font-family: var(--font-display); font-weight: 700; color: var(--text-primary);">${escapeHtml(tr.name)}</div>
              <div style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.35;">${escapeHtml(tr.effect)}</div>
            </div>
          </div>
        `;
      }
    });

    if (loadoutSynergyEl && toon) {
      const equipped = state.loadoutSlots.map((id) => (id ? TRINKET_BY_ID.get(id) : null)).filter(Boolean);
      const ids = new Set(equipped.map((t) => t.id));
      const notes = [];

      if (equipped.length === 0) {
        notes.push('<span>Select up to <strong>2 Trinkets</strong> below or click a preset above to test synergies.</span>');
      } else {
        equipped.forEach((tr) => {
          if (tr.toonBonus && tr.toonId === toon.id) {
            notes.push(`<span class="synergy-bonus">★ <strong>Signature Toon Bonus Active!</strong> ${escapeHtml(tr.toonBonus)}</span>`);
          }
          if (tr.id === 'diary' && toon.id === 'shrimpo') {
            notes.push('<span class="synergy-warn">⚠ <strong>Shrimpo Trap:</strong> Diary multiplies Shrimpo\'s -99 Stealth into an even worse negative number!</span>');
          } else if (tr.id === 'diary' && toon.stats.stealth === 1) {
            notes.push(`<span class="synergy-warn">⚠ <strong>Zero Effect Warning:</strong> ${escapeHtml(toon.name)} has 1★ Stealth (0 units), so Diary's +25% bonus adds 0 Stealth.</span>`);
          }
          if ((tr.id === 'sweet-charm' || tr.id === 'ghost-snakes-in-a-can' || tr.id === 'toy-kit' || tr.id === 'peppermint-icing') && !toon.abilities.some((a) => a.type === 'Active')) {
            notes.push(`<span class="synergy-warn">⚠ <strong>Passive-Only Toon:</strong> ${escapeHtml(toon.name)} has no Active Ability, so ${escapeHtml(tr.name)} will not trigger.</span>`);
          }
          if (tr.id === 'cherished-blanket' && toon.id !== 'waxwell' && toon.id !== 'coal') {
            notes.push(`<span class="synergy-warn">⚠ <strong>Trail Required:</strong> Cherished Blanket only extends Trail abilities (like Waxwell's Ignite or Coal's Avalanche!).</span>`);
          }
        });
        if (ids.has('clown-horn') && ids.has('ribbon-spool')) {
          notes.push('<span class="synergy-bonus">★ <strong>Classic Speed Combo:</strong> Permanent +10% Walk &amp; Run Speed across both odd and even Floors—outperforming Dog Plush + Pink Bow!</span>');
        }
        if (ids.has('participation-award') && ids.has('magnifying-glass')) {
          notes.push('<span class="synergy-bonus">★ <strong>Skill-Check Shredder:</strong> Frequent, high-value skill checks melt machines fast—ideal on 4★–5★ Skill Check Toons.</span>');
        }
        if (ids.has('dog-plush') && ids.has('speedy-shoes')) {
          notes.push('<span class="synergy-bonus">★ <strong>Distractor Gold Standard:</strong> +15.5% compounded Walk Speed lets high-speed Toons comfortably outwalk most Twisteds.</span>');
        }
        if (notes.length === 0) {
          notes.push(`<span><strong>Active Loadout on ${escapeHtml(toon.name)}:</strong> ${escapeHtml(equipped.map((t) => t.name).join(' + '))}. Percentage Trinkets compound multiplicatively during runs.</span>`);
        }
      }
      loadoutSynergyEl.innerHTML = notes.join('');
    }
  }

  function toggleEquipTrinket(trinketId) {
    const existingIdx = state.loadoutSlots.indexOf(trinketId);
    if (existingIdx !== -1) state.loadoutSlots[existingIdx] = null;
    else if (!state.loadoutSlots[0]) state.loadoutSlots[0] = trinketId;
    else if (!state.loadoutSlots[1]) state.loadoutSlots[1] = trinketId;
    else state.loadoutSlots[1] = trinketId;
    renderLoadoutTray();
    renderTrinketGrid();
  }

  function renderTrinketPills() {
    if (!trinketPillsEl) return;
    trinketPillsEl.innerHTML = TRINKET_CAT_DEFS.map((def) => {
      const count = TRINKETS.filter(def.test).length;
      const active = state.trinketCat === def.key;
      return `
        <button type="button" class="filter-pill" data-trinket-cat="${escapeHtml(def.key)}" aria-pressed="${active ? 'true' : 'false'}">
          <span>${escapeHtml(def.label)}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function applyTrinketFilters() {
    const catDef = TRINKET_CAT_DEFS.find((d) => d.key === state.trinketCat) || TRINKET_CAT_DEFS[0];
    const q = state.trinketQuery.trim().toLowerCase();

    const filtered = TRINKETS.filter((tr) => {
      if (!catDef.test(tr)) return false;
      if (state.trinketSource !== 'all' && tr.sourceType !== state.trinketSource) return false;
      if (q) {
        const linkedToon = tr.toonId ? TOON_BY_ID.get(tr.toonId) : null;
        const hay = [
          tr.name, tr.statCategory, tr.sourceType, tr.sourceLabel,
          tr.effect, tr.toonBonus || '', tr.event || '',
          ...tr.bestFor, ...tr.requirements,
          linkedToon ? linkedToon.name : ''
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.trinketSort === 'name') return a.name.localeCompare(b.name);
      if (state.trinketSort === 'cost') return (a.ichorCost ?? 99999) - (b.ichorCost ?? 99999) || a.name.localeCompare(b.name);
      if (state.trinketSort === 'bonus') return (a.toonBonus ? 0 : 1) - (b.toonBonus ? 0 : 1) || a.name.localeCompare(b.name);
      return (SOURCE_ORDER[a.sourceType] ?? 9) - (SOURCE_ORDER[b.sourceType] ?? 9) || a.name.localeCompare(b.name);
    });

    state.filteredTrinkets = filtered;
    renderTrinketGrid();
  }

  function renderTrinketGrid() {
    if (!trinketGridEl) return;
    const total = TRINKETS.length;
    const shown = state.filteredTrinkets.length;

    if (trinketStatusEl) {
      trinketStatusEl.textContent = shown === total
        ? `Showing all ${total} Trinkets (15 Store + 44 Research + 1 Group)`
        : `Showing ${shown} of ${total} Trinkets`;
    }

    if (shown === 0) {
      trinketGridEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching Trinkets found</h3>
          <p>Try clearing your search or switching category and source filters.</p>
          <button type="button" class="btn btn-primary" id="resetTrinketFiltersBtn">Reset Trinket filters</button>
        </div>
      `;
      document.getElementById('resetTrinketFiltersBtn')?.addEventListener('click', () => {
        state.trinketCat = 'all'; state.trinketSource = 'all'; state.trinketSort = 'source'; state.trinketQuery = '';
        if (trinketSearchEl) trinketSearchEl.value = '';
        if (trinketSearchClearEl) trinketSearchClearEl.hidden = true;
        if (trinketSourceEl) trinketSourceEl.value = 'all';
        if (trinketSortEl) trinketSortEl.value = 'source';
        renderTrinketPills();
        applyTrinketFilters();
      });
      return;
    }

    const fragment = document.createDocumentFragment();
    state.filteredTrinkets.forEach((tr) => {
      const tint = TRINKET_TINTS[tr.statCategory] || TRINKET_TINTS.Other;
      const slotIdx = state.loadoutSlots.indexOf(tr.id);
      const isEquipped = slotIdx !== -1;

      const card = document.createElement('article');
      card.className = `trinket-card ${isEquipped ? 'is-equipped' : ''}`;
      card.innerHTML = `
        <div class="trinket-card-top">
          <div class="trinket-icon-frame" style="--trinket-tint: ${tint.glow}; --trinket-border: ${tint.border};">
            <img src="${escapeHtml(tr.image)}" alt="${escapeHtml(tr.name)} trinket icon" width="48" height="48" loading="lazy" decoding="async">
          </div>
          <div class="trinket-title-col">
            <h3 class="trinket-name">${escapeHtml(tr.name)}</h3>
            <span class="trinket-cat-pill">${escapeHtml(tr.statCategory)}</span>
          </div>
        </div>
        <p class="trinket-effect">${escapeHtml(tr.effect)}</p>
        ${tr.toonBonus ? `<div class="trinket-bonus-box"><strong>Toon Synergy:</strong> ${escapeHtml(tr.toonBonus)}</div>` : ''}
        <div class="trinket-source-row">
          <span class="trinket-source-label">${escapeHtml(tr.sourceLabel)}</span>
          <div class="trinket-actions">
            <button type="button" class="equip-btn" data-equip-trinket="${escapeHtml(tr.id)}" aria-pressed="${isEquipped ? 'true' : 'false'}">
              ${isEquipped ? `Equipped (Slot ${slotIdx + 1})` : '+ Equip to Loadout'}
            </button>
            ${tr.toonId ? `<button type="button" class="inspect-link-btn" data-open-toon="${escapeHtml(tr.toonId)}" data-open-mode="twisted">View Twisted</button>` : ''}
          </div>
        </div>
      `;
      fragment.appendChild(card);
    });

    trinketGridEl.innerHTML = '';
    trinketGridEl.appendChild(fragment);
  }

  // ========================================================================
  // 4. SIDE-BY-SIDE COMPARISON & REAL STAT CALCULATOR (#1)
  // ========================================================================
  function computeBuildStats(toon, t1Id, t2Id) {
    const isOdd = state.compareFloor === 'odd';
    let moveStars = toon.stats.movementSpeed;
    let extStars = toon.stats.extractionSpeed;

    // Razzle & Dazzle odd/even swap
    if (toon.id === 'razzle-dazzle') {
      moveStars = isOdd ? 5 : 1;
      extStars = isOdd ? 1 : 5;
    }

    let walk = 2.5 * (moveStars + 3);
    let run = 2.5 * (moveStars + 7);
    let stamina = 75 + 25 * toon.stats.stamina;
    let stealth = baseStealthUnits(toon);
    let ext = EXT_BY_STAR[extStars] || 1.0;
    let scSize = 50 * toon.stats.skillCheck;
    let scChance = 25;
    let hearts = toon.hearts;

    // Character passive situational modifiers
    if (toon.id === 'looey') {
      const missing = Math.max(0, 3 - state.compareLooeyHearts);
      const mult = 1 + 0.2 * missing;
      walk *= mult;
      run *= mult;
    }
    if (toon.id === 'eclipse' && state.compareBlackout) {
      walk *= 1.2;
      run *= 1.2;
      stamina = Math.round(stamina * 1.6);
    }

    // Apply up to 2 distinct Trinkets (compounding percentages per wiki formula)
    const activeTrinkets = [...new Set([t1Id, t2Id].filter(Boolean))];
    activeTrinkets.forEach((tid) => {
      switch (tid) {
        case 'dog-plush': walk *= 1.10; break;
        case 'pink-bow': run *= 1.075; break;
        case 'speedy-shoes': walk *= 1.05; run *= 1.05; break;
        case 'clown-horn': if (isOdd) { walk *= 1.10; run *= 1.10; } break;
        case 'ribbon-spool': if (!isOdd) { walk *= 1.10; run *= 1.10; } break;
        case 'vanity-mirror': if (state.comparePanic) run *= 1.30; break;
        case 'alarm': if (state.comparePanic) { walk *= 1.25; run *= 1.25; } break;
        case 'brick': walk *= 0.90; run *= 0.90; break;
        case 'cooler': stamina += 50; walk *= 0.95; run *= 0.95; break;
        case 'speedometer': stamina += 15; break;
        case 'friendship-bracelet': stamina += 40; break;
        case 'diary': stealth *= 1.25; break;
        case 'scrapbook': stealth *= 0.95; break;
        case 'machine-manual': ext *= 1.05; break;
        case 'blue-bandana': ext *= 1.075; scChance -= 5; break;
        case 'thinking-cap': scSize += 40; break;
        case 'magnifying-glass': scSize *= 0.67; break;
        case 'participation-award': scChance += 25; scSize *= 0.90; break;
        case 'paint-bucket': scChance += 10; scSize *= 1.10; break;
        case 'soul-sword': if (toon.id === 'soulvester') hearts += 1; break;
        default: break;
      }
    });

    const machineSec = 45 / ext;
    return {
      hearts,
      walk: Number(walk.toFixed(2)),
      run: Number(run.toFixed(2)),
      stamina: Math.round(stamina),
      stealth: Number(stealth.toFixed(1)),
      ext: Number(ext.toFixed(2)),
      machineSec: Number(machineSec.toFixed(1)),
      scSize: Math.round(scSize),
      scChance: Math.max(0, Math.round(scChance))
    };
  }

  function renderCompareView() {
    if (!compareGridEl) return;
    const activeCols = state.compareCols.slice(0, state.compareCount);
    const results = activeCols.map((col) => {
      const toon = TOON_BY_ID.get(col.toonId) || PLAYABLE_TOONS[0];
      return { col, toon, calc: computeBuildStats(toon, col.t1, col.t2) };
    });

    const bestWalk = Math.max(...results.map((r) => r.calc.walk));
    const bestRun = Math.max(...results.map((r) => r.calc.run));
    const bestStam = Math.max(...results.map((r) => r.calc.stamina));
    const bestExt = Math.max(...results.map((r) => r.calc.ext));
    const bestScSize = Math.max(...results.map((r) => r.calc.scSize));

    const toonOpts = [...PLAYABLE_TOONS].sort((a, b) => a.name.localeCompare(b.name));
    const trinketOpts = [...TRINKETS].sort((a, b) => a.name.localeCompare(b.name));

    compareGridEl.innerHTML = results.map(({ col, toon, calc }, idx) => {
      const outspeedHtml = BENCHMARK_TWISTEDS.map((b) => {
        if (calc.walk >= b.speed) {
          return `<span class="outspeed-chip can-walk" title="Walk ${calc.walk} ≥ ${b.speed}">Outwalk ${b.name} (${b.speed})</span>`;
        }
        if (calc.run >= b.speed) {
          return `<span class="outspeed-chip can-run" title="Run ${calc.run} ≥ ${b.speed}">Outrun ${b.name} (${b.speed})</span>`;
        }
        return `<span class="outspeed-chip cannot" title="Run ${calc.run} < ${b.speed}">Slower than ${b.name} (${b.speed})</span>`;
      }).join('');

      return `
        <article class="compare-col">
          <div class="compare-col-head">
            <img src="${escapeHtml(toon.image)}" alt="${escapeHtml(toon.name)}" width="76" height="76">
            <div>
              <h3 style="font-family: var(--font-display); font-size: 1.3rem;">${escapeHtml(toon.name)}</h3>
              <div style="font-size: 0.82rem; color: var(--text-secondary);">
                ${formatHearts(calc.hearts)} (${calc.hearts} Hearts) · ${escapeHtml(toon.role)}
              </div>
              <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;">
                ${escapeHtml(toon.abilities.map((a) => a.name).join(' + '))}
              </div>
            </div>
          </div>

          <div class="compare-selects">
            <div class="field-group">
              <label for="cmpToon${idx}">Toon #${idx + 1}</label>
              <select id="cmpToon${idx}" class="control-select" data-cmp-idx="${idx}" data-cmp-field="toonId">
                ${toonOpts.map((t) => `<option value="${escapeHtml(t.id)}" ${t.id === toon.id ? 'selected' : ''}>${escapeHtml(t.name)} (${escapeHtml(t.role)})</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label for="cmpT1_${idx}">Trinket 1</label>
              <select id="cmpT1_${idx}" class="control-select" data-cmp-idx="${idx}" data-cmp-field="t1">
                <option value="">None</option>
                ${trinketOpts.map((tr) => `<option value="${escapeHtml(tr.id)}" ${tr.id === col.t1 ? 'selected' : ''}>${escapeHtml(tr.name)}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label for="cmpT2_${idx}">Trinket 2</label>
              <select id="cmpT2_${idx}" class="control-select" data-cmp-idx="${idx}" data-cmp-field="t2">
                <option value="">None</option>
                ${trinketOpts.map((tr) => `<option value="${escapeHtml(tr.id)}" ${tr.id === col.t2 ? 'selected' : ''}>${escapeHtml(tr.name)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="calc-metrics">
            <div class="calc-row ${calc.walk === bestWalk ? 'is-winner' : ''}">
              <span class="calc-label">Walk Speed</span>
              <span class="calc-val">${calc.walk} u/s</span>
            </div>
            <div class="calc-row ${calc.run === bestRun ? 'is-winner' : ''}">
              <span class="calc-label">Sprint Speed</span>
              <span class="calc-val">${calc.run} u/s</span>
            </div>
            <div class="calc-row ${calc.stamina === bestStam ? 'is-winner' : ''}">
              <span class="calc-label">Stamina Pool</span>
              <span class="calc-val">${calc.stamina}</span>
            </div>
            <div class="calc-row">
              <span class="calc-label">Stealth Value</span>
              <span class="calc-val">${calc.stealth} units</span>
            </div>
            <div class="calc-row ${calc.ext === bestExt ? 'is-winner' : ''}">
              <span class="calc-label">Extraction Rate</span>
              <span class="calc-val">${calc.ext} u/s (~${calc.machineSec}s)</span>
            </div>
            <div class="calc-row ${calc.scSize === bestScSize ? 'is-winner' : ''}">
              <span class="calc-label">Skill Check Window</span>
              <span class="calc-val">${calc.scSize} size · ${calc.scChance}%</span>
            </div>
          </div>

          <div class="outspeed-box">
            <span class="outspeed-title">Twisted Speed Matchup (Green = Outwalk · Blue = Outrun)</span>
            <div class="outspeed-chips">${outspeedHtml}</div>
          </div>
        </article>
      `;
    }).join('');

    if (toggleThirdCompareBtn) {
      toggleThirdCompareBtn.textContent = state.compareCount === 3 ? 'Show 2 Columns' : 'Add 3rd Toon';
    }
  }

  // ========================================================================
  // 5. 8-TOON ELEVATOR SQUAD BUILDER (#3)
  // ========================================================================
  function renderSquadBuilder() {
    if (!squadSlotsGridEl) return;
    const count = state.squad.length;
    if (squadStatusEl) squadStatusEl.textContent = `${count} / 8 Elevator Slots Filled`;

    // Render 8 slots
    const slotsHtml = Array.from({ length: 8 }, (_, idx) => {
      const tid = state.squad[idx];
      const toon = tid ? TOON_BY_ID.get(tid) : null;
      if (!toon) {
        return `
          <div class="squad-slot">
            <span style="font-size: 1.3rem; color: var(--text-muted);">+</span>
            <span class="squad-slot-meta">Slot ${idx + 1} Open</span>
          </div>
        `;
      }
      return `
        <div class="squad-slot is-filled">
          <button type="button" class="squad-slot-remove" data-squad-remove="${idx}" aria-label="Remove ${escapeHtml(toon.name)} from slot ${idx + 1}">×</button>
          <img src="${escapeHtml(toon.image)}" alt="${escapeHtml(toon.name)}" width="62" height="62">
          <span class="squad-slot-name">${escapeHtml(toon.name)}</span>
          <span class="squad-slot-meta">${escapeHtml(toon.role)} · ${baseStealthUnits(toon)} STL</span>
        </div>
      `;
    }).join('');
    squadSlotsGridEl.innerHTML = slotsHtml;

    // Render Picker
    if (squadPickerGridEl) {
      const q = state.squadSearch.trim().toLowerCase();
      const picks = [...PLAYABLE_TOONS]
        .filter((c) => !q || `${c.name} ${c.role} ${c.category}`.toLowerCase().includes(q))
        .sort((a, b) => a.name.localeCompare(b.name));

      squadPickerGridEl.innerHTML = picks.map((c) => `
        <button type="button" class="squad-pick-btn" data-squad-add="${escapeHtml(c.id)}" ${count >= 8 ? 'disabled' : ''}>
          <img src="${escapeHtml(c.image)}" alt="" width="26" height="26" loading="lazy">
          <span>${escapeHtml(c.name)}</span>
        </button>
      `).join('');
    }

    // Analytics
    const members = state.squad.map((id) => TOON_BY_ID.get(id)).filter(Boolean);
    const roleCounts = { Distractor: 0, Extractor: 0, Healer: 0, Support: 0, Survivalist: 0 };
    members.forEach((m) => {
      if (roleCounts[m.role] !== undefined) roleCounts[m.role]++;
    });

    if (squadRolesEl) {
      squadRolesEl.innerHTML = Object.entries(roleCounts)
        .map(([r, n]) => `<span class="role-stat-pill">${r}: ${n}</span>`)
        .join('');
    }

    // Aggro Ladder (Lowest Stealth draws Twisted aggro first!)
    const sortedAggro = [...members].sort((a, b) => baseStealthUnits(a) - baseStealthUnits(b) || a.name.localeCompare(b.name));
    if (squadAggroLadderEl) {
      if (sortedAggro.length === 0) {
        squadAggroLadderEl.innerHTML = '<p style="font-size:0.86rem; color: var(--text-muted);">Add Toons to see Stealth aggro order.</p>';
      } else {
        const minStealth = baseStealthUnits(sortedAggro[0]);
        squadAggroLadderEl.innerHTML = sortedAggro.map((m, i) => {
          const stl = baseStealthUnits(m);
          const isLowest = stl === minStealth;
          return `
            <div class="aggro-row ${isLowest ? 'is-aggro-magnet' : ''}">
              <span><strong>#${i + 1} ${escapeHtml(m.name)}</strong> <small style="color:var(--text-muted);">(${escapeHtml(m.role)})</small></span>
              <span><strong>${stl}</strong> Stealth ${isLowest ? '· Aggro 1st' : ''}</span>
            </div>
          `;
        }).join('');
      }
    }

    // Smart Squad Alerts & Synergies
    if (squadAlertsEl) {
      const alerts = [];
      if (members.length === 0) {
        alerts.push('<div class="squad-alert">Add up to 8 Toons or pick a preset to analyze role balance and Stealth order.</div>');
      } else {
        if (roleCounts.Distractor === 0) {
          alerts.push('<div class="squad-alert is-warn">⚠ <strong>No Dedicated Distractor:</strong> Consider adding Pebble, Goob, Looey, Blot, or Flutter to kite high-floor Twisteds.</div>');
        } else {
          alerts.push(`<div class="squad-alert is-good">✓ <strong>Distractor Ready:</strong> ${roleCounts.Distractor} Distractor(s) in the elevator.</div>`);
        }
        if (roleCounts.Healer === 0) {
          alerts.push('<div class="squad-alert is-warn">⚠ <strong>No Dedicated Healer:</strong> Consider Sprout, Cosmo, or Ginger for deep runs.</div>');
        }
        // Check if lowest Stealth is NOT a Distractor
        const lowest = sortedAggro[0];
        if (lowest && lowest.role !== 'Distractor' && roleCounts.Distractor > 0) {
          const distMin = Math.min(...members.filter((m) => m.role === 'Distractor').map(baseStealthUnits));
          if (baseStealthUnits(lowest) < distMin) {
            alerts.push(`<div class="squad-alert is-warn">⚠ <strong>Stealth Conflict!</strong> ${escapeHtml(lowest.name)} (${baseStealthUnits(lowest)} Stealth) has LOWER Stealth than your Distractor (${distMin} Stealth), so Twisteds will peel off onto ${escapeHtml(lowest.name)}!</div>`);
          }
        }
        // Duplicate scaling warnings
        const countOf = (id) => members.filter((m) => m.id === id).length;
        if (countOf('sprout') > 1) alerts.push(`<div class="squad-alert is-warn">⚠ <strong>${countOf('sprout')}× Sprout:</strong> Multiple Sprouts increase Baked Sweets Tape cost!</div>`);
        if (countOf('ginger') > 1) alerts.push(`<div class="squad-alert is-warn">⚠ <strong>${countOf('ginger')}× Ginger:</strong> Each extra Ginger adds +50 Tapes and +30s cooldown to Baked with Care!</div>`);
        if (countOf('blot') > 1) alerts.push(`<div class="squad-alert is-warn">⚠ <strong>${countOf('blot')}× Blot:</strong> Each extra Blot adds +10 Tapes to Blot Jr. decoys!</div>`);
        if (countOf('boxten') > 0) {
          const windUp = ((Math.pow(1.06, members.length) - 1) * 100).toFixed(1);
          alerts.push(`<div class="squad-alert is-good">★ <strong>Boxten Wind-Up Active:</strong> With ${members.length} living Toons, Boxten gains ~+${windUp}% compounded Extraction Speed!</div>`);
        }
        alerts.push(`<div class="squad-alert"><strong>Team Scaling:</strong> Friendship Bracelet gives <strong>+${members.length * 5} Max Stamina</strong> in this ${members.length}-Toon squad.</div>`);
      }
      squadAlertsEl.innerHTML = alerts.join('');
    }
  }

  // ========================================================================
  // 6. ITEMS, FLOOR CARDS & STATUS EFFECTS REFERENCE HUB (#5)
  // ========================================================================
  function renderReferenceHub() {
    if (!refGridEl) return;
    const q = state.refQuery.trim().toLowerCase();

    if (state.refType === 'items') {
      const list = REF.items.filter((it) => !q || `${it.name} ${it.rarity} ${it.category} ${it.effect} ${it.candy ? 'candy' : ''} ${it.labItem ? 'lab' : ''}`.toLowerCase().includes(q));
      if (refStatusEl) refStatusEl.textContent = `Showing ${list.length} of ${REF.items.length} Items`;
      if (list.length === 0) {
        refGridEl.innerHTML = '<div class="empty-state"><h3>No matching Items</h3><p>Try a different keyword.</p></div>';
        return;
      }
      const rarityClsMap = { 'Ultra Rare': 'rarity-ultra', 'Very Rare': 'rarity-very', Rare: 'rarity-rare-item', Uncommon: 'rarity-uncommon-item', Common: 'rarity-common-item' };
      refGridEl.innerHTML = list.map((it) => `
        <article class="ref-card">
          <div class="ref-card-head">
            <div class="item-icon-box">
              ${it.image ? `<img src="${escapeHtml(it.image)}" alt="${escapeHtml(it.name)}" width="46" height="46" loading="lazy">` : `<span aria-hidden="true">${it.iconEmoji || '★'}</span>`}
            </div>
            <div>
              <h3 class="trinket-name">${escapeHtml(it.name)}</h3>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                <span class="type-badge ${rarityClsMap[it.rarity] || 'badge-common'}">${escapeHtml(it.rarity)}</span>
                <span class="trinket-cat-pill">${escapeHtml(it.category)}</span>
                ${it.candy ? '<span class="trinket-cat-pill" style="color:#fbcfe8;">Candy</span>' : ''}
              </div>
            </div>
          </div>
          <p class="trinket-effect">${escapeHtml(it.effect)}</p>
          <div class="ref-meta-strip">
            <span>${it.dandyTapes ? `Dandy's Shop: ${it.dandyTapes} Tapes` : 'Special / Drop Only'}</span>
            ${it.dessaTapes ? `<span>· Labs: ${it.dessaTapes} Tapes</span>` : ''}
            ${it.preGameIchor ? `<span>· Pre-Run: ${it.preGameIchor} Ichor</span>` : ''}
          </div>
        </article>
      `).join('');
    } else if (state.refType === 'cards') {
      const list = REF.cards.filter((c) => !q || `${c.name} ${c.pool} ${c.priority} ${c.effect}`.toLowerCase().includes(q));
      if (refStatusEl) refStatusEl.textContent = `Showing ${list.length} of ${REF.cards.length} Floor Cards`;
      if (list.length === 0) {
        refGridEl.innerHTML = '<div class="empty-state"><h3>No matching Floor Cards</h3><p>Try a different keyword.</p></div>';
        return;
      }
      refGridEl.innerHTML = list.map((c) => `
        <article class="ref-card ${c.id === 'times-up' ? 'is-times-up' : ''}">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
            <h3 class="trinket-name">${escapeHtml(c.name)}</h3>
            <span class="type-badge ${c.priority === 'Challenge' ? 'badge-lethal' : c.priority === 'High' ? 'badge-main' : c.priority === 'Lab Card' ? 'badge-rare' : 'badge-regular'}">${escapeHtml(c.priority)}</span>
          </div>
          <p class="trinket-effect">${escapeHtml(c.effect)}</p>
          <div class="ref-meta-strip"><span>Pool: ${escapeHtml(c.pool)}</span></div>
        </article>
      `).join('');
    } else {
      const list = REF.statusEffects.filter((s) => !q || `${s.name} ${s.kind} ${s.tiers} ${s.sources} ${s.detail}`.toLowerCase().includes(q));
      if (refStatusEl) refStatusEl.textContent = `Showing ${list.length} of ${REF.statusEffects.length} Status Effects`;
      if (list.length === 0) {
        refGridEl.innerHTML = '<div class="empty-state"><h3>No matching Status Effects</h3><p>Try Slow, Tired, Confused, Ignited…</p></div>';
        return;
      }
      refGridEl.innerHTML = list.map((s) => `
        <article class="ref-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <h3 class="trinket-name">${escapeHtml(s.name)}</h3>
            <span class="type-badge ${s.kind === 'Debuff' ? 'badge-lethal' : 'badge-uncommon'}">${escapeHtml(s.kind)}</span>
          </div>
          <div class="status-tiers" style="--status-color: ${escapeHtml(s.color)};">${escapeHtml(s.tiers)}</div>
          <p class="trinket-effect">${escapeHtml(s.detail)}</p>
          <div class="ref-meta-strip"><span><strong>Sources:</strong> ${escapeHtml(s.sources)}</span></div>
        </article>
      `).join('');
    }
  }

  // ========================================================================
  // 7. CHARACTER / TWISTED / MASTERY DOSSIER <dialog> (#4)
  // ========================================================================
  function updateDialogModeTabs() {
    dialogModeTabs.forEach((tab) => {
      const sel = tab.dataset.dialogMode === state.dialogMode;
      tab.setAttribute('aria-selected', sel ? 'true' : 'false');
      tab.tabIndex = sel ? 0 : -1;
    });
  }

  function getSkinInfo(char, skinName) {
    const mData = MASTERY[char.id];
    const skins = mData?.skins || ['Default'];
    const resolvedName = skins.includes(skinName) ? skinName : 'Default';
    const isDefault = resolvedName === 'Default';
    const lower = resolvedName.toLowerCase();
    const isVintage = lower.includes('vintage');
    const isSpecial = !isVintage && (
      lower.includes('star-time') ||
      lower.includes('rainbow') ||
      lower.includes('golden') ||
      lower.includes('show-time') ||
      lower.includes('snow-time') ||
      lower.includes('spring-time') ||
      lower.includes('spooky-time') ||
      lower.includes('sleigh-time') ||
      lower.includes('bear')
    );
    const localImg = isDefault ? char.image : (mData?.skinImages?.[resolvedName] || null);
    const tag = isDefault
      ? 'Default'
      : isVintage
        ? 'Mastery Reward'
        : isSpecial
          ? 'Special / Event'
          : 'Store / Event';
    return {
      name: resolvedName,
      image: localImg,
      hasImage: Boolean(localImg),
      isDefault,
      isVintage,
      isSpecial,
      tag,
      index: skins.indexOf(resolvedName),
      total: skins.length
    };
  }

  function getActiveSkinName(charId) {
    return state.activeSkinByToon[charId] || 'Default';
  }

  function updateDialogSkinPreview(charId, skinName) {
    const char = TOON_BY_ID.get(charId);
    if (!char || !dialogBodyEl) return;
    const info = getSkinInfo(char, skinName);
    state.activeSkinByToon[char.id] = info.name;

    const stage = dialogBodyEl.querySelector('.dialog-portrait-stage[data-skin-stage]');
    const img = stage?.querySelector('img[data-skin-preview-img]');
    const overlay = stage?.querySelector('[data-skin-status-badge]');
    const nameEl = dialogBodyEl.querySelector('[data-skin-preview-name]');
    const metaEl = dialogBodyEl.querySelector('[data-skin-preview-meta]');

    if (img) {
      const targetSrc = info.hasImage ? info.image : char.image;
      img.src = targetSrc;
      img.alt = info.hasImage
        ? `${char.name} — ${info.name} skin render`
        : `${char.name} default render (preview for ${info.name} not yet available)`;
    }
    if (stage) {
      stage.classList.toggle('is-skin-missing', !info.hasImage && !info.isVintage);
      stage.classList.toggle('is-vintage-fallback', !info.hasImage && info.isVintage);
    }
    if (overlay) {
      if (info.hasImage) {
        overlay.hidden = true;
        overlay.textContent = '';
      } else if (info.isVintage) {
        overlay.hidden = false;
        overlay.textContent = 'Simulated Vintage Preview';
      } else {
        overlay.hidden = false;
        overlay.textContent = 'Official render coming soon';
      }
    }
    if (nameEl) nameEl.textContent = info.name;
    if (metaEl) metaEl.textContent = `${info.tag} · ${info.index + 1} / ${info.total}`;

    dialogBodyEl.querySelectorAll('button[data-preview-skin]').forEach((btn) => {
      const active = btn.dataset.previewSkin === info.name;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });
  }

  function populateDialog(charId, mode = 'normal') {
    const char = TOON_BY_ID.get(charId);
    const twisted = TWISTED_BY_TOON_ID.get(charId);
    if (!char || !dialogEl) return;

    state.activeDialogId = char.id;
    state.dialogMode = mode === 'twisted' && twisted ? 'twisted' : mode === 'mastery' ? 'mastery' : 'normal';
    updateDialogModeTabs();

    const isTwisted = state.dialogMode === 'twisted';
    const isMastery = state.dialogMode === 'mastery';
    const isMain = char.category === 'Main' || char.category === 'Event Main';
    const linkedTrinket = twisted ? TRINKET_BY_ID.get(twisted.trinketId) : null;

    dialogEl.classList.toggle('is-main-dialog', !isTwisted && isMain);
    dialogEl.classList.toggle('is-twisted-dialog', isTwisted);

    if (isMastery) {
      const mData = MASTERY[char.id];
      const badge = getBadgeInfo(char);
      dialogTitleEl.textContent = `${char.name} — Mastery & Skins`;
      dialogBadgeEl.className = `type-badge ${badge.cls}`;
      dialogBadgeEl.textContent = badge.text;

      const savedChecks = Array.isArray(state.masteryChecks[char.id]) ? state.masteryChecks[char.id] : [];
      const quests = mData?.quests || [];
      const skins = mData?.skins || ['Default'];
      const doneCount = quests.filter((_, i) => savedChecks.includes(i)).length;
      const pct = quests.length ? Math.round((doneCount / quests.length) * 100) : 0;
      const activeSkin = getSkinInfo(char, getActiveSkinName(char.id));
      const previewCount = skins.filter((sk) => getSkinInfo(char, sk).hasImage).length;

      const questsHtml = quests.length > 0
        ? `
          <div style="display:flex; justify-content:space-between; font-size:0.86rem; margin-bottom:6px; color:var(--text-secondary);">
            <span>${doneCount} / ${quests.length} Mastery Quests Checked (saved locally)</span>
            <strong style="color:${doneCount === 6 ? '#6ee7b7' : 'var(--accent-gold)'};">${doneCount === 6 ? '★ Vintage Skin Unlocked!' : `${pct}%`}</strong>
          </div>
          <div class="mastery-progress-bar"><div class="mastery-progress-fill" style="width:${pct}%"></div></div>
          <ul class="mastery-checklist">
            ${quests.map((q, i) => `
              <li>
                <label class="mastery-check-item">
                  <input type="checkbox" data-mastery-char="${escapeHtml(char.id)}" data-mastery-idx="${i}" ${savedChecks.includes(i) ? 'checked' : ''}>
                  <span>${escapeHtml(q)}</span>
                </label>
              </li>
            `).join('')}
          </ul>
        `
        : `<p class="dialog-description">${escapeHtml(char.name)} is a Developer / Lethal NPC Toon and does not have standard player Mastery Quests.</p>`;

      const skinsHtml = skins.map((sk) => {
        const info = getSkinInfo(char, sk);
        const cls = [
          info.isVintage ? 'is-vintage' : info.isSpecial ? 'is-special' : '',
          info.name === activeSkin.name ? 'is-active' : '',
          info.hasImage ? 'has-preview' : 'is-no-preview'
        ].filter(Boolean).join(' ');
        const thumbHtml = info.hasImage
          ? `<img class="skin-chip-thumb" src="${escapeHtml(info.image)}" alt="" width="28" height="28" loading="lazy">`
          : `<span class="skin-chip-dot" aria-hidden="true"></span>`;
        const titleAttr = info.hasImage ? `Preview ${sk}` : `${sk} (official render coming soon)`;
        return `
          <button type="button" class="skin-chip ${cls}" data-preview-skin="${escapeHtml(sk)}" aria-pressed="${info.name === activeSkin.name ? 'true' : 'false'}" title="${escapeHtml(titleAttr)}">
            ${thumbHtml}
            <span class="skin-chip-label">${escapeHtml(sk)}</span>
          </button>
        `;
      }).join('');

      const stageClasses = [
        'dialog-portrait-stage',
        'is-skin-stage',
        !activeSkin.hasImage && !activeSkin.isVintage ? 'is-skin-missing' : '',
        !activeSkin.hasImage && activeSkin.isVintage ? 'is-vintage-fallback' : ''
      ].filter(Boolean).join(' ');

      const statusText = activeSkin.hasImage
        ? ''
        : activeSkin.isVintage
          ? 'Simulated Vintage Preview'
          : 'Official render coming soon';

      dialogBodyEl.innerHTML = `
        <div class="dialog-portrait-col">
          <figure class="skin-preview-figure">
            <div class="${stageClasses}" data-skin-stage style="--dialog-glow-a: ${escapeHtml(char.accent[0])}44;">
              <img data-skin-preview-img src="${escapeHtml(activeSkin.hasImage ? activeSkin.image : char.image)}" alt="${escapeHtml(char.name)} — ${escapeHtml(activeSkin.name)} skin render" width="250" height="250">
              <span class="skin-status-badge" data-skin-status-badge ${activeSkin.hasImage ? 'hidden' : ''}>${escapeHtml(statusText)}</span>
            </div>
            ${skins.length > 1 ? `
              <figcaption class="skin-preview-bar">
                <button type="button" class="skin-step-btn" data-skin-step="-1" aria-label="Previous skin">‹</button>
                <div class="skin-preview-caption" aria-live="polite">
                  <strong class="skin-preview-name" data-skin-preview-name>${escapeHtml(activeSkin.name)}</strong>
                  <span class="skin-preview-meta" data-skin-preview-meta>${escapeHtml(activeSkin.tag)} · ${activeSkin.index + 1} / ${activeSkin.total}</span>
                </div>
                <button type="button" class="skin-step-btn" data-skin-step="1" aria-label="Next skin">›</button>
              </figcaption>
            ` : ''}
          </figure>
          <div class="fact-list">
            <div class="fact-item">
              <span class="fact-label">Mastery Reward</span>
              <span class="fact-value">${quests.length ? 'Vintage Skin' : 'N/A (NPC)'}</span>
            </div>
            <div class="fact-item">
              <span class="fact-label">Skin Previews</span>
              <span class="fact-value">${previewCount} / ${skins.length} Renders</span>
            </div>
          </div>
        </div>
        <div class="dialog-info-col">
          <section class="dialog-block">
            <h2>Official Skins (${skins.length}) <span>Click any skin to preview</span></h2>
            <div class="skins-chip-list" role="group" aria-label="${escapeHtml(char.name)} skins">${skinsHtml}</div>
          </section>
          <section class="dialog-block">
            <h2>Official Mastery Quests</h2>
            ${questsHtml}
          </section>
        </div>
      `;
    } else if (isTwisted && twisted) {
      dialogTitleEl.textContent = twisted.name;
      dialogBadgeEl.className = `type-badge ${getRarityBadge(twisted.rarity)}`;
      dialogBadgeEl.textContent = `${twisted.rarity} Twisted`;

      const speedSummary = twisted.chaseSpeed > 0
        ? `Walk ${twisted.walkSpeed} / Chase ${twisted.chaseSpeed}`
        : 'Stationary';

      dialogBodyEl.innerHTML = `
        <div class="dialog-portrait-col">
          <div class="dialog-portrait-stage">
            <img src="${escapeHtml(twisted.image)}" alt="${escapeHtml(twisted.name)} official render" width="250" height="250">
          </div>
          <div class="fact-list">
            <div class="fact-item"><span class="fact-label">Threat Rarity</span><span class="fact-value">${escapeHtml(twisted.rarity)}</span></div>
            <div class="fact-item"><span class="fact-label">Speed</span><span class="fact-value">${escapeHtml(speedSummary)}</span></div>
            <div class="fact-item"><span class="fact-label">Attention Span</span><span class="fact-value">${escapeHtml(twisted.attentionSpan)}</span></div>
            <div class="fact-item"><span class="fact-label">Archetype</span><span class="fact-value">${escapeHtml(twisted.movementType)}</span></div>
            <div class="fact-item" style="grid-column: 1 / -1;"><span class="fact-label">Detection Range</span><span class="fact-value">${escapeHtml(twisted.detectionSummary)}</span></div>
          </div>
        </div>

        <div class="dialog-info-col">
          <section class="dialog-block">
            <h2>Twisted Behavior &amp; Mechanic</h2>
            <p class="dialog-description">${escapeHtml(twisted.mechanic)}</p>
          </section>
          <section class="dialog-block">
            <h2>Survival &amp; Counterplay</h2>
            <div class="counterplay-box">${escapeHtml(twisted.counterplay)}</div>
          </section>
          ${linkedTrinket ? `
            <section class="dialog-block">
              <h2>100% Research Trinket Reward</h2>
              <div class="dossier-trinket-card">
                <img src="${escapeHtml(linkedTrinket.image)}" alt="${escapeHtml(linkedTrinket.name)}" width="56" height="56">
                <div class="dossier-trinket-info">
                  <div class="dossier-trinket-title">${escapeHtml(linkedTrinket.name)} <span class="trinket-cat-pill">${escapeHtml(linkedTrinket.statCategory)}</span></div>
                  <p class="dossier-trinket-desc">${escapeHtml(linkedTrinket.effect)}</p>
                  ${linkedTrinket.toonBonus ? `<p class="dossier-trinket-desc" style="color: #6ee7b7;"><strong>Bonus:</strong> ${escapeHtml(linkedTrinket.toonBonus)}</p>` : ''}
                  <div style="margin-top: 6px; display: flex; gap: 8px; flex-wrap: wrap;">
                    <button type="button" class="btn btn-sm btn-secondary" data-jump-trinket="${escapeHtml(linkedTrinket.id)}">Equip in Loadout Tester →</button>
                  </div>
                </div>
              </div>
            </section>
          ` : ''}
        </div>
      `;
    } else {
      const badge = getBadgeInfo(char);
      const starsTotal = totalStars(char);

      dialogTitleEl.textContent = char.fullName !== char.name ? `${char.name} (${char.fullName})` : char.name;
      dialogBadgeEl.className = `type-badge ${badge.cls}`;
      dialogBadgeEl.textContent = badge.text;

      const statRowsHtml = STAT_META.map((m) => {
        const val = char.stats[m.key];
        const pips = Array.from({ length: 5 }, (_, i) => `<span class="stat-pip ${i < val ? 'is-filled' : ''}" aria-hidden="true"></span>`).join('');
        const rowCls = val === 5 ? 'is-five-star' : val === 1 ? 'is-one-star' : '';
        return `
          <div class="stat-row ${rowCls}">
            <span class="stat-row-name">${escapeHtml(m.label)}</span>
            <div class="stat-bar-track" role="img" aria-label="${m.label}: ${val} out of 5 stars">${pips}</div>
            <span class="stat-row-stars">${val} / 5 ★</span>
          </div>
        `;
      }).join('');

      const abilitiesHtml = char.abilities.map((ab) => `
        <div class="ability-card">
          <div class="ability-card-head">
            <span class="ability-name">${escapeHtml(ab.name)}</span>
            <span class="ability-kind ${ab.type === 'Active' ? 'is-active' : 'is-passive'}">${escapeHtml(ab.type)}</span>
            ${ab.cooldown ? `<span class="ability-cd">Cooldown: ${escapeHtml(ab.cooldown)}</span>` : ''}
          </div>
          <p class="ability-desc">${escapeHtml(ab.detail)}</p>
        </div>
      `).join('');

      const reqHtml = char.requirements.map((r) => `<li><span class="req-bullet" aria-hidden="true"></span><span>${escapeHtml(r)}</span></li>`).join('');
      const activeProfileSkin = getSkinInfo(char, getActiveSkinName(char.id));
      const profilePortraitImg = activeProfileSkin.hasImage ? activeProfileSkin.image : char.image;
      const profileHasSkins = (MASTERY[char.id]?.skins?.length || 0) > 1;

      dialogBodyEl.innerHTML = `
        <div class="dialog-portrait-col">
          <div class="dialog-portrait-stage" style="--dialog-glow-a: ${escapeHtml(char.accent[0])}44;">
            <img src="${escapeHtml(profilePortraitImg)}" alt="${escapeHtml(char.name)}${activeProfileSkin.isDefault ? ' official render' : ` — ${escapeHtml(activeProfileSkin.name)} skin render`}" width="250" height="250">
          </div>
          ${profileHasSkins ? `
            <div class="profile-skin-shortcut">
              <span class="profile-skin-current">${activeProfileSkin.isDefault ? `${char.skinsCount} Skins Available` : `Skin: ${escapeHtml(activeProfileSkin.name)}`}</span>
              <button type="button" class="btn btn-sm btn-secondary" data-dialog-mode="mastery">Preview Skins →</button>
            </div>
          ` : ''}
          ${char.quote ? `<blockquote class="dialog-quote">“${escapeHtml(char.quote)}”</blockquote>` : ''}
          <div class="fact-list">
            <div class="fact-item"><span class="fact-label">Hearts</span><span class="fact-value">${formatHearts(char.hearts)} (${char.hearts})</span></div>
            <div class="fact-item"><span class="fact-label">Total Stars</span><span class="fact-value">${starsTotal} ★</span></div>
            <div class="fact-item"><span class="fact-label">Species / Theme</span><span class="fact-value">${escapeHtml(char.species)}</span></div>
            <div class="fact-item"><span class="fact-label">Role</span><span class="fact-value">${escapeHtml(char.role)}${char.secondaryRole ? ` / ${escapeHtml(char.secondaryRole)}` : ''}</span></div>
            <div class="fact-item"><span class="fact-label">Lore ID</span><span class="fact-value">${escapeHtml(char.designation || 'Unassigned')}</span></div>
            <div class="fact-item"><span class="fact-label">Pronouns</span><span class="fact-value">${escapeHtml(char.pronouns)}</span></div>
            <div class="fact-item"><span class="fact-label">Released</span><span class="fact-value">${escapeHtml(formatDate(char.releaseDate))}</span></div>
            <div class="fact-item"><span class="fact-label">Skins</span><span class="fact-value">${char.skinsCount} Available</span></div>
          </div>
        </div>

        <div class="dialog-info-col">
          <section class="dialog-block">
            <h2>Character Overview</h2>
            <p class="dialog-description">${escapeHtml(char.description)}</p>
          </section>
          <section class="dialog-block">
            <h2>Base Stats <span>${starsTotal} Total Stars</span></h2>
            <div class="stat-rows">${statRowsHtml}</div>
            ${char.statNotes ? `<p class="stat-note-box"><strong>Special Mechanic:</strong> ${escapeHtml(char.statNotes)}</p>` : ''}
          </section>
          <section class="dialog-block">
            <h2>${char.abilities.length > 1 ? 'Abilities (Active + Passive)' : 'Ability'}</h2>
            <div class="ability-stack">${abilitiesHtml}</div>
          </section>
          <section class="dialog-block">
            <h2>How to Unlock</h2>
            <ul class="req-list">${reqHtml}</ul>
          </section>
          ${linkedTrinket ? `
            <section class="dialog-block">
              <h2>Twisted Research Trinket</h2>
              <div class="dossier-trinket-card">
                <img src="${escapeHtml(linkedTrinket.image)}" alt="${escapeHtml(linkedTrinket.name)}" width="56" height="56">
                <div class="dossier-trinket-info">
                  <div class="dossier-trinket-title">${escapeHtml(linkedTrinket.name)}</div>
                  <p class="dossier-trinket-desc">${escapeHtml(linkedTrinket.effect)}</p>
                  <div style="margin-top: 6px; display: flex; gap: 8px; flex-wrap: wrap;">
                    <button type="button" class="btn btn-sm btn-crimson" data-dialog-mode="twisted">Inspect ${escapeHtml(twisted.name)}</button>
                    <button type="button" class="btn btn-sm btn-secondary" data-dialog-mode="mastery">Mastery &amp; Skins</button>
                  </div>
                </div>
              </div>
            </section>
          ` : ''}
        </div>
      `;
    }

    const navIds = state.activeHub === 'twisteds' && state.filteredTwisteds.some((t) => t.toonId === char.id)
      ? state.filteredTwisteds.map((t) => t.toonId)
      : state.filteredToons.some((c) => c.id === char.id)
        ? state.filteredToons.map((c) => c.id)
        : TOONS.map((c) => c.id);

    const idx = navIds.indexOf(char.id);
    const prevId = navIds[(idx - 1 + navIds.length) % navIds.length];
    const nextId = navIds[(idx + 1) % navIds.length];
    const prevToon = TOON_BY_ID.get(prevId);
    const nextToon = TOON_BY_ID.get(nextId);

    if (dialogPrevBtn && prevToon) {
      dialogPrevBtn.setAttribute('aria-label', `Previous character: ${prevToon.name}`);
      dialogPrevBtn.dataset.targetId = prevId;
    }
    if (dialogNextBtn && nextToon) {
      dialogNextBtn.setAttribute('aria-label', `Next character: ${nextToon.name}`);
      dialogNextBtn.dataset.targetId = nextId;
    }
  }

  function openDossier(charId, mode = 'normal') {
    if (!TOON_BY_ID.has(charId) || !dialogEl) return;
    populateDialog(charId, mode);
    if (!dialogEl.open) {
      dialogEl.removeAttribute('data-closing');
      dialogEl.showModal();
    }
    dialogBodyEl.scrollTop = 0;
  }

  // ========================================================================
  // 7.5 MACHINES VISUAL GUIDE & LIVE SIMULATOR
  // ========================================================================
  const SIM_GREAT_VAL = [0, 1.0, 1.5, 2.0, 2.5, 3.0];

  function renderMachinePills() {
    if (!machinePillsEl) return;
    machinePillsEl.innerHTML = MACHINES.map((m) => {
      const active = state.activeMachineId === m.id;
      return `
        <button type="button" class="filter-pill" data-machine-id="${escapeHtml(m.id)}" aria-pressed="${active ? 'true' : 'false'}">
          <span>${escapeHtml(m.shortName)}</span>
        </button>
      `;
    }).join('');
  }

  function renderMachineSchematicSVG(machine, viewState) {
    const isIdle = viewState === 'idle';
    const isExt = viewState === 'extracting';
    const isDone = viewState === 'completed';
    const lampColor = isDone ? '#4ade80' : isExt ? '#fbbf24' : '#ef4444';
    const lampGlow = isDone ? 'rgba(74,222,128,0.55)' : isExt ? 'rgba(251,191,36,0.5)' : 'rgba(239,68,68,0.45)';
    const ichorH = isDone ? 104 : isExt ? 62 : 12;
    const ichorY = 176 - ichorH;
    const pulseCls = isExt ? 'machine-svg-pulse' : '';

    if (viewState === 'hud') {
      if (machine.simulatorType === 'circle') {
        return `
          <svg viewBox="0 0 380 240" role="img" aria-label="Circle Machine HUD diagram">
            <rect x="10" y="10" width="360" height="220" rx="14" fill="#0d101b" stroke="#2a314c" stroke-width="2"/>
            <text x="190" y="34" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">CIRCLE MACHINE SKILL CHECK HUD</text>
            <circle cx="190" cy="126" r="72" fill="#272b3b" stroke="#475569" stroke-width="3"/>
            <circle cx="190" cy="126" r="46" fill="none" stroke="#cbd5e1" stroke-width="18"/>
            <circle cx="190" cy="126" r="34" fill="none" stroke="#facc15" stroke-width="10"/>
            <circle cx="190" cy="126" r="24" fill="#181b28"/>
            <circle cx="190" cy="126" r="59" fill="none" stroke="#ef4444" stroke-width="4" stroke-dasharray="8 4" class="machine-svg-pulse"/>
            <text x="190" y="130" text-anchor="middle" fill="#f87171" font-size="10" font-weight="700">MISS</text>
            <line x1="236" y1="90" x2="292" y2="70" stroke="#cbd5e1" stroke-width="1.5"/>
            <text x="296" y="73" fill="#e2e8f0" font-size="10" font-weight="700">Good (Grey)</text>
            <line x1="220" y1="126" x2="292" y2="126" stroke="#facc15" stroke-width="1.5"/>
            <text x="296" y="129" fill="#fde047" font-size="10" font-weight="700">Great (Gold)</text>
            <line x1="136" y1="96" x2="88" y2="78" stroke="#ef4444" stroke-width="1.5"/>
            <text x="20" y="81" fill="#fca5a5" font-size="10" font-weight="700">Shrinking Ring</text>
          </svg>
        `;
      }
      if (machine.simulatorType === 'treadmill') {
        return `
          <svg viewBox="0 0 380 240" role="img" aria-label="Treadmill Machine HUD diagram">
            <rect x="10" y="10" width="360" height="220" rx="14" fill="#0d101b" stroke="#2a314c" stroke-width="2"/>
            <text x="190" y="34" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">TREADMILL SWEAT DROPLET HUD</text>
            <path d="M190 54 C190 54 146 112 146 144 C146 168 166 186 190 186 C214 186 234 168 234 144 C234 112 190 54 190 54 Z" fill="#0f293a" stroke="#38bdf8" stroke-width="3"/>
            <path d="M150 156 C155 174 171 184 190 184 C209 184 225 174 230 156 Z" fill="#38bdf8"/>
            <path d="M152 132 L228 132 L230 152 L150 152 Z" fill="#0284c7"/>
            <line x1="158" y1="132" x2="222" y2="132" stroke="#0b0c14" stroke-width="2"/>
            <line x1="168" y1="108" x2="212" y2="108" stroke="#0b0c14" stroke-width="2"/>
            <text x="190" y="210" text-anchor="middle" fill="#fde047" font-size="12" font-weight="700">TIMER: 5.0s · SPAM 4–8 CLICKS!</text>
            <text x="26" y="128" fill="#a7f3d0" font-size="10" font-weight="700">Hold Shift:</text>
            <text x="26" y="142" fill="#94a3b8" font-size="10">Sprint on belt</text>
            <text x="256" y="128" fill="#fca5a5" font-size="10" font-weight="700">Fail Penalty:</text>
            <text x="256" y="142" fill="#94a3b8" font-size="10">-70%/-80% Speed</text>
          </svg>
        `;
      }
      if (machine.simulatorType === 'arcade') {
        return `
          <svg viewBox="0 0 380 240" role="img" aria-label="Swimmy Barnaby Arcade HUD diagram">
            <rect x="18" y="14" width="344" height="212" rx="16" fill="#071f0e" stroke="#4ade80" stroke-width="3"/>
            <text x="190" y="38" text-anchor="middle" fill="#86efac" font-size="12" font-weight="700">SWIMMY BARNABY CRT MINIGAME</text>
            <rect x="210" y="48" width="24" height="52" rx="4" fill="#16a34a" stroke="#4ade80" stroke-width="2"/>
            <rect x="210" y="154" width="24" height="38" rx="4" fill="#16a34a" stroke="#4ade80" stroke-width="2"/>
            <circle cx="222" cy="127" r="11" fill="#facc15" stroke="#fef08a" stroke-width="2"/>
            <text x="222" y="131" text-anchor="middle" fill="#713f12" font-size="10" font-weight="700">★</text>
            <ellipse cx="122" cy="124" rx="18" ry="12" fill="#4ade80" stroke="#bbf7d0" stroke-width="2"/>
            <polygon points="104,124 92,114 92,134" fill="#22c55e"/>
            <circle cx="130" cy="121" r="3" fill="#052e16"/>
            <text x="246" y="130" fill="#fde047" font-size="10" font-weight="700">Coin = Great Job!</text>
            <text x="246" y="78" fill="#86efac" font-size="10" font-weight="700">Seaweed = Fail</text>
            <text x="190" y="212" text-anchor="middle" fill="#bbf7d0" font-size="10">Tap Space to flap · Safe to vacate anytime!</text>
          </svg>
        `;
      }
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="Default Machine Skill Check HUD diagram">
          <rect x="10" y="10" width="360" height="220" rx="14" fill="#0d101b" stroke="#2a314c" stroke-width="2"/>
          <text x="190" y="40" text-anchor="middle" fill="#94a3b8" font-size="11" font-weight="700">DEFAULT LINEAR SKILL CHECK BAR</text>
          <rect x="36" y="100" width="308" height="44" rx="8" fill="#090a0f" stroke="#64748b" stroke-width="5"/>
          <rect x="172" y="103" width="96" height="38" fill="#15803d"/>
          <rect x="204" y="103" width="32" height="38" fill="#4ade80"/>
          <rect x="196" y="100" width="5" height="44" fill="#ef4444" class="machine-svg-pulse"/>
          <line x1="220" y1="100" x2="220" y2="70" stroke="#4ade80" stroke-width="1.5"/>
          <text x="220" y="64" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700">Great (Center 1/3)</text>
          <line x1="184" y1="144" x2="184" y2="178" stroke="#22c55e" stroke-width="1.5"/>
          <text x="184" y="192" text-anchor="middle" fill="#bbf7d0" font-size="10" font-weight="700">Good (Outer 2/3)</text>
          <line x1="198" y1="100" x2="115" y2="74" stroke="#ef4444" stroke-width="1.5"/>
          <text x="90" y="68" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="700">Red Needle →</text>
          <text x="190" y="216" text-anchor="middle" fill="#94a3b8" font-size="10">Black zone = MISS (alerts nearby Twisteds)</text>
        </svg>
      `;
    }

    // In-World Machine Schematics
    if (machine.id === 'treadmill') {
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="Treadmill Machine schematic">
          <defs>
            <linearGradient id="tmGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#334155" stop-opacity="0.5"/>
              <stop offset="50%" stop-color="#94a3b8" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#1e293b" stop-opacity="0.6"/>
            </linearGradient>
          </defs>
          <!-- Triangular top beacon -->
          <polygon points="105,22 86,52 124,52" fill="${lampColor}" stroke="#f8fafc" stroke-width="2" class="${pulseCls}"/>
          <circle cx="105" cy="40" r="24" fill="${lampGlow}" opacity="0.35"/>
          <!-- Tank -->
          <rect x="65" y="54" width="80" height="14" rx="4" fill="#475569"/>
          <rect x="72" y="68" width="66" height="110" rx="6" fill="url(#tmGlass)" stroke="#64748b" stroke-width="2"/>
          <rect x="74" y="${ichorY}" width="62" height="${ichorH}" rx="3" fill="#090a0f"/>
          <rect x="60" y="178" width="90" height="32" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
          <!-- Treadmill belt & rails -->
          <path d="M150 184 L322 184 L334 206 L150 206 Z" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <line x1="164" y1="195" x2="318" y2="195" stroke="#34d399" stroke-width="3" stroke-dasharray="14 10" class="${pulseCls}"/>
          <path d="M152 126 L232 126 L238 184" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
          <!-- Callout labels -->
          <text x="142" y="38" fill="#a7f3d0" font-size="10" font-weight="700">Triangular Beacon</text>
          <text x="242" y="166" fill="#fde68a" font-size="10" font-weight="700">Running Belt</text>
          <text x="242" y="118" fill="#cbd5e1" font-size="10">Handrails (No Valve)</text>
        </svg>
      `;
    }

    if (machine.id === 'arcade') {
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="Arcade Swimmy Barnaby Machine schematic">
          <circle cx="190" cy="24" r="11" fill="${lampColor}" stroke="#f8fafc" stroke-width="2" class="${pulseCls}"/>
          <circle cx="190" cy="24" r="22" fill="${lampGlow}" opacity="0.35"/>
          <!-- Arcade CRT Cabinet on top of tank -->
          <rect x="116" y="38" width="148" height="96" rx="10" fill="#1e293b" stroke="#475569" stroke-width="3"/>
          <rect x="128" y="48" width="124" height="74" rx="6" fill="#062812" stroke="#4ade80" stroke-width="2"/>
          ${isDone
            ? `<text x="190" y="90" text-anchor="middle" fill="#4ade80" font-size="15" font-weight="700">YOU WIN!</text>`
            : `<rect x="206" y="52" width="12" height="24" fill="#22c55e"/><rect x="206" y="96" width="12" height="22" fill="#22c55e"/><circle cx="212" cy="86" r="5" fill="#facc15"/><ellipse cx="164" cy="84" rx="10" ry="7" fill="#4ade80"/><text x="190" y="116" text-anchor="middle" fill="#86efac" font-size="8" font-weight="700">SWIMMY BARNABY</text>`
          }
          <!-- Lower tank & valve -->
          <rect x="134" y="134" width="112" height="44" fill="#1e293b" stroke="#475569" stroke-width="2"/>
          <rect x="138" y="${176 - Math.round(ichorH * 0.38)}" width="104" height="${Math.round(ichorH * 0.38)}" fill="#090a0f"/>
          <rect x="122" y="178" width="136" height="36" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
          <circle cx="190" cy="196" r="12" fill="none" stroke="#ef4444" stroke-width="3.5"/>
          <line x1="178" y1="196" x2="202" y2="196" stroke="#ef4444" stroke-width="3"/>
          <text x="278" y="84" fill="#86efac" font-size="10" font-weight="700">Green CRT</text>
          <text x="278" y="98" fill="#94a3b8" font-size="10">Glows in dark</text>
        </svg>
      `;
    }

    if (machine.id === 'duo') {
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="Duo 2-Player Machine schematic">
          <!-- Dual beacons -->
          <circle cx="132" cy="30" r="10" fill="${lampColor}" stroke="#f8fafc" stroke-width="2" class="${pulseCls}"/>
          <circle cx="248" cy="30" r="10" fill="${isIdle ? '#ef4444' : lampColor}" stroke="#f8fafc" stroke-width="2" class="${pulseCls}"/>
          <!-- Wide shared tank -->
          <rect x="86" y="44" width="208" height="14" rx="4" fill="#475569"/>
          <rect x="96" y="58" width="188" height="118" rx="8" fill="#1e293b" fill-opacity="0.55" stroke="#64748b" stroke-width="2.5"/>
          <rect x="100" y="${ichorY}" width="180" height="${ichorH}" rx="4" fill="#090a0f"/>
          <line x1="190" y1="58" x2="190" y2="176" stroke="#475569" stroke-width="3" stroke-dasharray="6 4"/>
          <!-- Base + 2 stations -->
          <rect x="78" y="176" width="224" height="38" rx="8" fill="#334155" stroke="#fb923c" stroke-width="2"/>
          <!-- Left Default Valve -->
          <circle cx="132" cy="195" r="12" fill="none" stroke="#ef4444" stroke-width="3.5"/>
          <line x1="120" y1="195" x2="144" y2="195" stroke="#ef4444" stroke-width="2.5"/>
          <!-- Right Circle Gauge -->
          <circle cx="248" cy="195" r="12" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
          <line x1="248" y1="195" x2="255" y2="188" stroke="#facc15" stroke-width="2.5"/>
          <text x="132" y="230" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">Station 1</text>
          <text x="248" y="230" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">Station 2</text>
        </svg>
      `;
    }

    if (machine.id === 'quad') {
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="Quad 4-Player Lab Machine schematic">
          <!-- Top-down / isometric Lab 4-way hub -->
          <rect x="148" y="24" width="84" height="46" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <rect x="148" y="170" width="84" height="46" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <rect x="72" y="84" width="60" height="72" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <rect x="248" y="84" width="60" height="72" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
          <!-- Central vat -->
          <circle cx="190" cy="120" r="56" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
          <circle cx="190" cy="120" r="${isDone ? 46 : isExt ? 32 : 14}" fill="#090a0f" stroke="${lampColor}" stroke-width="3" class="${pulseCls}"/>
          <!-- 4 Beacons -->
          <circle cx="190" cy="40" r="6" fill="${lampColor}"/>
          <circle cx="190" cy="200" r="6" fill="${lampColor}"/>
          <circle cx="96" cy="120" r="6" fill="${lampColor}"/>
          <circle cx="284" cy="120" r="6" fill="${lampColor}"/>
          <text x="190" y="124" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="700">QUAD CORE</text>
          <text x="314" y="124" fill="#a7f3d0" font-size="9" font-weight="700">4 Sides</text>
          <text x="18" y="124" fill="#fde68a" font-size="9" font-weight="700">Lab Only</text>
        </svg>
      `;
    }

    if (machine.id === 'big-one') {
      const angles = [0, 45, 90, 135, 180, 225, 270, 315];
      const nodes = angles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x = 190 + Math.cos(rad) * 76;
        const y = 120 + Math.sin(rad) * 76;
        return `<line x1="190" y1="120" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#7f1d1d" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#1e293b" stroke="${lampColor}" stroke-width="2.5"/>`;
      }).join('');
      return `
        <svg viewBox="0 0 380 240" role="img" aria-label="The Big One 8-Player Machine schematic">
          <circle cx="190" cy="120" r="96" fill="none" stroke="rgba(239,68,68,0.28)" stroke-width="2" stroke-dasharray="6 5"/>
          ${nodes}
          <circle cx="190" cy="120" r="46" fill="#090a0f" stroke="#ef4444" stroke-width="4"/>
          <circle cx="190" cy="120" r="${isDone ? 36 : isExt ? 24 : 12}" fill="${lampGlow}" class="${pulseCls}"/>
          <text x="190" y="117" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="700">THE BIG ONE</text>
          <text x="190" y="131" text-anchor="middle" fill="#fca5a5" font-size="9">8 VALVES · F25</text>
        </svg>
      `;
    }

    // Default & Circle Solo Machines
    const isCircle = machine.id === 'circle';
    return `
      <svg viewBox="0 0 380 240" role="img" aria-label="${escapeHtml(machine.name)} schematic">
        <!-- Top Beacon -->
        <circle cx="190" cy="24" r="11" fill="${lampColor}" stroke="#f8fafc" stroke-width="2" class="${pulseCls}"/>
        <circle cx="190" cy="24" r="24" fill="${lampGlow}" opacity="0.35"/>
        <!-- Cap & Glass Cylinder -->
        <rect x="136" y="40" width="108" height="14" rx="4" fill="#475569"/>
        <rect x="146" y="54" width="88" height="122" rx="6" fill="#1e293b" fill-opacity="0.55" stroke="${isCircle ? '#38bdf8' : '#64748b'}" stroke-width="2.5"/>
        <!-- Rising Ichor -->
        <rect x="149" y="${ichorY}" width="82" height="${ichorH}" rx="3" fill="#090a0f"/>
        ${isCircle
          ? `<!-- Circular Metallic Gauge -->
             <circle cx="190" cy="126" r="26" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
             <circle cx="190" cy="126" r="18" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
             <line x1="190" y1="126" x2="${isDone ? 204 : isExt ? 198 : 176}" y2="${isDone ? 114 : isExt ? 110 : 128}" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
             <circle cx="190" cy="126" r="3.5" fill="#f8fafc"/>`
          : `<!-- Yellow/Black Hazard Stripes on Base -->
             <rect x="132" y="176" width="116" height="12" fill="#facc15"/>
             <path d="M142 176 L152 188 M162 176 L172 188 M182 176 L192 188 M202 176 L212 188 M222 176 L232 188" stroke="#090a0f" stroke-width="5"/>`
        }
        <!-- Front Control Box + Valve -->
        <rect x="132" y="188" width="116" height="32" rx="6" fill="#334155" stroke="#475569" stroke-width="2"/>
        <circle cx="190" cy="204" r="11" fill="none" stroke="#ef4444" stroke-width="3.5"/>
        <line x1="179" y1="204" x2="201" y2="204" stroke="#ef4444" stroke-width="2.5"/>
        <!-- Callout Annotations -->
        <line x1="205" y1="24" x2="262" y2="24" stroke="#94a3b8" stroke-width="1.2"/>
        <text x="268" y="28" fill="#f8fafc" font-size="10" font-weight="700">Status Light</text>
        ${isCircle
          ? `<line x1="216" y1="126" x2="262" y2="126" stroke="#38bdf8" stroke-width="1.2"/><text x="268" y="130" fill="#bae6fd" font-size="10" font-weight="700">Radial Gauge</text>`
          : `<line x1="248" y1="182" x2="270" y2="174" stroke="#facc15" stroke-width="1.2"/><text x="274" y="177" fill="#fde047" font-size="10" font-weight="700">Hazard Stripes</text>`
        }
        <line x1="132" y1="204" x2="96" y2="204" stroke="#ef4444" stroke-width="1.2"/>
        <text x="20" y="208" fill="#fca5a5" font-size="10" font-weight="700">Front Valve</text>
      </svg>
    `;
  }

  function renderMachineShowcase() {
    if (!machineShowcaseEl) return;
    const machine = MACHINES.find((m) => m.id === state.activeMachineId) || MACHINES[0];
    if (!machine) return;

    const states = [
      { key: 'idle', label: 'Idle' },
      { key: 'extracting', label: 'Extracting' },
      { key: 'completed', label: 'Completed' },
      { key: 'hud', label: 'HUD / Skill Check' }
    ];

    const bestToonChips = machine.bestToons
      .map((id) => TOON_BY_ID.get(id))
      .filter(Boolean)
      .map(
        (t) => `
        <button type="button" class="machine-link-chip" data-open-toon="${escapeHtml(t.id)}">
          <img src="${escapeHtml(t.image)}" alt="" loading="lazy">
          <span>${escapeHtml(t.name)}</span>
        </button>`
      )
      .join('');

    const bestTrinketChips = machine.bestTrinkets
      .map((id) => TRINKET_BY_ID.get(id))
      .filter(Boolean)
      .map(
        (tr) => `
        <button type="button" class="machine-link-chip" data-machine-trinket="${escapeHtml(tr.id)}">
          <img src="${escapeHtml(tr.image)}" alt="" loading="lazy">
          <span>${escapeHtml(tr.name)}</span>
        </button>`
      )
      .join('');

    const warningItems = machine.twistedWarnings
      .map((w) => {
        const tw = TWISTED_BY_TOON_ID.get(w.toonId);
        const name = tw ? tw.name : `Twisted ${w.toonId}`;
        const img = tw ? tw.image : '';
        return `
          <div class="machine-warning-item">
            ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(name)}" loading="lazy">` : ''}
            <div><strong>${escapeHtml(name)}:</strong> ${escapeHtml(w.note)}</div>
          </div>
        `;
      })
      .join('');

    machineShowcaseEl.innerHTML = `
      <article class="machine-visual-card" style="--machine-accent: ${escapeHtml(machine.accentColor)}">
        <div class="machine-card-top">
          <div class="machine-title-block">
            <h3>${escapeHtml(machine.name)}</h3>
            <p class="machine-spawn-sub">${escapeHtml(machine.spawnSummary)}</p>
          </div>
          <span class="machine-badge tone-${escapeHtml(machine.badgeTone)}">${escapeHtml(machine.badge)}</span>
        </div>

        <p style="font-size: 0.9rem; color: var(--text-secondary);">${escapeHtml(machine.summary)}</p>

        <div class="machine-state-bar" role="group" aria-label="Machine visual state">
          ${states
            .map(
              (s) => `
            <button type="button" class="machine-state-btn" data-machine-view="${s.key}" aria-pressed="${state.machineViewState === s.key ? 'true' : 'false'}">
              ${s.label}
            </button>`
            )
            .join('')}
        </div>

        <div class="machine-blueprint-stage">
          ${renderMachineSchematicSVG(machine, state.machineViewState)}
        </div>

        <p class="machine-state-caption">${escapeHtml(machine.stateNotes[state.machineViewState] || '')}</p>

        <button type="button" class="machine-practice-cta" data-practice-machine="${escapeHtml(machine.id)}">
          <span>Try ${escapeHtml(machine.name)} in Practice Sandbox</span>
          <span aria-hidden="true">→</span>
        </button>

        <div class="machine-spawn-grid">
          ${machine.spawnRates
            .map(
              (r) => `
            <div class="machine-spawn-chip">
              <span>${escapeHtml(r.label)}</span>
              <strong>${escapeHtml(r.value)}</strong>
            </div>`
            )
            .join('')}
        </div>

        <div>
          <h4 class="machine-subhead">How to Spot It at a Glance</h4>
          <ul class="machine-cues-list">
            ${machine.spotterCues.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>
      </article>

      <article class="machine-guide-card" style="--machine-accent: ${escapeHtml(machine.accentColor)}">
        <div>
          <h4 class="machine-subhead">Controls &amp; Inputs</h4>
          <div class="machine-controls-strip">
            ${machine.controls
              .map(
                (c) => `
              <div class="machine-control-box">
                <kbd>${escapeHtml(c.keys)}</kbd>
                <span>${escapeHtml(c.action)}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div>
          <h4 class="machine-subhead">How It's Operated (Step-by-Step)</h4>
          <div class="machine-steps-list">
            ${machine.steps
              .map(
                (st, idx) => `
              <div class="machine-step-item">
                <span class="machine-step-num">${idx + 1}</span>
                <div>
                  <h5>${escapeHtml(st.title)}</h5>
                  <p>${escapeHtml(st.detail)}</p>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div>
          <h4 class="machine-subhead">Stats That Matter</h4>
          <div class="machine-stats-row">
            ${machine.statsUsed
              .map(
                (su) => `
              <div class="machine-stat-pill" style="--pill-color: ${su.color}">
                <strong>${escapeHtml(su.label)}</strong>
                <span>${escapeHtml(su.note)}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="machine-sc-box">
          <div><strong>Skill Check Type:</strong> ${escapeHtml(machine.skillCheck.type)}</div>
          <div><strong>Great Job:</strong> ${escapeHtml(machine.skillCheck.greatZone)}</div>
          <div><strong>Fail Penalty:</strong> ${escapeHtml(machine.skillCheck.failPenalty)}</div>
          <div><strong>Lock-In Rule:</strong> ${escapeHtml(machine.skillCheck.lockIn)}</div>
        </div>

        <div>
          <h4 class="machine-subhead">Recommended Toons &amp; Trinkets</h4>
          <div class="machine-links-row" style="margin-block-end: 8px;">${bestToonChips}</div>
          <div class="machine-links-row">${bestTrinketChips}</div>
        </div>

        ${warningItems ? `<div><h4 class="machine-subhead">Twisted &amp; Hazard Warnings</h4><div class="machine-warnings">${warningItems}</div></div>` : ''}
      </article>
    `;
  }

  // ---- Interactive Machine Practice Simulator ----
  const sim = {
    running: false,
    rafId: null,
    lastTs: 0,
    elapsed: 0,
    progress: 0, // 0..45 units
    greatCount: 0,
    goodCount: 0,
    missCount: 0,
    pauseUntil: 0,
    // Default / Circle check state
    checkActive: false,
    nextCheckAt: 1.6,
    needlePos: 0, // 0..100 for Default
    zoneStart: 40,
    zoneWidth: 24,
    ringRadius: 86, // 86 -> 16 for Circle
    // Treadmill state
    stamina: 150,
    maxStamina: 150,
    sprinting: false,
    slowUntil: 0,
    dropletClicks: 0,
    dropletTarget: 6,
    dropletTimeLeft: 5.0,
    // Arcade (Swimmy Barnaby) state
    birdY: 110,
    birdVy: 0,
    pipes: [],
    pipeSpawnTimer: 0,
    coinToggle: true
  };

  function getSimToonStats() {
    const toon = TOON_BY_ID.get(state.simToonId) || PLAYABLE_TOONS[0];
    const tr = state.simTrinketId;
    const extBase = EXT_BY_STAR[toon.stats.extractionSpeed] || 1.0;
    let scSize = toon.stats.skillCheck * 50; // 50..250
    let greatUnits = SIM_GREAT_VAL[toon.stats.skillCheck] || 2.0;
    let walkSpeed = 2.5 * (toon.stats.movementSpeed + 3);
    let runSpeed = 2.5 * (toon.stats.movementSpeed + 7);
    const maxStamina = 75 + 25 * toon.stats.stamina;

    if (tr === 'magnifying-glass') {
      scSize = Math.max(25, Math.round(scSize * 0.67));
      greatUnits += 2.25; // +5% of 45
    } else if (tr === 'thinking-cap') {
      scSize += 40;
    } else if (tr === 'dog-plush') {
      walkSpeed *= 1.1;
    } else if (tr === 'speedy-shoes') {
      walkSpeed *= 1.05;
      runSpeed *= 1.05;
    }

    const treadmillClicks = Math.min(8, Math.max(4, Math.ceil(9 - scSize / 50)));
    return { toon, extBase, scSize, greatUnits, walkSpeed, runSpeed, maxStamina, treadmillClicks };
  }

  function setSimFeedback(html, tone = '') {
    if (!simFeedbackEl) return;
    simFeedbackEl.innerHTML = html;
    simFeedbackEl.className = `sim-feedback${tone ? ` is-${tone}` : ''}`;
  }

  function updateSimStatChips() {
    if (!simStatChipsEl) return;
    const s = getSimToonStats();
    const greatPct = ((s.greatUnits / 45) * 100).toFixed(1);
    simStatChipsEl.innerHTML = `
      <span class="sim-stat-chip">EXT: <strong>${s.extBase.toFixed(2)} u/s</strong></span>
      <span class="sim-stat-chip">SC Size: <strong>${s.scSize}</strong> (Great +${greatPct}%)</span>
      <span class="sim-stat-chip">Speed: <strong>${s.walkSpeed.toFixed(1)} / ${s.runSpeed.toFixed(1)}</strong></span>
      <span class="sim-stat-chip">Treadmill: <strong>${s.treadmillClicks} clicks</strong></span>
    `;
  }

  function updateSimScoreboard() {
    const pct = Math.min(100, Math.round((sim.progress / 45) * 100));
    if (simProgressFillEl) simProgressFillEl.style.inlineSize = `${pct}%`;
    if (simProgressPctEl) simProgressPctEl.textContent = `${pct}%`;
    if (simGreatCountEl) simGreatCountEl.textContent = String(sim.greatCount);
    if (simGoodCountEl) simGoodCountEl.textContent = String(sim.goodCount);
    if (simMissCountEl) simMissCountEl.textContent = String(sim.missCount);
    if (simElapsedEl) simElapsedEl.textContent = `${sim.elapsed.toFixed(1)}s`;
  }

  function syncSimModeUI() {
    simModePillsEl?.querySelectorAll('[data-sim-mode]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.simMode === state.simMode ? 'true' : 'false');
    });
    if (simStageEl) simStageEl.classList.toggle('is-arcade', state.simMode === 'arcade');
    if (simSprintBtnEl) simSprintBtnEl.hidden = state.simMode !== 'treadmill';

    const labels = {
      default: { action: 'Hit Skill Check (Space)', hint: 'Press <kbd>Space</kbd> or click when the red needle hits the light green center!' },
      circle: { action: 'Stop Ring (Space)', hint: 'Press <kbd>Space</kbd> when the shrinking red ring hits Grey (Good) or inner Gold (Great)!' },
      treadmill: { action: 'Tap Sweat Droplet (Space)', hint: 'Hold <kbd>Shift</kbd> to sprint on the belt; mash <kbd>Space</kbd> when the droplet appears!' },
      arcade: { action: 'Flap Barnaby (Space)', hint: 'Tap <kbd>Space</kbd> or click the stage to flap through seaweed and grab gold coins!' }
    };
    const cfg = labels[state.simMode] || labels.default;
    if (simActionBtnEl) simActionBtnEl.textContent = cfg.action;
    if (simHintTextEl) simHintTextEl.innerHTML = cfg.hint;
    if (simProgressLabelEl) {
      simProgressLabelEl.textContent =
        state.simMode === 'treadmill'
          ? 'Treadmill Output (Movement Speed)'
          : state.simMode === 'arcade'
            ? 'Swimmy Barnaby Extraction'
            : 'Ichor Machine Progress';
    }
  }

  function resetMachineSim() {
    stopMachineSim(false);
    const s = getSimToonStats();
    sim.elapsed = 0;
    sim.progress = 0;
    sim.greatCount = 0;
    sim.goodCount = 0;
    sim.missCount = 0;
    sim.pauseUntil = 0;
    sim.checkActive = false;
    sim.nextCheckAt = state.simMode === 'treadmill' ? 2.4 : 1.4;
    sim.needlePos = 0;
    sim.ringRadius = 86;
    sim.stamina = s.maxStamina;
    sim.maxStamina = s.maxStamina;
    sim.sprinting = false;
    sim.slowUntil = 0;
    sim.dropletClicks = 0;
    sim.dropletTarget = s.treadmillClicks;
    sim.dropletTimeLeft = 5.0;
    sim.birdY = 100;
    sim.birdVy = 0;
    sim.pipes = [];
    sim.pipeSpawnTimer = 0.4;
    sim.coinToggle = true;

    if (simStartBtnEl) simStartBtnEl.textContent = 'Start Extraction';
    if (simActionBtnEl) simActionBtnEl.disabled = true;
    if (simSprintBtnEl) simSprintBtnEl.classList.remove('is-sprinting');
    updateSimScoreboard();
    renderSimStage();
    setSimFeedback('Press <strong>Start Extraction</strong> to test this machine with your selected Toon!');
  }

  // ---- Web Audio API Synthesizer for Machine Simulator SFX ----
  const simSfx = (() => {
    let ctx = null;
    let enabled = true;
    let humOsc = null;
    let humGain = null;
    let humLfo = null;

    function ensureCtx() {
      if (!enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, startOffset, duration, { type = 'sine', vol = 0.14, freqEnd = null } = {}) {
      const c = ensureCtx();
      if (!c) return;
      const t0 = c.currentTime + startOffset;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
      }
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    }

    function noiseBurst(duration, { vol = 0.12, filterFreq = 900 } = {}) {
      const c = ensureCtx();
      if (!c) return;
      const len = Math.max(1, Math.floor(c.sampleRate * duration));
      const buffer = c.createBuffer(1, len, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource();
      src.buffer = buffer;
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
      src.connect(filter);
      filter.connect(g);
      g.connect(c.destination);
      src.start();
    }

    function stopHum() {
      try { humOsc?.stop(); } catch {}
      try { humLfo?.stop(); } catch {}
      humOsc = null;
      humGain = null;
      humLfo = null;
    }

    function startHum(mode) {
      stopHum();
      const c = ensureCtx();
      if (!c || mode === 'arcade') return;
      humOsc = c.createOscillator();
      humGain = c.createGain();
      humLfo = c.createOscillator();
      const lfoGain = c.createGain();

      humOsc.type = mode === 'treadmill' ? 'triangle' : 'sawtooth';
      humOsc.frequency.value = mode === 'treadmill' ? 78 : 92;

      const filter = c.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = mode === 'treadmill' ? 220 : 280;

      humGain.gain.value = 0.028;
      humLfo.frequency.value = mode === 'treadmill' ? 3.8 : 2.2;
      lfoGain.gain.value = 0.012;

      humLfo.connect(lfoGain);
      lfoGain.connect(humGain.gain);
      humOsc.connect(filter);
      filter.connect(humGain);
      humGain.connect(c.destination);

      humOsc.start();
      humLfo.start();
    }

    function updateHum(progressRatio, sprinting) {
      if (!humOsc || !ctx) return;
      const base = state.simMode === 'treadmill' ? (sprinting ? 108 : 78) : 92;
      humOsc.frequency.setTargetAtTime(base + progressRatio * 55, ctx.currentTime, 0.08);
      if (humLfo) {
        const rate = state.simMode === 'treadmill' ? (sprinting ? 6.2 : 3.8) : 2.2 + progressRatio * 2.4;
        humLfo.frequency.setTargetAtTime(rate, ctx.currentTime, 0.08);
      }
    }

    return {
      isEnabled: () => enabled,
      setEnabled(val) {
        enabled = Boolean(val);
        if (!enabled) stopHum();
        else if (sim.running) startHum(state.simMode);
      },
      startHum,
      updateHum,
      stopHum,
      start() {
        tone(220, 0, 0.09, { type: 'triangle', vol: 0.12, freqEnd: 440 });
        tone(440, 0.07, 0.11, { type: 'sine', vol: 0.1 });
      },
      alert() {
        // Iconic crisp Skill Check warning chime
        tone(1174.66, 0, 0.09, { type: 'triangle', vol: 0.16 }); // D6
        tone(1760.0, 0.075, 0.14, { type: 'sine', vol: 0.18 }); // A6
      },
      great() {
        // Bright rewarding Great Job sparkle arpeggio
        tone(1046.5, 0, 0.11, { type: 'triangle', vol: 0.15 });    // C6
        tone(1318.51, 0.055, 0.12, { type: 'triangle', vol: 0.15 }); // E6
        tone(1567.98, 0.11, 0.14, { type: 'sine', vol: 0.16 });      // G6
        tone(2093.0, 0.165, 0.24, { type: 'sine', vol: 0.17 });      // C7
      },
      good() {
        tone(783.99, 0, 0.09, { type: 'triangle', vol: 0.13 });  // G5
        tone(987.77, 0.065, 0.14, { type: 'sine', vol: 0.14 });  // B5
      },
      miss() {
        // Dandy's World valve-pop / buzzer + Twisted alert bang
        tone(185, 0, 0.28, { type: 'sawtooth', vol: 0.17, freqEnd: 72 });
        tone(138, 0.03, 0.26, { type: 'square', vol: 0.1, freqEnd: 58 });
        noiseBurst(0.22, { vol: 0.18, filterFreq: 750 });
      },
      dropletTap(step, total) {
        const ratio = Math.min(1, step / Math.max(1, total));
        const base = 420 + ratio * 480;
        tone(base, 0, 0.08, { type: 'sine', vol: 0.15, freqEnd: base * 1.45 });
      },
      flap() {
        tone(310, 0, 0.08, { type: 'square', vol: 0.08, freqEnd: 620 });
      },
      coin() {
        tone(987.77, 0, 0.07, { type: 'square', vol: 0.1 });     // B5
        tone(1318.51, 0.065, 0.18, { type: 'square', vol: 0.11 }); // E6
      },
      complete() {
        // Machine 100% completion fanfare
        tone(523.25, 0, 0.14, { type: 'triangle', vol: 0.15 });      // C5
        tone(659.25, 0.09, 0.14, { type: 'triangle', vol: 0.15 });   // E5
        tone(783.99, 0.18, 0.16, { type: 'triangle', vol: 0.16 });   // G5
        tone(1046.5, 0.27, 0.42, { type: 'sine', vol: 0.18 });       // C6
        tone(1318.51, 0.29, 0.38, { type: 'sine', vol: 0.12 });      // E6
      }
    };
  })();

  function stopMachineSim(updateButton = true) {
    sim.running = false;
    sim.sprinting = false;
    simSfx.stopHum();
    if (sim.rafId) {
      cancelAnimationFrame(sim.rafId);
      sim.rafId = null;
    }
    if (updateButton && simStartBtnEl) {
      simStartBtnEl.textContent = sim.progress >= 45 ? 'Play Again' : 'Resume Extraction';
    }
    if (simActionBtnEl) simActionBtnEl.disabled = true;
    if (simSprintBtnEl) simSprintBtnEl.classList.remove('is-sprinting');
  }

  function startMachineSim() {
    if (sim.progress >= 45) resetMachineSim();
    sim.running = true;
    sim.lastTs = performance.now();
    simSfx.start();
    simSfx.startHum(state.simMode);
    if (simStartBtnEl) simStartBtnEl.textContent = 'Pause';
    if (simActionBtnEl) simActionBtnEl.disabled = false;
    setSimFeedback(
      state.simMode === 'arcade'
        ? 'Swimmy Barnaby LIVE! Tap <strong>Space</strong> or click to flap through seaweed &amp; grab coins!'
        : state.simMode === 'treadmill'
          ? 'Jogging on Treadmill! Hold <strong>Shift</strong> to sprint—watch for the Sweat Droplet!'
          : 'Extracting Ichor… stay ready for the Skill Check!'
    );
    renderSimStage();
    sim.rafId = requestAnimationFrame(tickMachineSim);
  }

  function spawnDefaultOrCircleCheck() {
    const s = getSimToonStats();
    sim.checkActive = true;
    simSfx.alert();
    if (state.simMode === 'default') {
      sim.needlePos = 0;
      sim.zoneWidth = Math.min(44, Math.max(11, Math.round((s.scSize / 250) * 34)));
      sim.zoneStart = 24 + Math.floor(Math.random() * Math.max(10, 68 - sim.zoneWidth));
    } else if (state.simMode === 'circle') {
      sim.ringRadius = 86;
    } else if (state.simMode === 'treadmill') {
      sim.dropletClicks = 0;
      sim.dropletTarget = s.treadmillClicks;
      sim.dropletTimeLeft = 5.0;
    }
  }

  function handleSimAction() {
    if (!sim.running) return;
    const s = getSimToonStats();

    if (state.simMode === 'arcade') {
      sim.birdVy = -215;
      simSfx.flap();
      return;
    }

    if (state.simMode === 'treadmill') {
      if (!sim.checkActive) return;
      sim.dropletClicks += 1;
      if (sim.dropletClicks >= sim.dropletTarget) {
        sim.checkActive = false;
        sim.greatCount += 1;
        sim.nextCheckAt = sim.elapsed + 3.8;
        simSfx.great();
        setSimFeedback(`<strong>GREAT JOB!</strong> Sweat droplet cleared (${sim.dropletTarget}/${sim.dropletTarget} clicks) — keep running!`, 'great');
      } else {
        simSfx.dropletTap(sim.dropletClicks, sim.dropletTarget);
      }
      renderSimStage();
      return;
    }

    if (!sim.checkActive) return;

    if (state.simMode === 'default') {
      const greatW = sim.zoneWidth / 3;
      const greatStart = sim.zoneStart + greatW;
      const greatEnd = greatStart + greatW;
      const zoneEnd = sim.zoneStart + sim.zoneWidth;
      sim.checkActive = false;
      sim.nextCheckAt = sim.elapsed + (state.simTrinketId === 'participation-award' ? 1.8 : 2.6);

      if (sim.needlePos >= greatStart && sim.needlePos <= greatEnd) {
        sim.greatCount += 1;
        sim.progress = Math.min(45, sim.progress + s.greatUnits);
        simSfx.great();
        setSimFeedback(`<strong>GREAT JOB!</strong> +${((s.greatUnits / 45) * 100).toFixed(1)}% instant progress!`, 'great');
      } else if (sim.needlePos >= sim.zoneStart && sim.needlePos <= zoneEnd) {
        sim.goodCount += 1;
        simSfx.good();
        setSimFeedback('<strong>GOOD JOB!</strong> Clean extraction—keep going!', 'good');
      } else {
        sim.missCount += 1;
        sim.pauseUntil = sim.elapsed + 1.2;
        simSfx.miss();
        setSimFeedback('<strong>MISS!</strong> Extraction paused briefly &amp; nearby Twisteds alerted!', 'miss');
      }
    } else if (state.simMode === 'circle') {
      const bandWidth = Math.min(34, Math.max(14, (s.scSize / 250) * 30));
      const innerMiss = 24;
      const greatOuter = innerMiss + bandWidth / 3;
      const goodOuter = innerMiss + bandWidth;
      sim.checkActive = false;
      sim.nextCheckAt = sim.elapsed + (state.simTrinketId === 'participation-award' ? 1.8 : 2.6);

      if (sim.ringRadius >= innerMiss && sim.ringRadius <= greatOuter) {
        sim.greatCount += 1;
        const circleBonus = s.greatUnits * 1.15;
        sim.progress = Math.min(45, sim.progress + circleBonus);
        simSfx.great();
        setSimFeedback(`<strong>GREAT JOB! (GOLD RIM)</strong> +${((circleBonus / 45) * 100).toFixed(1)}% progress!`, 'great');
      } else if (sim.ringRadius > greatOuter && sim.ringRadius <= goodOuter) {
        sim.goodCount += 1;
        simSfx.good();
        setSimFeedback('<strong>GOOD JOB!</strong> Hit the Light Grey ring cleanly!', 'good');
      } else {
        sim.missCount += 1;
        sim.pauseUntil = sim.elapsed + 1.2;
        simSfx.miss();
        setSimFeedback('<strong>MISS!</strong> Ring missed the target zone—Twisteds alerted!', 'miss');
      }
    }

    updateSimScoreboard();
    renderSimStage();
  }

  function renderSimStage() {
    if (!simStageEl) return;
    const s = getSimToonStats();

    if (state.simMode === 'default') {
      const greatW = sim.zoneWidth / 3;
      const greatStart = sim.zoneStart + greatW;
      simStageEl.innerHTML = `
        <div class="sim-default-bar-wrap">
          <div style="font-size: 0.8rem; color: var(--text-muted);">
            ${sim.checkActive ? '⚡ SKILL CHECK ACTIVE — PRESS SPACE!' : sim.running ? 'Turning valve… waiting for Skill Check' : 'Default Linear Bar Preview'}
          </div>
          <div class="sim-default-bar">
            ${sim.checkActive
              ? `<div class="sim-zone-good" style="inset-inline-start: ${sim.zoneStart}%; inline-size: ${sim.zoneWidth}%;"></div>
                 <div class="sim-zone-great" style="inset-inline-start: ${greatStart}%; inline-size: ${greatW}%;"></div>
                 <div class="sim-needle" style="inset-inline-start: ${sim.needlePos}%;"></div>`
              : `<div class="sim-zone-good" style="inset-inline-start: 42%; inline-size: 24%; opacity: 0.35;"></div>
                 <div class="sim-zone-great" style="inset-inline-start: 50%; inline-size: 8%; opacity: 0.45;"></div>`
            }
          </div>
        </div>
      `;
      return;
    }

    if (state.simMode === 'circle') {
      const bandWidth = Math.min(34, Math.max(14, (s.scSize / 250) * 30));
      const innerMiss = 24;
      const greatW = bandWidth / 3;
      const goodW = (bandWidth * 2) / 3;
      const greatMid = innerMiss + greatW / 2;
      const goodMid = innerMiss + greatW + goodW / 2;

      simStageEl.innerHTML = `
        <div class="sim-circle-wrap">
          <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="88" fill="#1e2230" stroke="#475569" stroke-width="3"/>
            <circle cx="100" cy="100" r="${goodMid.toFixed(1)}" fill="none" stroke="#cbd5e1" stroke-width="${goodW.toFixed(1)}" opacity="${sim.checkActive ? 1 : 0.35}"/>
            <circle cx="100" cy="100" r="${greatMid.toFixed(1)}" fill="none" stroke="#facc15" stroke-width="${greatW.toFixed(1)}" opacity="${sim.checkActive ? 1 : 0.45}"/>
            <circle cx="100" cy="100" r="${innerMiss}" fill="#11131d"/>
            <text x="100" y="104" text-anchor="middle" fill="${sim.checkActive ? '#f87171' : '#64748b'}" font-size="11" font-weight="700">${sim.checkActive ? 'MISS' : 'READY'}</text>
            ${sim.checkActive ? `<circle cx="100" cy="100" r="${sim.ringRadius.toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="4.5"/>` : ''}
          </svg>
        </div>
      `;
      return;
    }

    if (state.simMode === 'treadmill') {
      const stamPct = Math.max(0, Math.round((sim.stamina / sim.maxStamina) * 100));
      const slowed = sim.elapsed < sim.slowUntil;
      const fillRatio = sim.checkActive ? sim.dropletClicks / sim.dropletTarget : 0;
      const clipY = 110 - Math.round(fillRatio * 96);

      simStageEl.innerHTML = `
        <div class="sim-treadmill-wrap">
          <div class="sim-stamina-row">
            <div class="sim-stamina-label">
              <span>${slowed ? '⚠️ SLOWED (-80% Run / No Sprint)' : sim.sprinting ? '⚡ SPRINTING ON BELT' : '🏃 Jogging on Treadmill'}</span>
              <strong>${Math.round(sim.stamina)} / ${sim.maxStamina} STA</strong>
            </div>
            <div class="sim-stamina-track">
              <div class="sim-stamina-fill" style="inline-size: ${stamPct}%"></div>
            </div>
          </div>

          <div class="sim-droplet-box">
            <svg width="96" height="114" viewBox="0 0 100 120" aria-hidden="true">
              <defs>
                <clipPath id="simDropClip">
                  <path d="M50 8 C50 8 14 56 14 80 C14 100 30 114 50 114 C70 114 86 100 86 80 C86 56 50 8 50 8 Z"/>
                </clipPath>
              </defs>
              <path d="M50 8 C50 8 14 56 14 80 C14 100 30 114 50 114 C70 114 86 100 86 80 C86 56 50 8 50 8 Z" fill="#0f293a" stroke="${sim.checkActive ? '#38bdf8' : '#334155'}" stroke-width="4"/>
              <rect x="0" y="${clipY}" width="100" height="120" fill="#38bdf8" clip-path="url(#simDropClip)"/>
              <text x="50" y="84" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="700">${sim.checkActive ? `${sim.dropletClicks}/${sim.dropletTarget}` : 'OK'}</text>
            </svg>
            <span class="sim-droplet-timer">${sim.checkActive ? `MASH SPACE! ${sim.dropletTimeLeft.toFixed(1)}s left` : 'Waiting for next Sweat Droplet…'}</span>
          </div>
        </div>
      `;
      return;
    }

    // Arcade (Swimmy Barnaby Canvas)
    let canvas = simStageEl.querySelector('canvas');
    if (!canvas) {
      simStageEl.innerHTML = '<canvas width="440" height="200" aria-label="Swimmy Barnaby playable minigame"></canvas>';
      canvas = simStageEl.querySelector('canvas');
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#071f0e';
    ctx.fillRect(0, 0, 440, 200);
    // Subtle CRT scanlines
    ctx.fillStyle = 'rgba(74, 222, 128, 0.05)';
    for (let y = 0; y < 200; y += 6) ctx.fillRect(0, y, 440, 2);

    // Seaweed pipes & coins
    sim.pipes.forEach((p) => {
      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.fillRect(p.x, 0, p.w, p.gapY);
      ctx.strokeRect(p.x, 0, p.w, p.gapY);
      ctx.fillRect(p.x, p.gapY + p.gapH, p.w, 200 - (p.gapY + p.gapH));
      ctx.strokeRect(p.x, p.gapY + p.gapH, p.w, 200 - (p.gapY + p.gapH));

      if (p.hasCoin && !p.coinCollected) {
        ctx.beginPath();
        ctx.arc(p.x + p.w / 2, p.gapY + p.gapH / 2, 9, 0, Math.PI * 2);
        ctx.fillStyle = '#facc15';
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();
      }
    });

    // Barnaby fish
    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(90, sim.birdY, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#052e16';
    ctx.beginPath();
    ctx.arc(96, sim.birdY - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    if (!sim.running && sim.progress < 45) {
      ctx.fillStyle = 'rgba(5, 22, 10, 0.72)';
      ctx.fillRect(0, 0, 440, 200);
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 16px "Fredoka", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SWIMMY BARNABY — PRESS START!', 220, 104);
    }
  }

  function tickMachineSim(ts) {
    if (!sim.running) return;
    const dt = Math.min(0.05, (ts - sim.lastTs) / 1000);
    sim.lastTs = ts;
    sim.elapsed += dt;

    const s = getSimToonStats();

    if (state.simMode === 'default' || state.simMode === 'circle') {
      if (sim.elapsed >= sim.pauseUntil) {
        sim.progress += s.extBase * dt;
      }
      if (!sim.checkActive && sim.elapsed >= sim.nextCheckAt) {
        spawnDefaultOrCircleCheck();
      }
      if (sim.checkActive) {
        if (state.simMode === 'default') {
          sim.needlePos += 68 * dt;
          if (sim.needlePos >= 100) {
            sim.checkActive = false;
            sim.missCount += 1;
            sim.pauseUntil = sim.elapsed + 1.2;
            sim.nextCheckAt = sim.elapsed + 2.4;
            simSfx.miss();
            setSimFeedback('<strong>MISS!</strong> Needle passed the end of the bar—Twisteds alerted!', 'miss');
          }
        } else {
          // Higher SC star = slower shrinking ring
          const shrinkSpeed = 62 - s.toon.stats.skillCheck * 7;
          sim.ringRadius -= shrinkSpeed * dt;
          if (sim.ringRadius <= 18) {
            sim.checkActive = false;
            sim.missCount += 1;
            sim.pauseUntil = sim.elapsed + 1.2;
            sim.nextCheckAt = sim.elapsed + 2.4;
            simSfx.miss();
            setSimFeedback('<strong>MISS!</strong> Ring reached the center—Twisteds alerted!', 'miss');
          }
        }
      }
    } else if (state.simMode === 'treadmill') {
      const slowed = sim.elapsed < sim.slowUntil;
      const canSprint = sim.sprinting && !slowed && sim.stamina > 1;
      if (canSprint) {
        sim.stamina = Math.max(0, sim.stamina - 14 * dt);
        sim.progress += (s.runSpeed / 14) * dt;
      } else {
        sim.stamina = Math.min(sim.maxStamina, sim.stamina + 6.5 * dt);
        const walkRate = slowed ? (s.walkSpeed * 0.3) / 14 : s.walkSpeed / 14;
        sim.progress += walkRate * dt;
      }

      if (!sim.checkActive && sim.elapsed >= sim.nextCheckAt) {
        spawnDefaultOrCircleCheck();
      }
      if (sim.checkActive) {
        sim.dropletTimeLeft -= dt;
        if (sim.dropletTimeLeft <= 0) {
          sim.checkActive = false;
          sim.missCount += 1;
          sim.slowUntil = sim.elapsed + 3.5;
          sim.nextCheckAt = sim.elapsed + 4.5;
          simSfx.miss();
          setSimFeedback('<strong>FAILED DROPLET!</strong> Ejected with -70%/-80% speed penalty (no sprinting)!', 'miss');
        }
      }
    } else if (state.simMode === 'arcade') {
      sim.progress += s.extBase * 1.1 * dt;
      sim.birdVy += 520 * dt;
      sim.birdY += sim.birdVy * dt;

      sim.pipeSpawnTimer -= dt;
      if (sim.pipeSpawnTimer <= 0) {
        const gapH = Math.min(104, Math.max(66, 58 + s.toon.stats.skillCheck * 9));
        const gapY = 22 + Math.random() * (156 - gapH);
        sim.pipes.push({ x: 450, w: 28, gapY, gapH, passed: false, hasCoin: sim.coinToggle, coinCollected: false });
        sim.coinToggle = !sim.coinToggle;
        sim.pipeSpawnTimer = 1.65;
      }

      let crashed = sim.birdY < 10 || sim.birdY > 190;
      sim.pipes.forEach((p) => {
        p.x -= 135 * dt;
        const inX = 90 + 11 > p.x && 90 - 11 < p.x + p.w;
        if (inX && (sim.birdY - 8 < p.gapY || sim.birdY + 8 > p.gapY + p.gapH)) {
          crashed = true;
        }
        if (p.hasCoin && !p.coinCollected) {
          const cx = p.x + p.w / 2;
          const cy = p.gapY + p.gapH / 2;
          if (Math.hypot(90 - cx, sim.birdY - cy) < 20) {
            p.coinCollected = true;
            sim.greatCount += 1;
            sim.progress = Math.min(45, sim.progress + s.greatUnits);
            simSfx.coin();
            setSimFeedback(`<strong>COIN GRABBED! (GREAT JOB)</strong> +${((s.greatUnits / 45) * 100).toFixed(1)}% progress!`, 'great');
          }
        }
        if (!p.passed && p.x + p.w < 78) {
          p.passed = true;
          if (!p.coinCollected) {
            sim.goodCount += 1;
            simSfx.good();
            setSimFeedback('<strong>GOOD JOB!</strong> Cleared seaweed gap!', 'good');
          }
        }
      });
      sim.pipes = sim.pipes.filter((p) => p.x + p.w > -20);

      if (crashed) {
        sim.missCount += 1;
        simSfx.miss();
        updateSimScoreboard();
        renderSimStage();
        stopMachineSim(true);
        setSimFeedback('<strong>GAME OVER!</strong> Hit seaweed/border — Twisteds alerted! Press Resume or Reset to try again.', 'miss');
        sim.birdY = 100;
        sim.birdVy = 0;
        sim.pipes = [];
        return;
      }
    }

    simSfx.updateHum(Math.min(1, sim.progress / 45), sim.sprinting);

    if (sim.progress >= 45) {
      sim.progress = 45;
      updateSimScoreboard();
      renderSimStage();
      stopMachineSim(true);
      simSfx.complete();
      setSimFeedback(
        `<strong>MACHINE 100% COMPLETE!</strong> Finished in <strong>${sim.elapsed.toFixed(1)}s</strong> (${sim.greatCount} Great, ${sim.goodCount} Good, ${sim.missCount} Miss).`,
        'great'
      );
      return;
    }

    updateSimScoreboard();
    renderSimStage();
    sim.rafId = requestAnimationFrame(tickMachineSim);
  }

  function initMachineSimulator() {
    if (simToonSelectEl) {
      const sorted = [...PLAYABLE_TOONS].sort((a, b) => a.name.localeCompare(b.name));
      simToonSelectEl.innerHTML = sorted
        .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)} (EXT ${t.stats.extractionSpeed}★ · SC ${t.stats.skillCheck}★ · SPD ${t.stats.movementSpeed}★)</option>`)
        .join('');
      simToonSelectEl.value = state.simToonId;
    }
    syncSimModeUI();
    updateSimStatChips();
    resetMachineSim();
  }

  // ========================================================================
  // 8. EVENT WIRING
  // ========================================================================
  function bindEvents() {
    // Hub tabs
    hubTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => switchHub(tab.dataset.hub));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); switchHub(hubTabs[(idx + 1) % hubTabs.length].dataset.hub, { focusTab: true }); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); switchHub(hubTabs[(idx - 1 + hubTabs.length) % hubTabs.length].dataset.hub, { focusTab: true }); }
        else if (e.key === 'Home') { e.preventDefault(); switchHub(hubTabs[0].dataset.hub, { focusTab: true }); }
        else if (e.key === 'End') { e.preventDefault(); switchHub(hubTabs[hubTabs.length - 1].dataset.hub, { focusTab: true }); }
      });
    });

    Object.entries(hubPanels).forEach(([key, panel]) => {
      panel?.addEventListener('beforematch', () => switchHub(key));
    });

    // Machines sub-tabs (Visual Guide vs Practice Sandbox)
    function switchMachineSubtab(subtabKey, { focusTab = false } = {}) {
      const targetKey = subtabKey === 'sim' ? 'sim' : 'guide';
      if (targetKey !== 'sim' && sim.running) {
        stopMachineSim(true);
      }
      machineSubtabs.forEach((tab) => {
        const isActive = tab.dataset.machineSubtab === targetKey;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (isActive && focusTab) tab.focus();
      });
      Object.entries(machineSubpanels).forEach(([key, panel]) => {
        if (!panel) return;
        if (key === targetKey) panel.removeAttribute('hidden');
        else panel.setAttribute('hidden', 'until-found');
      });
    }

    machineSubtabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => switchMachineSubtab(tab.dataset.machineSubtab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
          e.preventDefault();
          let nextIdx = idx;
          if (e.key === 'ArrowRight') nextIdx = (idx + 1) % machineSubtabs.length;
          else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + machineSubtabs.length) % machineSubtabs.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = machineSubtabs.length - 1;
          switchMachineSubtab(machineSubtabs[nextIdx].dataset.machineSubtab, { focusTab: true });
        }
      });
    });

    Object.entries(machineSubpanels).forEach(([key, panel]) => {
      panel?.addEventListener('beforematch', () => switchMachineSubtab(key));
    });

    // Machines tab controls
    machinePillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-machine-id]');
      if (!btn) return;
      state.activeMachineId = btn.dataset.machineId;
      renderMachinePills();
      renderMachineShowcase();
      const machine = MACHINES.find((m) => m.id === state.activeMachineId);
      if (machine && machine.simulatorType && machine.simulatorType !== state.simMode) {
        state.simMode = machine.simulatorType;
        syncSimModeUI();
        resetMachineSim();
      }
    });

    machineShowcaseEl?.addEventListener('click', (e) => {
      const practiceBtn = e.target.closest('button[data-practice-machine]');
      if (practiceBtn) {
        const machine = MACHINES.find((m) => m.id === practiceBtn.dataset.practiceMachine);
        if (machine && machine.simulatorType) {
          state.simMode = machine.simulatorType;
          syncSimModeUI();
          resetMachineSim();
        }
        switchMachineSubtab('sim');
        return;
      }
      const viewBtn = e.target.closest('button[data-machine-view]');
      if (viewBtn) {
        state.machineViewState = viewBtn.dataset.machineView;
        renderMachineShowcase();
        return;
      }
      const trBtn = e.target.closest('button[data-machine-trinket]');
      if (trBtn) {
        const tid = trBtn.dataset.machineTrinket;
        if (!state.loadoutSlots.includes(tid)) toggleEquipTrinket(tid);
        switchHub('trinkets', { scroll: true });
      }
    });

    // Simulator controls
    simSoundBtnEl?.addEventListener('click', () => {
      const next = !simSfx.isEnabled();
      simSfx.setEnabled(next);
      simSoundBtnEl.setAttribute('aria-pressed', String(next));
      simSoundBtnEl.textContent = next ? '🔊 SFX On' : '🔇 SFX Off';
      if (next) simSfx.good();
    });

    simModePillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-sim-mode]');
      if (!btn) return;
      state.simMode = btn.dataset.simMode;
      syncSimModeUI();
      resetMachineSim();
    });

    simToonSelectEl?.addEventListener('change', () => {
      state.simToonId = simToonSelectEl.value;
      updateSimStatChips();
      resetMachineSim();
    });

    simTrinketSelectEl?.addEventListener('change', () => {
      state.simTrinketId = simTrinketSelectEl.value;
      updateSimStatChips();
      resetMachineSim();
    });

    simStartBtnEl?.addEventListener('click', () => {
      if (sim.running) stopMachineSim(true);
      else startMachineSim();
    });

    simActionBtnEl?.addEventListener('click', () => handleSimAction());
    simStageEl?.addEventListener('pointerdown', () => {
      if (sim.running) handleSimAction();
    });
    simResetBtnEl?.addEventListener('click', () => resetMachineSim());

    const setSprinting = (val) => {
      if (state.simMode !== 'treadmill' || !sim.running) return;
      sim.sprinting = val;
      simSprintBtnEl?.classList.toggle('is-sprinting', val);
    };
    simSprintBtnEl?.addEventListener('pointerdown', () => setSprinting(true));
    simSprintBtnEl?.addEventListener('pointerup', () => setSprinting(false));
    simSprintBtnEl?.addEventListener('pointerleave', () => setSprinting(false));

    document.addEventListener('keydown', (e) => {
      if (state.activeHub !== 'machines' || !sim.running) return;
      if (e.target.closest('input, select, textarea')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleSimAction();
      } else if (e.key === 'Shift' && state.simMode === 'treadmill') {
        setSprinting(true);
      }
    });
    document.addEventListener('keyup', (e) => {
      if (e.key === 'Shift') setSprinting(false);
    });

    // Toons filters
    filterPillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      renderFilterPills();
      applyToonFilters();
    });
    searchInputEl?.addEventListener('input', () => {
      state.query = searchInputEl.value;
      if (searchClearEl) searchClearEl.hidden = state.query.length === 0;
      applyToonFilters();
    });
    searchClearEl?.addEventListener('click', () => {
      searchInputEl.value = ''; state.query = ''; searchClearEl.hidden = true; searchInputEl.focus();
      applyToonFilters();
    });
    roleSelectEl?.addEventListener('change', () => { state.role = roleSelectEl.value; applyToonFilters(); });
    sortSelectEl?.addEventListener('change', () => { state.sort = sortSelectEl.value; applyToonFilters(); });

    // Twisteds filters
    twistedPillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-twisted-rarity]');
      if (!btn) return;
      state.twistedRarity = btn.dataset.twistedRarity;
      renderTwistedPills();
      applyTwistedFilters();
    });
    twistedSearchEl?.addEventListener('input', () => {
      state.twistedQuery = twistedSearchEl.value;
      if (twistedSearchClearEl) twistedSearchClearEl.hidden = state.twistedQuery.length === 0;
      applyTwistedFilters();
    });
    twistedSearchClearEl?.addEventListener('click', () => {
      twistedSearchEl.value = ''; state.twistedQuery = ''; twistedSearchClearEl.hidden = true; twistedSearchEl.focus();
      applyTwistedFilters();
    });
    twistedSortEl?.addEventListener('change', () => { state.twistedSort = twistedSortEl.value; applyTwistedFilters(); });

    // Trinkets filters
    trinketPillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-trinket-cat]');
      if (!btn) return;
      state.trinketCat = btn.dataset.trinketCat;
      renderTrinketPills();
      applyTrinketFilters();
    });
    trinketSearchEl?.addEventListener('input', () => {
      state.trinketQuery = trinketSearchEl.value;
      if (trinketSearchClearEl) trinketSearchClearEl.hidden = state.trinketQuery.length === 0;
      applyTrinketFilters();
    });
    trinketSearchClearEl?.addEventListener('click', () => {
      trinketSearchEl.value = ''; state.trinketQuery = ''; trinketSearchClearEl.hidden = true; trinketSearchEl.focus();
      applyTrinketFilters();
    });
    trinketSourceEl?.addEventListener('change', () => { state.trinketSource = trinketSourceEl.value; applyTrinketFilters(); });
    trinketSortEl?.addEventListener('change', () => { state.trinketSort = trinketSortEl.value; applyTrinketFilters(); });
    loadoutToonSelectEl?.addEventListener('change', () => { state.loadoutToonId = loadoutToonSelectEl.value; renderLoadoutTray(); });

    // Compare Calculator controls
    compareFloorEl?.addEventListener('change', () => { state.compareFloor = compareFloorEl.value; renderCompareView(); });
    compareLooeyHeartsEl?.addEventListener('change', () => { state.compareLooeyHearts = Number(compareLooeyHeartsEl.value); renderCompareView(); });
    compareBlackoutEl?.addEventListener('change', () => { state.compareBlackout = compareBlackoutEl.checked; renderCompareView(); });
    comparePanicEl?.addEventListener('change', () => { state.comparePanic = comparePanicEl.checked; renderCompareView(); });
    toggleThirdCompareBtn?.addEventListener('click', () => {
      state.compareCount = state.compareCount === 3 ? 2 : 3;
      renderCompareView();
    });
    compareGridEl?.addEventListener('change', (e) => {
      const sel = e.target.closest('select[data-cmp-idx]');
      if (!sel) return;
      const idx = Number(sel.dataset.cmpIdx);
      const field = sel.dataset.cmpField;
      state.compareCols[idx][field] = sel.value;
      renderCompareView();
    });

    // Squad Builder controls
    squadSearchInputEl?.addEventListener('input', () => {
      state.squadSearch = squadSearchInputEl.value;
      renderSquadBuilder();
    });

    // Reference Hub controls
    refTypePillsEl?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-ref-type]');
      if (!btn) return;
      state.refType = btn.dataset.refType;
      refTypePillsEl.querySelectorAll('button[data-ref-type]').forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.refType === state.refType ? 'true' : 'false');
      });
      renderReferenceHub();
    });
    refSearchEl?.addEventListener('input', () => {
      state.refQuery = refSearchEl.value;
      if (refSearchClearEl) refSearchClearEl.hidden = state.refQuery.length === 0;
      renderReferenceHub();
    });
    refSearchClearEl?.addEventListener('click', () => {
      refSearchEl.value = ''; state.refQuery = ''; refSearchClearEl.hidden = true; refSearchEl.focus();
      renderReferenceHub();
    });

    // Mastery checklist changes inside dialog
    dialogBodyEl?.addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-mastery-char]');
      if (!cb) return;
      const cid = cb.dataset.masteryChar;
      const idx = Number(cb.dataset.masteryIdx);
      const curr = new Set(Array.isArray(state.masteryChecks[cid]) ? state.masteryChecks[cid] : []);
      if (cb.checked) curr.add(idx);
      else curr.delete(idx);
      state.masteryChecks[cid] = [...curr].sort((a, b) => a - b);
      saveMasteryProgress(state.masteryChecks);
      populateDialog(cid, 'mastery');
    });

    // Skin preview selection & cycling inside dialog
    dialogBodyEl?.addEventListener('click', (e) => {
      const skinBtn = e.target.closest('button[data-preview-skin]');
      if (skinBtn && state.activeDialogId) {
        updateDialogSkinPreview(state.activeDialogId, skinBtn.dataset.previewSkin);
        return;
      }
      const stepBtn = e.target.closest('button[data-skin-step]');
      if (stepBtn && state.activeDialogId) {
        const skins = MASTERY[state.activeDialogId]?.skins || ['Default'];
        if (skins.length > 1) {
          const currIdx = Math.max(0, skins.indexOf(getActiveSkinName(state.activeDialogId)));
          const delta = Number(stepBtn.dataset.skinStep) || 1;
          const nextIdx = (currIdx + delta + skins.length) % skins.length;
          updateDialogSkinPreview(state.activeDialogId, skins[nextIdx]);
        }
      }
    });

    // Mobile navigation drawer (<dialog> + scroll-snap swipe-to-dismiss)
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');
    const mobileNavOpenBtn = document.getElementById('mobileNavOpen');
    const mobileNavCloseBtn = document.getElementById('mobileNavClose');
    const mobileNavScroller = mobileNavDrawer?.querySelector('.mobile-nav-scroller');
    const mobileNavSheet = mobileNavDrawer?.querySelector('.mobile-nav-sheet');

    if (mobileNavDrawer && mobileNavOpenBtn && mobileNavCloseBtn && mobileNavScroller && mobileNavSheet) {
      let drawerClosing = false;

      async function openMobileDrawer() {
        drawerClosing = false;
        mobileNavDrawer.showModal();
        mobileNavScroller.scrollTo({ left: 0, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        mobileNavScroller.scrollTo({ left: mobileNavScroller.scrollWidth, behavior: 'auto' });
      }

      function closeMobileDrawer() {
        if (!mobileNavDrawer.open || drawerClosing) return;
        drawerClosing = true;
        mobileNavScroller.scrollTo({ left: 0, behavior: 'auto' });
      }

      const visibleThreshold = 1 / Math.max(320, window.innerWidth);
      const drawerObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          if (!entry) return;
          if (entry.intersectionRatio < visibleThreshold && mobileNavDrawer.open && drawerClosing) {
            drawerClosing = false;
            mobileNavDrawer.close();
            mobileNavOpenBtn.setAttribute('aria-expanded', 'false');
          } else if (entry.intersectionRatio === 1) {
            mobileNavOpenBtn.setAttribute('aria-expanded', 'true');
          } else if (entry.intersectionRatio < visibleThreshold && mobileNavDrawer.open && mobileNavOpenBtn.getAttribute('aria-expanded') === 'true') {
            mobileNavDrawer.close();
            mobileNavOpenBtn.setAttribute('aria-expanded', 'false');
          }
        },
        { root: mobileNavDrawer, threshold: [visibleThreshold, 1] }
      );
      drawerObserver.observe(mobileNavSheet);

      if (!CSS.supports('animation-timeline: scroll()')) {
        mobileNavScroller.addEventListener('scroll', () => {
          const w = mobileNavSheet.offsetWidth || 1;
          const ratio = Math.max(0, Math.min(1, mobileNavScroller.scrollLeft / w));
          mobileNavDrawer.style.setProperty('--drawer-backdrop', String(ratio));
        });
      }

      mobileNavOpenBtn.addEventListener('click', openMobileDrawer);
      mobileNavCloseBtn.addEventListener('click', closeMobileDrawer);
      mobileNavDrawer.addEventListener('click', (e) => {
        if (!mobileNavSheet.contains(e.target)) closeMobileDrawer();
      });
      mobileNavDrawer.addEventListener('cancel', (e) => {
        if (e.cancelable) {
          e.preventDefault();
          closeMobileDrawer();
        }
      });
      mobileNavDrawer.addEventListener('close', () => {
        drawerClosing = false;
        mobileNavOpenBtn.setAttribute('aria-expanded', 'false');
      });
      mobileNavSheet.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-open-hub]');
        if (!link) return;
        mobileNavDrawer.close();
      });
    }

    // Global click delegation
    document.addEventListener('click', (e) => {
      const hubBtn = e.target.closest('[data-open-hub]');
      if (hubBtn) {
        if (hubBtn.tagName === 'A') e.preventDefault();
        switchHub(hubBtn.dataset.openHub, { scroll: true });
        return;
      }

      const openToon = e.target.closest('[data-open-toon]');
      if (openToon) {
        openDossier(openToon.dataset.openToon, openToon.dataset.openMode || 'normal');
        return;
      }

      const modeBtn = e.target.closest('[data-dialog-mode]');
      if (modeBtn && state.activeDialogId) {
        populateDialog(state.activeDialogId, modeBtn.dataset.dialogMode);
        dialogBodyEl.scrollTop = 0;
        return;
      }

      const equipBtn = e.target.closest('[data-equip-trinket]');
      if (equipBtn) { toggleEquipTrinket(equipBtn.dataset.equipTrinket); return; }

      const removeSlotBtn = e.target.closest('[data-remove-slot]');
      if (removeSlotBtn) {
        state.loadoutSlots[Number(removeSlotBtn.dataset.removeSlot)] = null;
        renderLoadoutTray();
        renderTrinketGrid();
        return;
      }

      const presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        const p = PRESETS[presetBtn.dataset.preset];
        if (p) {
          state.loadoutToonId = p.toon;
          state.loadoutSlots = [...p.slots];
          if (loadoutToonSelectEl) loadoutToonSelectEl.value = p.toon;
          renderLoadoutTray();
          renderTrinketGrid();
        }
        return;
      }

      const sqAdd = e.target.closest('[data-squad-add]');
      if (sqAdd && state.squad.length < 8) {
        state.squad.push(sqAdd.dataset.squadAdd);
        renderSquadBuilder();
        return;
      }

      const sqRem = e.target.closest('[data-squad-remove]');
      if (sqRem) {
        state.squad.splice(Number(sqRem.dataset.squadRemove), 1);
        renderSquadBuilder();
        return;
      }

      const sqPreset = e.target.closest('[data-squad-preset]');
      if (sqPreset) {
        const p = SQUAD_PRESETS[sqPreset.dataset.squadPreset];
        if (p) {
          state.squad = [...p];
          renderSquadBuilder();
        }
        return;
      }

      const jumpTrinketBtn = e.target.closest('[data-jump-trinket]');
      if (jumpTrinketBtn) {
        const tid = jumpTrinketBtn.dataset.jumpTrinket;
        const toonId = state.activeDialogId;
        closeTopLayer(dialogEl);
        if (toonId && TOON_BY_ID.get(toonId)?.category !== 'Lethal') {
          state.loadoutToonId = toonId;
          if (loadoutToonSelectEl) loadoutToonSelectEl.value = toonId;
        }
        if (!state.loadoutSlots.includes(tid)) toggleEquipTrinket(tid);
        else renderLoadoutTray();
        switchHub('trinkets', { scroll: true });
      }
    });

    // Dialog Prev / Next / Close & Keyboard
    dialogCloseBtn?.addEventListener('click', () => closeTopLayer(dialogEl));
    dialogPrevBtn?.addEventListener('click', () => {
      if (dialogPrevBtn.dataset.targetId) openDossier(dialogPrevBtn.dataset.targetId, state.dialogMode);
    });
    dialogNextBtn?.addEventListener('click', () => {
      if (dialogNextBtn.dataset.targetId) openDossier(dialogNextBtn.dataset.targetId, state.dialogMode);
    });

    dialogEl?.addEventListener('keydown', (e) => {
      if (e.target.closest('[role="tablist"]')) {
        const modes = ['normal', 'twisted', 'mastery'];
        const currIdx = modes.indexOf(state.dialogMode);
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextIdx = (currIdx + (e.key === 'ArrowRight' ? 1 : -1) + modes.length) % modes.length;
          populateDialog(state.activeDialogId, modes[nextIdx]);
          dialogModeTabs[nextIdx]?.focus();
          return;
        }
      }
      if (e.target.closest('.skins-chip-list') && state.activeDialogId) {
        const skins = MASTERY[state.activeDialogId]?.skins || ['Default'];
        if (skins.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
          e.preventDefault();
          e.stopPropagation();
          const currIdx = Math.max(0, skins.indexOf(getActiveSkinName(state.activeDialogId)));
          const nextIdx = (currIdx + (e.key === 'ArrowRight' ? 1 : -1) + skins.length) % skins.length;
          updateDialogSkinPreview(state.activeDialogId, skins[nextIdx]);
          const btns = dialogBodyEl?.querySelectorAll('button[data-preview-skin]');
          btns?.[nextIdx]?.focus();
          return;
        }
      }
      if (e.key === 'ArrowLeft' && dialogPrevBtn?.dataset.targetId) {
        openDossier(dialogPrevBtn.dataset.targetId, state.dialogMode);
      } else if (e.key === 'ArrowRight' && dialogNextBtn?.dataset.targetId) {
        openDossier(dialogNextBtn.dataset.targetId, state.dialogMode);
      }
    });

    dialogEl?.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialogEl);
      }
    });

    dialogEl?.addEventListener('close', () => {
      dialogEl.returnValue = '';
      state.activeDialogId = null;
    });

    if (!('closedBy' in HTMLDialogElement.prototype) && dialogEl) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialogEl.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialogEl); });
      dialogEl.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e, dialogEl)) dialogEl.close(); });
    }
  }

  // Initialize All Modules
  renderFilterPills();
  applyToonFilters();
  renderTwistedPills();
  applyTwistedFilters();
  populateLoadoutToonSelect();
  renderLoadoutTray();
  renderTrinketPills();
  applyTrinketFilters();
  renderCompareView();
  renderSquadBuilder();
  renderReferenceHub();
  renderMachinePills();
  renderMachineShowcase();
  initMachineSimulator();
  bindEvents();
})();
