// ============================================================================
// DATA DUMMY AWAL (Untuk pengujian langsung di browser sebelum integrasi DB)
// ============================================================================
const DUMMY_PORTFOLIOS = [
  {
    id: 'dummy-1',
    title: 'Prototipe Script Turn-Based Stance & Guard Break',
    category: 'Game Script',
    summary:
      'Percobaan pertama menulis state machine sederhana untuk sistem pertarungan berbasis giliran dengan mekanik guard break.',
    content:
      'Eksperimen coding script game pertama yang berfokus pada pola serangan musuh dan celah pertahanan.\n\n' +
      'Pemain tidak hanya memilih Attack atau Defend, tetapi harus membaca stance lawan untuk memecahkan guard dan memicu bonus giliran. ' +
      'Struktur logika disusun menggunakan state machine sederhana agar mudah dikembangkan untuk mekanik battle yang lebih kompleks.',
    image_url: '',
    created_at: '2026-12-10T09:00:00.000Z',
  },
  {
    id: 'dummy-2',
    title: 'Simulasi Cooldown & Combo Chain Battle Planner',
    category: 'Battle Mechanics',
    summary:
      'Latihan merancang perhitungan damage berantai dan timer cooldown skill agar ritme pertarungan tidak monoton.',
    content:
      'Mekanik pertarungan sering terasa membosankan jika pemain hanya menekan skill terkuat berulang kali.\n\n' +
      'Pada percobaan script ini, setiap skill memiliki jendela waktu kombo dan efek sinergi status. ' +
      'Jika dieksekusi dalam urutan yang tepat, cooldown skill berikutnya berkurang sehingga mendorong pemain berpikir taktis.',
    image_url: '',
    created_at: '2026-12-11T14:30:00.000Z',
  },
  {
    id: 'dummy-3',
    title: 'Eksplorasi Cahaya Senja & Komposisi Jalanan',
    category: 'Fotografi',
    summary:
      'Hasil belajar fotografi di waktu luang untuk melatih kepekaan membaca arah cahaya, bayangan, dan suasana.',
    content:
      'Selain belajar script game, fotografi membantu melatih ketelitian melihat mood dan komposisi visual.\n\n' +
      'Pada sesi latihan ini saya memfokuskan pengaturan eksposur manual saat golden hour untuk menangkap kontras bayangan panjang ' +
      'dan suasana tenang di sudut jalan—ilmu membaca atmosfer yang juga berguna saat merancang nuansa arena dalam game.',
    image_url: '',
    created_at: '2026-12-12T17:15:00.000Z',
  },
];

// Kredensial simulasi login dummy (hanya aktif saat Supabase belum dikonfigurasi)
const DUMMY_ADMIN_CREDENTIALS = {
  email: 'admin@shokunin.local',
  password: 'admin123',
};

const STORAGE_KEYS = {
  PORTFOLIOS: 'shokunin_zodchiy_portfolios_v1',
  SESSION: 'shokunin_zodchiy_dummy_session_v1',
};

const PLACEHOLDER_IMAGE = 'https://placehold.co/600x400';

// ============================================================================
// KONFIGURASI SUPABASE
// TODO: INTEGRASI SUPABASE — Ganti kedua nilai placeholder di bawah ini
// dengan Project URL dan Anon Public Key dari Dashboard Supabase milikmu.
// ============================================================================
const SUPABASE_URL = 'https://ytncctpunaqfvksisxzm.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_BRlhUTESnX34rZLy22B0oA_DtEYrkAu';

function isSupabaseConfigured() {
  return (
    Boolean(window.supabase) &&
    SUPABASE_URL !== 'YOUR_SUPABASE_URL' &&
    SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY' &&
    SUPABASE_URL.startsWith('http')
  );
}

const supabaseClient = isSupabaseConfigured()
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// ============================================================================
// HELPER PENYIMPANAN LOKAL (Mode Dummy) & UTILITAS
// ============================================================================
function getLocalPortfolios() {
  const raw = localStorage.getItem(STORAGE_KEYS.PORTFOLIOS);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(DUMMY_PORTFOLIOS));
    return [...DUMMY_PORTFOLIOS];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DUMMY_PORTFOLIOS];
  } catch {
    return [...DUMMY_PORTFOLIOS];
  }
}

function saveLocalPortfolios(items) {
  localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(items));
}

function resolveImageUrl(url) {
  if (typeof url === 'string' && url.trim() !== '') {
    return url.trim();
  }
  return PLACEHOLDER_IMAGE;
}

function applyImageWithFallback(imgElement, url, altText) {
  imgElement.alt = altText || 'Gambar portofolio';
  imgElement.onerror = function () {
    this.onerror = null;
    this.src = PLACEHOLDER_IMAGE;
  };
  imgElement.src = resolveImageUrl(url);
}

function formatDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// ============================================================================
// FUNGSI ASYNC DATA & AUTENTIKASI (Siap Integrasi Supabase)
// ============================================================================

/**
 * Mengambil seluruh data karya dari Supabase atau fallback dummy localStorage.
 * TODO: INTEGRASI SUPABASE — Pastikan tabel `portfolios` & policy SELECT sudah dibuat.
 */
async function fetchPortfolios() {
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from('portfolios')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  // Fallback mode dummy lokal
  return getLocalPortfolios().sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
}

/**
 * Menambahkan konten portofolio baru.
 * TODO: INTEGRASI SUPABASE — Pastikan policy INSERT untuk role `authenticated` aktif.
 */
async function createPortfolio(payload) {
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from('portfolios')
      .insert([
        {
          title: payload.title,
          category: payload.category,
          summary: payload.summary,
          content: payload.content,
          image_url: payload.image_url || null,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  // Fallback mode dummy lokal
  const items = getLocalPortfolios();
  const newItem = {
    id: `dummy-${Date.now()}`,
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    content: payload.content,
    image_url: payload.image_url || '',
    created_at: new Date().toISOString(),
  };
  items.unshift(newItem);
  saveLocalPortfolios(items);
  return newItem;
}

/**
 * Menghapus konten portofolio berdasarkan ID.
 * TODO: INTEGRASI SUPABASE — Pastikan policy DELETE untuk role `authenticated` aktif.
 */
async function deletePortfolio(id) {
  if (supabaseClient) {
    const { error } = await supabaseClient
      .from('portfolios')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return;
  }

  // Fallback mode dummy lokal
  const filtered = getLocalPortfolios().filter((item) => item.id !== id);
  saveLocalPortfolios(filtered);
}

/**
 * Mengecek sesi login admin saat halaman admin.html dibuka.
 * TODO: INTEGRASI SUPABASE — Gunakan akun admin yang dibuat di Supabase Auth.
 */
async function checkAuthSession() {
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    return data.session;
  }

  // Fallback sesi dummy lokal
  const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Login admin dengan email & password.
 * TODO: INTEGRASI SUPABASE — Autentikasi langsung ke Supabase Auth.
 */
async function signInAdmin(email, password) {
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.session;
  }

  // Simulasi login dummy lokal
  if (
    email === DUMMY_ADMIN_CREDENTIALS.email &&
    password === DUMMY_ADMIN_CREDENTIALS.password
  ) {
    const dummySession = {
      user: { email },
      loggedInAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(dummySession));
    return dummySession;
  }

  throw new Error(
    `Email atau password salah. Mode uji lokal: ${DUMMY_ADMIN_CREDENTIALS.email} / ${DUMMY_ADMIN_CREDENTIALS.password}`
  );
}

/**
 * Logout admin.
 * TODO: INTEGRASI SUPABASE — Mengakhiri sesi Supabase Auth.
 */
async function signOutAdmin() {
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    return;
  }

  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

// ============================================================================
// LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================================
function openDetailModal(item) {
  const modal = document.getElementById('detail-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDate = document.getElementById('modal-date');
  const modalContent = document.getElementById('modal-content');

  if (!modal || !modalImage || !modalCategory || !modalTitle || !modalContent) {
    return;
  }

  applyImageWithFallback(modalImage, item.image_url, item.title);
  modalCategory.textContent = item.category || 'Umum';
  modalTitle.textContent = item.title || 'Tanpa Judul';
  if (modalDate) {
    modalDate.textContent = formatDate(item.created_at);
  }
  modalContent.textContent = item.content || item.summary || '';

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

let allPortfolioItems = [];
let activeCategoryFilter = 'Semua';

function createArrowIconSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.75');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const line = document.createElementNS(svgNS, 'line');
  line.setAttribute('x1', '7');
  line.setAttribute('y1', '17');
  line.setAttribute('x2', '17');
  line.setAttribute('y2', '7');

  const polyline = document.createElementNS(svgNS, 'polyline');
  polyline.setAttribute('points', '7 7 17 7 17 17');

  svg.appendChild(line);
  svg.appendChild(polyline);
  return svg;
}

function renderPortfolioFilters(items) {
  const filterContainer = document.getElementById('portfolio-filters');
  if (!filterContainer) return;

  const categories = ['Semua'];
  items.forEach((item) => {
    const cat = (item.category || 'Umum').trim();
    if (cat && !categories.includes(cat)) {
      categories.push(cat);
    }
  });

  if (!categories.includes(activeCategoryFilter)) {
    activeCategoryFilter = 'Semua';
  }

  filterContainer.innerHTML = '';

  categories.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn' + (category === activeCategoryFilter ? ' is-active' : '');
    btn.textContent = category;
    btn.addEventListener('click', () => {
      activeCategoryFilter = category;
      renderPortfolioFilters(allPortfolioItems);
      const filtered =
        category === 'Semua'
          ? allPortfolioItems
          : allPortfolioItems.filter((item) => (item.category || 'Umum').trim() === category);
      renderPublicPortfolioGrid(filtered);
    });
    filterContainer.appendChild(btn);
  });
}

function renderPublicPortfolioGrid(items) {
  const grid = document.getElementById('portfolio-grid');
  const statusEl = document.getElementById('portfolio-status');
  if (!grid) return;

  grid.innerHTML = '';

  if (!items.length) {
    if (statusEl) {
      statusEl.textContent = 'Belum ada karya pada kategori ini.';
      statusEl.hidden = false;
    }
    return;
  }

  if (statusEl) {
    statusEl.hidden = true;
  }

  items.forEach((item) => {
    const cardButton = document.createElement('button');
    cardButton.type = 'button';
    cardButton.className = 'card portfolio-card';

    const img = document.createElement('img');
    img.className = 'portfolio-thumb';
    applyImageWithFallback(img, item.image_url, item.title);

    const body = document.createElement('div');
    body.className = 'portfolio-card-body';

    const categoryEl = document.createElement('span');
    categoryEl.className = 'portfolio-card-category';
    categoryEl.textContent = item.category || 'Umum';

    const footerRow = document.createElement('div');
    footerRow.className = 'portfolio-card-footer';

    const textCol = document.createElement('div');
    textCol.className = 'portfolio-card-text';

    const title = document.createElement('h3');
    title.className = 'portfolio-card-title';
    title.textContent = item.title || 'Tanpa Judul';

    const summary = document.createElement('p');
    summary.className = 'portfolio-card-summary';
    summary.textContent = item.summary || '';

    textCol.appendChild(title);
    textCol.appendChild(summary);

    const arrowCircle = document.createElement('span');
    arrowCircle.className = 'icon-circle-btn';
    arrowCircle.setAttribute('aria-hidden', 'true');
    arrowCircle.appendChild(createArrowIconSvg());

    footerRow.appendChild(textCol);
    footerRow.appendChild(arrowCircle);

    body.appendChild(categoryEl);
    body.appendChild(footerRow);

    cardButton.appendChild(img);
    cardButton.appendChild(body);

    cardButton.addEventListener('click', () => openDetailModal(item));
    grid.appendChild(cardButton);
  });
}

function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

async function initPublicPage() {
  const portfolioGrid = document.getElementById('portfolio-grid');
  if (!portfolioGrid) return;

  initMobileNavigation();

  const statusEl = document.getElementById('portfolio-status');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeDetailModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeDetailModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDetailModal();
    }
  });

  if (statusEl) {
    statusEl.textContent = 'Memuat daftar karya...';
    statusEl.hidden = false;
  }

  try {
    allPortfolioItems = await fetchPortfolios();
    renderPortfolioFilters(allPortfolioItems);
    renderPublicPortfolioGrid(allPortfolioItems);
  } catch (error) {
    if (statusEl) {
      statusEl.textContent = `Gagal memuat karya: ${error.message}`;
      statusEl.hidden = false;
    }
  }
}

