import { ESTACIONES, RECETAS } from './data/recetas.js';

const CATEGORIAS = ['Todas', 'Entrante', 'Cuchara', 'Principal', 'Postre'];
const STORAGE_KEY = 'de_temporada_favoritas_v1';

const state = {
  estacion: 'todas',
  categoria: 'Todas',
  busqueda: '',
  soloFavoritas: false,
  soloTop: false,
  soloMuyFaciles: false,
  soloRapidas: false,
  orden: 'top',
  favoritas: loadFavoritas(),
  recetaActiva: null,
  racionesActuales: 4
};

// Temporizadores activos por índice de paso
const activeTimers = new Map();

// Referencias DOM
const dom = {
  seasonNav: document.getElementById('season-nav'),
  seasonBanner: document.getElementById('season-banner'),
  seasonBannerImg: document.getElementById('season-banner-img'),
  seasonBannerMonths: document.getElementById('season-banner-months'),
  seasonBannerTitle: document.getElementById('season-banner-title'),
  seasonBannerLema: document.getElementById('season-banner-lema'),
  seasonBannerDespensa: document.getElementById('season-banner-despensa'),
  categoryPills: document.getElementById('category-pills'),
  searchInput: document.getElementById('search-input'),
  searchClear: document.getElementById('search-clear'),
  filterTopBtn: document.getElementById('filter-top-btn'),
  filterEasyBtn: document.getElementById('filter-easy-btn'),
  filterFastBtn: document.getElementById('filter-fast-btn'),
  sortSelect: document.getElementById('sort-select'),
  resultsCount: document.getElementById('results-count'),
  favFilterBtn: document.getElementById('fav-filter-btn'),
  favCount: document.getElementById('fav-count'),
  recipesGrid: document.getElementById('recipes-grid'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  modalTopbarSeason: document.getElementById('modal-topbar-season'),
  modalFavBtn: document.getElementById('modal-fav-btn'),
  modalPrintBtn: document.getElementById('modal-print-btn'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalContent: document.getElementById('modal-content')
};

function loadFavoritas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFavoritas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.favoritas]));
  } catch {
    // Silencioso si localStorage no está disponible
  }
}

function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

// Formatea cantidades escaladas en fracciones limpias de cocina
function formatCantidad(cantidadBase, racionesBase, racionesActuales) {
  if (cantidadBase === null || cantidadBase === undefined) return '';
  const val = (cantidadBase * racionesActuales) / racionesBase;
  if (val >= 100) return String(Math.round(val / 5) * 5);
  if (val >= 10) return String(Math.round(val));

  const entero = Math.floor(val);
  const frac = val - entero;
  const fracciones = [
    [0, ''],
    [0.25, '¼'],
    [0.33, '⅓'],
    [0.5, '½'],
    [0.66, '⅔'],
    [0.75, '¾'],
    [1, '']
  ];

  let mejor = fracciones[0];
  let minDiff = Infinity;
  for (const f of fracciones) {
    const diff = Math.abs(frac - f[0]);
    if (diff < minDiff) {
      minDiff = diff;
      mejor = f;
    }
  }

  if (mejor[0] === 1) return String(entero + 1);
  if (entero === 0 && mejor[1]) return mejor[1];
  if (entero > 0 && mejor[1]) return `${entero} ${mejor[1]}`;
  return String(Math.max(0.25, Math.round(val * 10) / 10)).replace('.', ',');
}

// Índice combinado de calidad de sabor y facilidad para ordenar
function qualityScore(r) {
  const saborScore = (r.sabor || 9) * 10;
  const easeBonus = r.dificultad === 'Muy fácil' ? 6 : 0;
  const topBonus = r.imprescindible ? 8 : 0;
  const speedBonus = Math.max(0, 45 - r.tiempo) * 0.1;
  return saborScore + easeBonus + topBonus + speedBonus;
}

