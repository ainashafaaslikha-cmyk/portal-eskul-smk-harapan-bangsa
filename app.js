/**
 * Portal Sistem Informasi Organisasi & Ekstrakurikuler
 * SMK HARAPAN BANGSA — Controller SPA (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. STATE & ELEMENT REFERENCES
  // =========================================================
  const state = {
    searchQuery: '',
    selectedCategory: 'ALL',
    selectedDay: 'ALL',
    activeItem: null
  };

  const els = {
    // Theme & Mobile Menu
    themeToggle: document.getElementById('theme-toggle'),
    themeLabel: document.getElementById('theme-label'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileMenu: document.getElementById('mobile-menu'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),

    // Filters & Catalog
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    dayFilter: document.getElementById('day-filter'),
    filterPills: document.querySelectorAll('.filter-pill'),
    catalogGrid: document.getElementById('catalog-grid'),
    emptyState: document.getElementById('empty-state'),
    resetFilterBtn: document.getElementById('reset-filter-btn'),
    resultCount: document.getElementById('result-count'),

    // Modal
    modal: document.getElementById('detail-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalFooterCloseBtn: document.getElementById('modal-footer-close-btn'),
    modalIconBox: document.getElementById('modal-icon-box'),
    modalBadges: document.getElementById('modal-badges'),
    modalTitle: document.getElementById('modal-title'),
    modalKegiatan: document.getElementById('modal-kegiatan'),
    modalKelebihan: document.getElementById('modal-kelebihan'),
    modalPembina: document.getElementById('modal-pembina'),
    modalJadwal: document.getElementById('modal-jadwal'),
    copyInfoBtn: document.getElementById('copy-info-btn'),

    // Toast
    toast: document.getElementById('toast-notification'),
    toastMessage: document.getElementById('toast-message')
  };

  let toastTimer = null;

  // =========================================================
  // 2. THEME MANAGEMENT (LIGHT / DARK MODE)
  // =========================================================
  function syncThemeLabel() {
    const isDark = document.documentElement.classList.contains('dark');
    if (els.themeLabel) {
      els.themeLabel.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
    }
  }

  function toggleTheme() {
    const html = document.documentElement;
    const isNowDark = html.classList.toggle('dark');
    try {
      localStorage.setItem('smkhb_theme', isNowDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage access errors
    }
    syncThemeLabel();
  }

  syncThemeLabel();
  if (els.themeToggle) {
    els.themeToggle.addEventListener('click', toggleTheme);
  }

  // Mobile Menu Toggle
  if (els.mobileMenuBtn && els.mobileMenu) {
    els.mobileMenuBtn.addEventListener('click', () => {
      const isHidden = els.mobileMenu.classList.toggle('hidden');
      els.mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    els.mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        els.mobileMenu.classList.add('hidden');
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================
  // 3. FILTER & RENDER LOGIC
  // =========================================================
  function updatePillStyles() {
    els.filterPills.forEach((pill) => {
      const isActive = pill.dataset.category === state.selectedCategory;
      pill.setAttribute('aria-selected', String(isActive));

      if (isActive) {
        pill.className =
          'filter-pill shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all bg-[#1E3A8A] text-white shadow-md shadow-blue-900/20 dark:bg-amber-500 dark:text-slate-950 dark:shadow-amber-500/20';
      } else {
        pill.className =
          'filter-pill shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700';
      }
    });
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();

    return PORTAL_DATA.filter((item) => {
      // Category filter
      let matchesCategory = true;
      if (state.selectedCategory === 'ORGANISASI') {
        matchesCategory = item.jenis === 'ORGANISASI';
      } else if (state.selectedCategory === 'EKSTRAKURIKULER') {
        matchesCategory = item.jenis === 'EKSTRAKURIKULER';
      } else if (state.selectedCategory !== 'ALL') {
        matchesCategory = item.subKategori === state.selectedCategory;
      }

      // Day filter
      const matchesDay =
        state.selectedDay === 'ALL' || item.hariList.includes(state.selectedDay);

      // Search query filter (nama, deskripsi, hari, pembina, subKategori)
      let matchesSearch = true;
      if (query) {
        const searchableText = [
          item.nama,
          item.namaLengkap,
          item.jenis,
          item.subKategori,
          item.pembina,
          item.hariSingkat,
          item.jadwalLengkap,
          item.ringkasan,
          item.kegiatan
        ]
          .join(' ')
          .toLowerCase();

        matchesSearch = searchableText.includes(query);
      }

      return matchesCategory && matchesDay && matchesSearch;
    });
  }

  function createCardHTML(item) {
    const isOrg = item.jenis === 'ORGANISASI';

    // Contrasting badges & accents between ORGANISASI vs EKSTRAKURIKULER
    const typeBadgeClass = isOrg
      ? 'bg-[#1E3A8A] text-white ring-1 ring-blue-400/30 dark:bg-blue-600 dark:text-white'
      : 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-slate-950 shadow-sm';

    const iconBoxClass = isOrg
      ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-blue-500/20 dark:text-blue-400'
      : 'bg-amber-500/15 text-[#EA580C] dark:bg-amber-400/15 dark:text-amber-400';

    const topAccentClass = isOrg
      ? 'from-[#0F172A] via-[#1E3A8A] to-blue-500'
      : 'from-[#F59E0B] to-[#F97316]';

    const subLabel = !isOrg
      ? `<span class="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">${item.subKategori}</span>`
      : '';

    return `
      <article
        data-id="${item.id}"
        tabindex="0"
        role="button"
        aria-label="Lihat profil lengkap ${item.namaLengkap}"
        class="catalog-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-amber-400/70 dark:hover:border-amber-400/60 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] dark:focus:ring-amber-400"
      >
        <!-- Top Accent Bar -->
        <div class="h-1.5 w-full bg-gradient-to-r ${topAccentClass}"></div>

        <div class="p-6 flex-1 flex flex-col">
          <!-- Badges & Category Icon -->
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase ${typeBadgeClass}">
                ${item.jenis}
              </span>
              ${subLabel}
            </div>
            <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBoxClass} group-hover:scale-110 transition-transform duration-300">
              <i data-lucide="${item.ikon}" class="w-5 h-5"></i>
            </div>
          </div>

          <!-- Title & 2-Line Summary -->
          <h3 class="text-xl font-extrabold text-[#0F172A] dark:text-white tracking-tight group-hover:text-[#1E3A8A] dark:group-hover:text-amber-400 transition-colors">
            ${item.nama}
          </h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
            ${item.ringkasan}
          </p>

          <!-- Meta Info: Hari & Guru Pembina -->
          <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 space-y-2 text-xs sm:text-sm">
            <div class="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <i data-lucide="calendar-days" class="w-4 h-4 shrink-0 text-[#F97316] dark:text-amber-400"></i>
              <span class="font-semibold truncate">Setiap ${item.hariSingkat}</span>
            </div>
            <div class="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <i data-lucide="user-check" class="w-4 h-4 shrink-0 text-[#1E3A8A] dark:text-blue-400"></i>
              <span class="truncate">Pembina: <strong class="text-slate-800 dark:text-slate-200 font-semibold">${item.pembina}</strong></span>
            </div>
          </div>
        </div>

        <!-- Card Footer Action -->
        <div class="px-6 pb-6">
          <span class="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 text-sm font-bold text-[#0F172A] dark:text-white group-hover:bg-[#1E3A8A] group-hover:text-white group-hover:border-[#1E3A8A] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950 dark:group-hover:border-amber-500 transition-colors">
            <span>Lihat Profil Lengkap</span>
            <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-0.5 transition-transform"></i>
          </span>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const items = getFilteredItems();

    if (els.resultCount) {
      els.resultCount.textContent = String(items.length);
    }

    if (items.length === 0) {
      els.catalogGrid.innerHTML = '';
      els.catalogGrid.classList.add('hidden');
      els.emptyState.classList.remove('hidden');
    } else {
      els.emptyState.classList.add('hidden');
      els.catalogGrid.classList.remove('hidden');
      els.catalogGrid.innerHTML = items.map(createCardHTML).join('');
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedCategory = 'ALL';
    state.selectedDay = 'ALL';

    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    els.dayFilter.value = 'ALL';

    updatePillStyles();
    renderCatalog();
  }

  // =========================================================
  // 4. MODAL DETAIL & CLIPBOARD COPY
  // =========================================================
  function openModal(itemId) {
    const item = PORTAL_DATA.find((entry) => entry.id === itemId);
    if (!item) return;

    state.activeItem = item;
    const isOrg = item.jenis === 'ORGANISASI';

    // Set Icon
    els.modalIconBox.className = isOrg
      ? 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A] dark:bg-blue-500/20 dark:text-blue-400'
      : 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-[#EA580C] dark:bg-amber-400/15 dark:text-amber-400';
    els.modalIconBox.innerHTML = `<i data-lucide="${item.ikon}" class="w-6 h-6"></i>`;

    // Set Badges
    const typeBadgeClass = isOrg
      ? 'bg-[#1E3A8A] text-white dark:bg-blue-600'
      : 'bg-gradient-to-r from-[#F59E0B] to-[#F97316] text-slate-950';
    els.modalBadges.innerHTML = `
      <span class="inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide ${typeBadgeClass}">
        ${item.jenis}
      </span>
      <span class="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
        ${item.subKategori}
      </span>
    `;

    // Set Texts
    els.modalTitle.textContent = item.namaLengkap;
    els.modalKegiatan.textContent = item.kegiatan;
    els.modalPembina.textContent = item.pembina;
    els.modalJadwal.textContent = item.jadwalLengkap;

    // Set Benefits List
    els.modalKelebihan.innerHTML = item.kelebihan
      .map(
        (point) => `
        <li class="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
          <span class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-[#D97706] dark:text-amber-400">
            <i data-lucide="check" class="w-3.5 h-3.5"></i>
          </span>
          <span class="leading-relaxed">${point}</span>
        </li>
      `
      )
      .join('');

    // Show Modal
    els.modal.classList.remove('hidden');
    els.modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');

    if (window.lucide) {
      window.lucide.createIcons();
    }

    els.modalCloseBtn.focus();
  }

  function closeModal() {
    els.modal.classList.add('hidden');
    els.modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    state.activeItem = null;
  }

  function showToast(message) {
    els.toastMessage.textContent = message;
    els.toast.classList.remove('opacity-0', 'translate-y-4');
    els.toast.classList.add('opacity-100', 'translate-y-0');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      els.toast.classList.remove('opacity-100', 'translate-y-0');
      els.toast.classList.add('opacity-0', 'translate-y-4');
    }, 2600);
  }

  async function copyActiveInfo() {
    if (!state.activeItem) return;

    const { namaLengkap, jenis, pembina, jadwalLengkap } = state.activeItem;
    const summaryText = [
      `[${jenis}] ${namaLengkap} — SMK HARAPAN BANGSA`,
      `Guru Pembina: ${pembina}`,
      `Jadwal: ${jadwalLengkap}`
    ].join('\n');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        // Fallback for non-secure / file:// contexts
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      showToast('Berhasil disalin!');
    } catch (err) {
      showToast('Gagal menyalin ke clipboard.');
    }
  }

  // =========================================================
  // 5. EVENT LISTENERS
  // =========================================================
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery.trim().length > 0) {
      els.clearSearchBtn.classList.remove('hidden');
    } else {
      els.clearSearchBtn.classList.add('hidden');
    }
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    els.searchInput.focus();
    renderCatalog();
  });

  els.dayFilter.addEventListener('change', (e) => {
    state.selectedDay = e.target.value;
    renderCatalog();
  });

  els.filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.selectedCategory = pill.dataset.category;
      updatePillStyles();
      renderCatalog();
    });
  });

  els.resetFilterBtn.addEventListener('click', resetAllFilters);

  // Event delegation for Catalog Cards (click & keyboard Enter/Space)
  els.catalogGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.catalog-card');
    if (card && card.dataset.id) {
      openModal(card.dataset.id);
    }
  });

  els.catalogGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.catalog-card');
      if (card && card.dataset.id) {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    }
  });

  // Modal Close & Copy Listeners
  els.modalCloseBtn.addEventListener('click', closeModal);
  els.modalFooterCloseBtn.addEventListener('click', closeModal);
  els.modalBackdrop.addEventListener('click', closeModal);
  els.copyInfoBtn.addEventListener('click', copyActiveInfo);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // =========================================================
  // 6. INITIALIZATION
  // =========================================================
  updatePillStyles();
  renderCatalog();
});
