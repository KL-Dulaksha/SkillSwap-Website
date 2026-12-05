// Explore page: create skill posts, live Firestore sync, search, filters, and pagination
import { db } from './firebase-config.js';
import { getCurrentUser, signInWithGoogle } from './auth.js';
import { createSkillCard } from './skills-ui.js';
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const POSTS_PER_PAGE = 4;

const skillsGrid = document.getElementById('skillsGrid');
const emptyState = document.getElementById('emptyState');
const paginationEl = document.getElementById('pagination');
const listingsHeaderEl = document.querySelector('.listings-header');
const listingsCountEl = document.querySelector('.listings-count strong');

const searchInput = document.getElementById('skillSearchInput');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('btnClearFilters');
const toggleFilterBtn = document.getElementById('btnToggleFilter');
const filterSidebar = document.getElementById('filterSidebar');

const postSkillBtn = document.getElementById('btnPostSkill');
const createFirstBtn = document.getElementById('btnCreateFirstPost');
const createDialog = document.getElementById('create-post-dialog');
const createForm = document.getElementById('createPostForm');
const postNameInput = document.getElementById('postAuthorName');

let allPosts = [];
let currentPage = 1;

// Mobile filter sidebar toggle
if (toggleFilterBtn && filterSidebar) {
  toggleFilterBtn.addEventListener('click', () => {
    const isCollapsed = filterSidebar.classList.toggle('is-collapsed');
    toggleFilterBtn.setAttribute('aria-expanded', String(!isCollapsed));
  });
}

// Pre-apply search or category from URL query params (?q=...&category=...)
const params = new URLSearchParams(window.location.search);
if (params.get('q') && searchInput) {
  searchInput.value = params.get('q');
}
if (params.get('category')) {
  const cb = document.querySelector(`input[name="category"][value="${CSS.escape(params.get('category'))}"]`);
  if (cb) cb.checked = true;
}

async function openCreatePostModal() {
  let user = getCurrentUser();
  if (!user) {
    user = await signInWithGoogle();
    if (!user) return;
  }

  postNameInput.value = user.displayName || 'Student';
  createDialog.showModal();
}

postSkillBtn?.addEventListener('click', openCreatePostModal);
createFirstBtn?.addEventListener('click', openCreatePostModal);

function closeCreateModal() {
  createDialog.close();
  createForm.reset();
}

document.getElementById('btnCloseCreateModal')?.addEventListener('click', closeCreateModal);
document.getElementById('btnCancelCreate')?.addEventListener('click', closeCreateModal);
createDialog?.addEventListener('click', (e) => {
  if (e.target === createDialog) closeCreateModal();
});

createForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) return;

  const submitBtn = createForm.querySelector('.btn-modal-submit');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Publishing...';

  try {
    await addDoc(collection(db, 'skills'), {
      authorUid: user.uid,
      authorName: user.displayName || 'Student',
      authorEmail: user.email || '',
      authorPhoto: user.photoURL || '',
      teach: document.getElementById('postTeachSkill').value.trim(),
      learn: document.getElementById('postLearnSkill').value.trim(),
      category: document.getElementById('postCategory').value,
      level: document.getElementById('postLevel').value,
      availability: document.getElementById('postAvailability').value,
      createdAt: serverTimestamp()
    });
    currentPage = 1;
    closeCreateModal();
  } catch (err) {
    console.error('Error creating post:', err);
    alert('Failed to publish post. Please check your connection and try again.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Publish Post';
  }
});

function getFilteredPosts() {
  const queryText = (searchInput?.value || '').trim().toLowerCase();
  const selectedCats = [...document.querySelectorAll('input[name="category"]:checked')].map((el) => el.value);
  const selectedLevels = [...document.querySelectorAll('input[name="level"]:checked')].map((el) => el.value);
  const selectedAvail = document.querySelector('input[name="availability"]:checked')?.value || 'any';

  let filtered = allPosts.filter((post) => {
    const matchesSearch =
      !queryText ||
      post.teach?.toLowerCase().includes(queryText) ||
      post.learn?.toLowerCase().includes(queryText) ||
      post.authorName?.toLowerCase().includes(queryText) ||
      post.category?.toLowerCase().includes(queryText);

    const matchesCat = selectedCats.length === 0 || selectedCats.includes(post.category);
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(post.level);
    const matchesAvail =
      selectedAvail === 'any' ||
      post.availability === 'any' ||
      post.availability === selectedAvail;

    return matchesSearch && matchesCat && matchesLevel && matchesAvail;
  });

  if (sortSelect?.value === 'oldest') {
    filtered = [...filtered].reverse();
  }

  return filtered;
}

function goToPage(page) {
  currentPage = page;
  renderPosts();
  listingsHeaderEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderPagination(totalPages) {
  if (!paginationEl) return;
  paginationEl.replaceChildren();

  if (totalPages <= 1) {
    paginationEl.hidden = true;
    return;
  }

  paginationEl.hidden = false;

  const createBtn = (label, targetPage, { disabled = false, active = false, ariaLabel = '' } = {}) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `page-btn${active ? ' is-active' : ''}`;
    btn.textContent = label;
    btn.disabled = disabled;
    if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
    if (active) btn.setAttribute('aria-current', 'page');
    if (!disabled && !active) {
      btn.addEventListener('click', () => goToPage(targetPage));
    }
    return btn;
  };

  paginationEl.appendChild(createBtn('‹', currentPage - 1, {
    disabled: currentPage === 1,
    ariaLabel: 'Previous page'
  }));

  for (let i = 1; i <= totalPages; i += 1) {
    paginationEl.appendChild(createBtn(String(i), i, {
      active: i === currentPage,
      ariaLabel: `Page ${i}`
    }));
  }

  paginationEl.appendChild(createBtn('›', currentPage + 1, {
    disabled: currentPage === totalPages,
    ariaLabel: 'Next page'
  }));
}

function renderPosts() {
  const posts = getFilteredPosts();
  const user = getCurrentUser();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

  if (currentPage > totalPages) currentPage = totalPages;

  if (listingsCountEl) {
    listingsCountEl.textContent = String(posts.length);
  }

  skillsGrid.replaceChildren();

  if (posts.length === 0) {
    skillsGrid.hidden = true;
    if (paginationEl) paginationEl.hidden = true;
    emptyState.style.display = 'flex';
  } else {
    emptyState.style.display = 'none';
    skillsGrid.hidden = false;

    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const pagePosts = posts.slice(start, start + POSTS_PER_PAGE);
    pagePosts.forEach((post) => {
      skillsGrid.appendChild(createSkillCard(post, user));
    });

    renderPagination(totalPages);
  }
}

function onFilterChanged() {
  currentPage = 1;
  renderPosts();
}

searchInput?.addEventListener('input', onFilterChanged);
sortSelect?.addEventListener('change', onFilterChanged);
document.querySelectorAll('input[name="category"], input[name="level"], input[name="availability"]').forEach((el) => {
  el.addEventListener('change', onFilterChanged);
});

clearFiltersBtn?.addEventListener('click', () => {
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('input[name="category"], input[name="level"]').forEach((cb) => (cb.checked = false));
  const anyRadio = document.querySelector('input[name="availability"][value="any"]');
  if (anyRadio) anyRadio.checked = true;
  onFilterChanged();
});

window.addEventListener('skillswap:auth', renderPosts);

const skillsQuery = query(collection(db, 'skills'), orderBy('createdAt', 'desc'));
onSnapshot(skillsQuery, (snapshot) => {
  allPosts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderPosts();
});

if (params.get('action') === 'create') {
  window.addEventListener('skillswap:auth', openCreatePostModal, { once: true });
}