// ============================================================================
// LOGIKA HALAMAN ADMIN / MINI CMS (admin.html)
// ============================================================================
function showAdminAuthView(session) {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');
  const logoutBtn = document.getElementById('logout-btn');
  const userInfo = document.getElementById('cms-user-info');
  const dummyHint = document.getElementById('dummy-auth-hint');

  if (!loginSection || !cmsDashboard) return;

  if (dummyHint) {
    dummyHint.hidden = isSupabaseConfigured();
  }

  if (session) {
    loginSection.hidden = true;
    cmsDashboard.hidden = false;
    if (logoutBtn) logoutBtn.hidden = false;
    if (userInfo && session.user && session.user.email) {
      userInfo.textContent = `Masuk sebagai ${session.user.email}`;
    }
  } else {
    loginSection.hidden = false;
    cmsDashboard.hidden = true;
    if (logoutBtn) logoutBtn.hidden = true;
  }
}

function renderAdminContentList(items) {
  const listBody = document.getElementById('admin-content-list');
  const listStatus = document.getElementById('admin-list-status');
  if (!listBody) return;

  listBody.innerHTML = '';

  if (!items.length) {
    if (listStatus) {
      listStatus.textContent = 'Belum ada konten di database.';
      listStatus.hidden = false;
    }
    return;
  }

  if (listStatus) {
    listStatus.hidden = true;
  }

  items.forEach((item) => {
    const row = document.createElement('tr');

    const titleCell = document.createElement('td');
    titleCell.textContent = item.title || '-';

    const categoryCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = item.category || 'Umum';
    categoryCell.appendChild(badge);

    const summaryCell = document.createElement('td');
    summaryCell.textContent = item.summary || '-';

    const actionCell = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Hapus';

    deleteBtn.addEventListener('click', async () => {
      const confirmed = window.confirm(`Hapus konten "${item.title}"?`);
      if (!confirmed) return;

      deleteBtn.disabled = true;
      deleteBtn.textContent = 'Menghapus...';
      try {
        await deletePortfolio(item.id);
        await refreshAdminList();
      } catch (error) {
        if (listStatus) {
          listStatus.textContent = `Gagal menghapus konten: ${error.message}`;
          listStatus.hidden = false;
        }
        deleteBtn.disabled = false;
        deleteBtn.textContent = 'Hapus';
      }
    });

    actionCell.appendChild(deleteBtn);

    row.appendChild(titleCell);
    row.appendChild(categoryCell);
    row.appendChild(summaryCell);
    row.appendChild(actionCell);

    listBody.appendChild(row);
  });
}