function renderSeasonNav() {
  const items = [
    { id: 'todas', nombre: 'Todas las estaciones', count: RECETAS.length },
    ...Object.values(ESTACIONES).map((est) => ({
      id: est.id,
      nombre: est.nombre,
      count: RECETAS.filter((r) => r.estacion === est.id).length
    }))
  ];

  dom.seasonNav.innerHTML = items
    .map(
      (item) => `
      <button type="button" class="season-tab ${state.estacion === item.id ? 'active' : ''}" data-season="${item.id}">
        <span>${item.nombre}</span>
        <span class="count">${item.count}</span>
      </button>
    `
    )
    .join('');

  dom.seasonNav.querySelectorAll('.season-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.estacion = btn.dataset.season;
      document.body.dataset.season = state.estacion;
      renderAll();
    });
  });
}

function renderSeasonBanner() {
  if (state.estacion === 'todas') {
    dom.seasonBanner.hidden = true;
    return;
  }
  const est = ESTACIONES[state.estacion];
  dom.seasonBanner.hidden = false;
  dom.seasonBannerImg.src = est.imagen;
  dom.seasonBannerImg.alt = `Mesa de cocina de temporada de ${est.nombre}`;
  dom.seasonBannerMonths.textContent = est.meses;
  dom.seasonBannerTitle.textContent = `Despensa de ${est.nombre}`;
  dom.seasonBannerLema.textContent = est.lema;
  dom.seasonBannerDespensa.innerHTML = est.despensa
    .map((ing) => `<button type="button" class="despensa-chip" data-ing="${ing}">${ing}</button>`)
    .join('');

  dom.seasonBannerDespensa.querySelectorAll('.despensa-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const keyword = chip.dataset.ing.split(' ')[0];
      state.busqueda = keyword;
      dom.searchInput.value = keyword;
      dom.searchClear.hidden = false;
      renderRecipes();
    });
  });
}

function renderCategories() {
  dom.categoryPills.innerHTML = CATEGORIAS.map(
    (cat) => `
    <button type="button" class="cat-pill ${state.categoria === cat ? 'active' : ''}" data-cat="${cat}">
      ${cat}
    </button>
  `
  ).join('');

  dom.categoryPills.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.categoria = btn.dataset.cat;
      renderCategories();
      renderRecipes();
    });
  });
}

function syncQualityButtons() {
  dom.filterTopBtn.setAttribute('aria-pressed', String(state.soloTop));
  dom.filterEasyBtn.setAttribute('aria-pressed', String(state.soloMuyFaciles));
  dom.filterFastBtn.setAttribute('aria-pressed', String(state.soloRapidas));
  dom.sortSelect.value = state.orden;
}

function getFilteredRecipes() {
  const q = normalizeText(state.busqueda.trim());
  const filtered = RECETAS.filter((r) => {
    if (state.estacion !== 'todas' && r.estacion !== state.estacion) return false;
    if (state.categoria !== 'Todas' && r.categoria !== state.categoria) return false;
    if (state.soloFavoritas && !state.favoritas.has(r.id)) return false;
    if (state.soloTop && !r.imprescindible) return false;
    if (state.soloMuyFaciles && r.dificultad !== 'Muy fácil') return false;
    if (state.soloRapidas && r.tiempo > 25) return false;
    if (q) {
      const searchable = normalizeText(
        [
          r.titulo,
          r.subtitulo,
          r.categoria,
          ESTACIONES[r.estacion].nombre,
          ...r.ingredientesEstrella,
          ...r.ingredientes.map((i) => i.nombre)
        ].join(' ')
      );
      if (!searchable.includes(q)) return false;
    }
    return true;
  });

  return filtered.sort((a, b) => {
    if (state.orden === 'sabor') {
      return (b.sabor || 9) - (a.sabor || 9) || a.tiempo - b.tiempo;
    }
    if (state.orden === 'rapidas') {
      return a.tiempo - b.tiempo || (b.sabor || 9) - (a.sabor || 9);
    }
    // 'top': mejor relación sabor y facilidad
    return qualityScore(b) - qualityScore(a);
  });
}

