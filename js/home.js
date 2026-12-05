// Home page: load up to 4 Featured Skill Exchanges and wire homepage buttons
import { db } from './firebase-config.js';
import { getCurrentUser, signInWithGoogle } from './auth.js';
import { createSkillCard } from './skills-ui.js';
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const featuredGrid = document.getElementById('featuredGrid');
const featuredEmpty = document.getElementById('featuredEmpty');
let featuredPosts = [];

function renderFeatured() {
  if (!featuredGrid || !featuredEmpty) return;
  const user = getCurrentUser();

  featuredGrid.replaceChildren();

  if (featuredPosts.length === 0) {
    featuredGrid.hidden = true;
    featuredEmpty.style.display = 'grid';
  } else {
    featuredEmpty.style.display = 'none';
    featuredGrid.hidden = false;
    featuredPosts.forEach((post) => {
      featuredGrid.appendChild(createSkillCard(post, user));
    });
  }
}

const featuredQuery = query(collection(db, 'skills'), orderBy('createdAt', 'desc'), limit(4));
onSnapshot(featuredQuery, (snapshot) => {
  featuredPosts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderFeatured();
});

const heroAuthBtn = document.querySelector('.button_get');
const joinBtn = document.querySelector('.button-join');

function updateHomeCtas(user) {
  if (heroAuthBtn) {
    const icon = heroAuthBtn.querySelector('img');
    const label = heroAuthBtn.querySelector('span');
    if (icon) icon.hidden = Boolean(user);
    if (label) label.textContent = user ? 'Post a Skill' : 'Sign in';
  }

  if (joinBtn) {
    joinBtn.textContent = user ? 'Post a Skill' : 'Join SkillSwap';
  }
}

updateHomeCtas(getCurrentUser());

window.addEventListener('skillswap:auth', (e) => {
  renderFeatured();
  updateHomeCtas(e.detail?.user || null);
});

document.querySelectorAll('.button_explore, .button-view, .button_find').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.location.href = 'explore.html';
  });
});

document.querySelector('.featured-card .button')?.addEventListener('click', () => {
  window.location.href = 'explore.html?action=create';
});

document.querySelectorAll('.button_get, .button-join').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const existing = getCurrentUser();
    if (existing) {
      window.location.href = 'explore.html?action=create';
      return;
    }
    const user = await signInWithGoogle();
    if (user) window.location.href = 'explore.html';
  });
});

const homeCategoryMap = [
  'programming-tech',
  'design',
  'language',
  'creative',
  'business',
  'lifestyle'
];
document.querySelectorAll('.explore-cards .explore-card').forEach((card, index) => {
  card.addEventListener('click', () => {
    const cat = homeCategoryMap[index];
    window.location.href = cat ? `explore.html?category=${cat}` : 'explore.html';
  });
});