async function refreshAdminList() {
  const listStatus = document.getElementById('admin-list-status');
  if (!document.getElementById('admin-content-list')) return;

  if (listStatus) {
    listStatus.textContent = 'Memuat daftar konten...';
    listStatus.hidden = false;
  }

  try {
    const items = await fetchPortfolios();
    renderAdminContentList(items);
  } catch (error) {
    if (listStatus) {
      listStatus.textContent = `Gagal memuat daftar konten: ${error.message}`;
      listStatus.hidden = false;
    }
  }
}

async function initAdminPage() {
  const loginForm = document.getElementById('login-form');
  const addContentForm = document.getElementById('add-content-form');
  const logoutBtn = document.getElementById('logout-btn');
  const loginError = document.getElementById('login-error');
  const addFeedback = document.getElementById('add-content-feedback');

  if (!loginForm && !addContentForm) return;

  // Auth Guard saat halaman dibuka
  try {
    const session = await checkAuthSession();
    showAdminAuthView(session);
    if (session) {
      await refreshAdminList();
    }
  } catch (error) {
    showAdminAuthView(null);
    if (loginError) {
      loginError.textContent = `Gagal memeriksa sesi: ${error.message}`;
      loginError.hidden = false;
    }
  }

  // Handler Login
  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (loginError) loginError.hidden = true;

      const emailInput = document.getElementById('login-email');
      const passwordInput = document.getElementById('login-password');
      const submitBtn = document.getElementById('login-submit-btn');

      if (!emailInput || !passwordInput) return;

      if (submitBtn) submitBtn.disabled = true;

      try {
        const session = await signInAdmin(
          emailInput.value.trim(),
          passwordInput.value
        );
        loginForm.reset();
        showAdminAuthView(session);
        await refreshAdminList();
      } catch (error) {
        if (loginError) {
          loginError.textContent = error.message;
          loginError.hidden = false;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // Handler Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await signOutAdmin();
        showAdminAuthView(null);
      } catch (error) {
        window.alert(`Gagal logout: ${error.message}`);
      }
    });
  }

  // Handler Tambah Konten (Create)
  if (addContentForm) {
    addContentForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (addFeedback) addFeedback.hidden = true;

      const titleInput = document.getElementById('content-title');
      const categoryInput = document.getElementById('content-category');
      const imageUrlInput = document.getElementById('content-image-url');
      const summaryInput = document.getElementById('content-summary');
      const bodyInput = document.getElementById('content-body');
      const submitBtn = document.getElementById('add-content-btn');

      if (!titleInput || !categoryInput || !summaryInput || !bodyInput) return;

      if (submitBtn) submitBtn.disabled = true;

      try {
        await createPortfolio({
          title: titleInput.value.trim(),
          category: categoryInput.value.trim(),
          image_url: imageUrlInput ? imageUrlInput.value.trim() : '',
          summary: summaryInput.value.trim(),
          content: bodyInput.value.trim(),
        });

        addContentForm.reset();
        if (addFeedback) {
          addFeedback.textContent = 'Konten berhasil disimpan.';
          addFeedback.hidden = false;
        }
        await refreshAdminList();
      } catch (error) {
        if (addFeedback) {
          addFeedback.textContent = `Gagal menyimpan konten: ${error.message}`;
          addFeedback.hidden = false;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

// ============================================================================
// INISIALISASI UTAMA
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('portfolio-grid')) {
    initPublicPage();
  }

  if (document.getElementById('login-section') && document.getElementById('cms-dashboard')) {
    initAdminPage();
  }
});