function renderRecipes() {
  const lista = getFilteredRecipes();
  dom.favCount.textContent = String(state.favoritas.size);
  dom.favFilterBtn.setAttribute('aria-pressed', String(state.soloFavoritas));
  dom.resultsCount.textContent = `${lista.length} ${lista.length === 1 ? 'receta' : 'recetas'}`;
  syncQualityButtons();

  if (lista.length === 0) {
    dom.recipesGrid.innerHTML = '';
    dom.emptyState.hidden = false;
    return;
  }

  dom.emptyState.hidden = true;
  dom.recipesGrid.innerHTML = lista
    .map((r) => {
      const est = ESTACIONES[r.estacion];
      const isFav = state.favoritas.has(r.id);
      const saborTxt = String(r.sabor || 9).replace('.', ',');
      return `
        <article class="recipe-card" data-id="${r.id}" style="--card-accent:${est.acento}; --card-soft:${est.fondoSuave};" tabindex="0" role="button" aria-label="Abrir receta: ${r.titulo}">
          <div>
            <div class="card-meta-top">
              <div class="card-badges">
                <span class="season-tag">${est.nombre}</span>
                <span class="category-tag">${r.categoria}</span>
                <span class="sabor-badge" title="Calidad de sabor">Sabor ${saborTxt}/10</span>
                ${r.imprescindible ? '<span class="top-badge" title="Top sabor y facilidad">★ Top</span>' : ''}
              </div>
              <button type="button" class="card-fav-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${r.id}" aria-label="${isFav ? 'Quitar de favoritas' : 'Guardar en favoritas'}" aria-pressed="${isFav}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <h3>${r.titulo}</h3>
            <p class="recipe-card-sub">${r.subtitulo}</p>
            <div class="card-stars">
              ${r.ingredientesEstrella.map((ing) => `<span class="star-ing">${ing}</span>`).join('')}
            </div>
          </div>
          <div class="card-footer">
            <div class="card-specs">
              <span>${r.tiempo} min</span>
              <span>·</span>
              <span>${r.dificultad}</span>
              <span>·</span>
              <span>${r.raciones} rac.</span>
            </div>
            <span class="card-cta">Ver receta →</span>
          </div>
        </article>
      `;
    })
    .join('');

  dom.recipesGrid.querySelectorAll('.recipe-card').forEach((card) => {
    const open = () => openRecipe(card.dataset.id);
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-fav-btn')) return;
      open();
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  dom.recipesGrid.querySelectorAll('.card-fav-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorita(btn.dataset.favId);
    });
  });
}

function toggleFavorita(id) {
  if (state.favoritas.has(id)) {
    state.favoritas.delete(id);
  } else {
    state.favoritas.add(id);
  }
  saveFavoritas();
  renderRecipes();
  if (state.recetaActiva && state.recetaActiva.id === id) {
    updateModalFavButton();
  }
}

function updateModalFavButton() {
  if (!state.recetaActiva) return;
  const isFav = state.favoritas.has(state.recetaActiva.id);
  dom.modalFavBtn.textContent = isFav ? '♥ Guardada' : '♡ Guardar';
  dom.modalFavBtn.style.color = isFav ? '#c4452b' : '';
}

function clearAllTimers() {
  for (const timer of activeTimers.values()) {
    clearInterval(timer.intervalId);
  }
  activeTimers.clear();
}

function playBell() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
  } catch {
    // Sin audio si el navegador lo bloquea
  }
}

function openRecipe(id) {
  const receta = RECETAS.find((r) => r.id === id);
  if (!receta) return;
  clearAllTimers();
  state.recetaActiva = receta;
  state.racionesActuales = receta.raciones;

  const est = ESTACIONES[receta.estacion];
  dom.modalBackdrop.style.setProperty('--accent', est.acento);
  dom.modalBackdrop.style.setProperty('--accent-soft', est.fondoSuave);
  dom.modalTopbarSeason.textContent = `${est.nombre} · ${receta.categoria}`;
  updateModalFavButton();

  renderModalContent();
  dom.modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  dom.modalCloseBtn.focus();
}

function closeRecipe() {
  clearAllTimers();
  dom.modalBackdrop.hidden = true;
  document.body.style.overflow = '';
  state.recetaActiva = null;
}

function renderIngredientsHTML(receta) {
  let html = '';
  let currentGroup = null;
  let listOpen = false;

  receta.ingredientes.forEach((ing, idx) => {
    if (ing.grupo && ing.grupo !== currentGroup) {
      if (listOpen) html += '</ul>';
      currentGroup = ing.grupo;
      html += `<p class="ing-group-title">${ing.grupo}</p><ul class="ingredients-list">`;
      listOpen = true;
    } else if (!listOpen) {
      html += '<ul class="ingredients-list">';
      listOpen = true;
    }

    const qty = formatCantidad(ing.cantidad, receta.raciones, state.racionesActuales);
    const qtyStr = qty ? `<span class="ing-qty">${qty}${ing.unidad ? ' ' + ing.unidad : ''}</span> ` : '';
    const noteStr = ing.nota ? ` <span class="ing-note">(${ing.nota})</span>` : '';

    html += `
      <li class="ing-item">
        <label>
          <input type="checkbox" id="ing-${idx}" />
          <span>${qtyStr}${ing.nombre}${noteStr}</span>
        </label>
      </li>
    `;
  });

  if (listOpen) html += '</ul>';
  return html;
}

function renderModalContent() {
  const r = state.recetaActiva;
  const est = ESTACIONES[r.estacion];
  const saborTxt = String(r.sabor || 9).replace('.', ',');

  dom.modalContent.innerHTML = `
    <header class="modal-header">
      <p class="modal-kicker">${est.nombre} · ${r.categoria}${r.imprescindible ? ' · ★ Top sabor y facilidad' : ''}</p>
      <h2 id="modal-title">${r.titulo}</h2>
      <p class="modal-sub">${r.subtitulo}</p>
      <div class="modal-specs">
        <span><strong>Calidad de sabor:</strong> ${saborTxt}/10</span>
        <span><strong>Facilidad:</strong> ${r.dificultad}</span>
        <span><strong>Tiempo total:</strong> ${r.tiempo} min</span>
        <span><strong>Frente al fuego:</strong> ${r.tiempoActivo} min</span>
      </div>
    </header>

    <section class="why-box">
      <h3>Por qué funciona esta receta</h3>
      <p>${r.porQueFunciona}</p>
    </section>

    <div class="recipe-body-grid">
      <aside class="ingredients-panel">
        <div class="ingredients-header">
          <h3>Ingredientes</h3>
          <div class="servings-control" aria-label="Ajustar raciones">
            <button type="button" class="servings-btn" id="servings-minus" aria-label="Reducir raciones">−</button>
            <span class="servings-value" id="servings-value">${state.racionesActuales} rac.</span>
            <button type="button" class="servings-btn" id="servings-plus" aria-label="Aumentar raciones">+</button>
          </div>
        </div>
        <div id="ingredients-list-container">
          ${renderIngredientsHTML(r)}
        </div>
      </aside>

      <section class="steps-panel">
        <h3>Elaboración paso a paso</h3>
        <ol class="steps-list">
          ${r.pasos
            .map(
              (paso, idx) => `
              <li class="step-card">
                <div class="step-head">
                  <div class="step-title-wrap">
                    <span class="step-num">0${idx + 1}</span>
                    <h4 class="step-title">${paso.titulo}</h4>
                  </div>
                  ${
                    paso.minutos
                      ? `<button type="button" class="timer-btn" data-step-idx="${idx}" data-minutes="${paso.minutos}">⏱ ${paso.minutos} min</button>`
                      : ''
                  }
                </div>
                <p class="step-text">${paso.texto}</p>
                ${paso.clave ? `<p class="step-clave"><strong>Punto clave:</strong> ${paso.clave}</p>` : ''}
              </li>
            `
            )
            .join('')}
        </ol>
      </section>
    </div>

    <section class="chef-notes" aria-label="Notas de cocina">
      <div class="note-box">
        <h4>Truco del chef</h4>
        <p>${r.trucoChef}</p>
      </div>
      <div class="note-box">
        <h4>Variante rápida</h4>
        <p>${r.variante}</p>
      </div>
      <div class="note-box">
        <h4>Maridaje ideal</h4>
        <p>${r.maridaje}</p>
      </div>
    </section>
  `;

  const minusBtn = document.getElementById('servings-minus');
  const plusBtn = document.getElementById('servings-plus');
  const updateServings = (delta) => {
    const next = Math.min(12, Math.max(1, state.racionesActuales + delta));
    if (next === state.racionesActuales) return;
    state.racionesActuales = next;
    document.getElementById('servings-value').textContent = `${next} rac.`;
    document.getElementById('ingredients-list-container').innerHTML = renderIngredientsHTML(r);
  };
  minusBtn.addEventListener('click', () => updateServings(-1));
  plusBtn.addEventListener('click', () => updateServings(1));

  dom.modalContent.querySelectorAll('.timer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.stepIdx;
      const mins = Number(btn.dataset.minutes);

      if (activeTimers.has(idx)) {
        clearInterval(activeTimers.get(idx).intervalId);
        activeTimers.delete(idx);
        btn.classList.remove('running', 'done');
        btn.textContent = `⏱ ${mins} min`;
        return;
      }

      let remaining = mins * 60;
      const formatTime = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
      };

      btn.classList.add('running');
      btn.textContent = `⏱ ${formatTime(remaining)}`;

      const intervalId = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(intervalId);
          activeTimers.delete(idx);
          btn.classList.remove('running');
          btn.classList.add('done');
          btn.textContent = '✓ ¡Listo!';
          playBell();
        } else {
          btn.textContent = `⏱ ${formatTime(remaining)}`;
        }
      }, 1000);

      activeTimers.set(idx, { intervalId });
    });
  });
}

function renderAll() {
  renderSeasonNav();
  renderSeasonBanner();
  renderCategories();
  renderRecipes();
}

// Listeners globales
dom.searchInput.addEventListener('input', (e) => {
  state.busqueda = e.target.value;
  dom.searchClear.hidden = !state.busqueda;
  renderRecipes();
});

dom.searchClear.addEventListener('click', () => {
  state.busqueda = '';
  dom.searchInput.value = '';
  dom.searchClear.hidden = true;
  renderRecipes();
  dom.searchInput.focus();
});

dom.filterTopBtn.addEventListener('click', () => {
  state.soloTop = !state.soloTop;
  renderRecipes();
});

dom.filterEasyBtn.addEventListener('click', () => {
  state.soloMuyFaciles = !state.soloMuyFaciles;
  renderRecipes();
});

dom.filterFastBtn.addEventListener('click', () => {
  state.soloRapidas = !state.soloRapidas;
  renderRecipes();
});

dom.sortSelect.addEventListener('change', (e) => {
  state.orden = e.target.value;
  renderRecipes();
});

dom.favFilterBtn.addEventListener('click', () => {
  state.soloFavoritas = !state.soloFavoritas;
  renderRecipes();
});

dom.resetFiltersBtn.addEventListener('click', () => {
  state.estacion = 'todas';
  state.categoria = 'Todas';
  state.busqueda = '';
  state.soloFavoritas = false;
  state.soloTop = false;
  state.soloMuyFaciles = false;
  state.soloRapidas = false;
  state.orden = 'top';
  dom.searchInput.value = '';
  dom.searchClear.hidden = true;
  document.body.dataset.season = 'todas';
  renderAll();
});

dom.modalCloseBtn.addEventListener('click', closeRecipe);
dom.modalBackdrop.addEventListener('click', (e) => {
  if (e.target === dom.modalBackdrop) closeRecipe();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dom.modalBackdrop.hidden) closeRecipe();
});

dom.modalFavBtn.addEventListener('click', () => {
  if (state.recetaActiva) toggleFavorita(state.recetaActiva.id);
});

dom.modalPrintBtn.addEventListener('click', () => window.print());

renderAll();
