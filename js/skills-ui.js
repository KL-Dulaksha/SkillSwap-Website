// Shared skill card renderer, delete helper, Gmail launcher, and Request Exchange modal
import { db } from './firebase-config.js';
import { deleteDoc, doc } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const CATEGORY_LABELS = {
  'programming-tech': 'Programming & Tech',
  design: 'Design',
  business: 'Business',
  language: 'Language',
  creative: 'Creative',
  lifestyle: 'Lifestyle'
};

const LEVEL_LABELS = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced'
};

const AVAILABILITY_LABELS = {
  any: 'Any Time',
  weekdays: 'Weekdays',
  weekends: 'Weekends'
};

function escapeHtml(text = '') {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/** Opens Gmail Compose on desktop, or native mailto: (Gmail app compose) on mobile. */
export function openGmailCompose({ to = '', subject = '', body = '' } = {}) {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    const mailtoParams = new URLSearchParams();
    if (subject) mailtoParams.set('subject', subject);
    if (body) mailtoParams.set('body', body);
    // Replace '+' with '%20' so mobile mail apps don't show literal '+' signs
    const queryStr = mailtoParams.toString().replace(/\+/g, '%20');
    window.location.href = `mailto:${encodeURIComponent(to)}${queryStr ? `?${queryStr}` : ''}`;
    return;
  }

  const params = new URLSearchParams({ view: 'cm', fs: '1' });
  if (to) params.set('to', to);
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);

  window.open(`https://mail.google.com/mail/?${params.toString()}`, 'gmailCompose', 'width=720,height=640,noopener');
}

/** Confirms and deletes a skill post owned by the signed-in user. */
export async function deleteSkillPost(postId) {
  if (!confirm('Delete this skill post?')) return;
  try {
    await deleteDoc(doc(db, 'skills', postId));
  } catch (err) {
    console.error('Error deleting post:', err);
    alert('Could not delete post. Please try again.');
  }
}

/** Builds a horizontal skill exchange card DOM element for Home or Explore. */
export function createSkillCard(post, currentUser) {
  const card = document.createElement('article');
  card.className = 'skill-card';

  const isOwner = Boolean(currentUser && currentUser.uid === post.authorUid);
  const safeAvatar = post.authorPhoto && post.authorPhoto.startsWith('https://')
    ? post.authorPhoto
    : 'images/avatar (1).jpg';
  const categoryText = CATEGORY_LABELS[post.category] || post.category || 'General';
  const levelText = LEVEL_LABELS[post.level] || post.level || 'Any Level';
  const availText = AVAILABILITY_LABELS[post.availability] || post.availability || 'Any Time';

  card.innerHTML = `
    <div class="skill-card-avatar-wrap">
      <img
        src="${escapeHtml(safeAvatar)}"
        alt="${escapeHtml(post.authorName || 'Student')}"
        class="skill-card-avatar"
        referrerpolicy="no-referrer"
      >
    </div>

    <div class="skill-card-main">
      <div class="skill-card-top">
        <h3 class="skill-card-name">${escapeHtml(post.authorName || 'Student')}</h3>
        <div class="skill-card-meta">
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12,3L1,9l4,2.18v6L12,21l7-3.82v-6l2-1.09V17h2V9L12,3Zm6.82,6L12,12.72L5.18,9L12,5.28L18.82,9ZM17,15.99l-5,2.73l-5-2.73v-3.72L12,15l5-2.73v3.72Z"/></svg>
            ${escapeHtml(categoryText)}
          </span>
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5,20V14H8v6H5Zm6,0V9h3V20H11Zm6,0V4h3V20H17Z"/></svg>
            ${escapeHtml(levelText)}
          </span>
          <span class="meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.3,16.7l1.4-1.4L13,11.6V7H11v5.4l4.3,4.3ZM12,22q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.33,0 5.66-2.34T20,12q0-3.33-2.34-5.66T12,4Q8.68,4 6.34,6.34T4,12t2.34,5.66T12,20Z"/></svg>
            ${escapeHtml(availText)}
          </span>
        </div>
      </div>

      <div class="skill-card-skills">
        <div class="skill-col">
          <span class="skill-label">I CAN TEACH</span>
          <p class="skill-value skill-value-teach">${escapeHtml(post.teach)}</p>
        </div>
        <div class="skill-col">
          <span class="skill-label">I WANT TO LEARN</span>
          <p class="skill-value skill-value-learn">${escapeHtml(post.learn)}</p>
        </div>
      </div>
    </div>

    <div class="skill-card-actions">
      ${isOwner
        ? '<button type="button" class="btn-card-delete">Delete Post</button>'
        : '<button type="button" class="btn-card-request">Request Exchange <span aria-hidden="true">&rarr;</span></button>'}
    </div>
  `;

  const avatarImg = card.querySelector('.skill-card-avatar');
  avatarImg.addEventListener('error', () => {
    avatarImg.src = 'images/avatar (1).jpg';
  }, { once: true });

  if (isOwner) {
    card.querySelector('.btn-card-delete').addEventListener('click', () => {
      deleteSkillPost(post.id);
    });
  } else {
    card.querySelector('.btn-card-request').addEventListener('click', () => {
      openRequestModal(post, currentUser);
    });
  }

  return card;
}

let requestDialog = null;
let selectedPost = null;

function ensureRequestModal() {
  if (requestDialog) return requestDialog;

  requestDialog = document.createElement('dialog');
  requestDialog.id = 'request-exchange-dialog';
  requestDialog.className = 'app-modal';
  requestDialog.innerHTML = `
    <div class="modal-header">
      <h2>Request Skill Exchange</h2>
      <button type="button" class="modal-close" id="btnCloseRequestModal" title="Close">
        <span>&times;</span>
      </button>
    </div>

    <p class="modal-subtitle" id="requestModalTarget"></p>

    <form id="requestExchangeForm" class="modal-form">
      <div class="modal-field">
        <label for="reqOfferSkill">Skill you offer in exchange *</label>
        <input type="text" id="reqOfferSkill" placeholder="e.g. Python basics, Figma UI review" required>
      </div>

      <div class="modal-field">
        <label for="reqSessionTime">Proposed Session Time *</label>
        <input type="text" id="reqSessionTime" placeholder="e.g. Thursday 6:00 PM - 7:00 PM" required>
      </div>

      <div class="modal-field">
        <label for="reqMessage">Personal Message *</label>
        <textarea id="reqMessage" rows="3" placeholder="Hi! I would love to exchange skills with you..." required></textarea>
      </div>

      <div class="modal-actions">
        <button type="button" class="btn-modal-cancel" id="btnCancelRequest">Cancel</button>
        <button type="submit" class="btn-modal-submit">Send Exchange Request</button>
      </div>
    </form>
  `;

  document.body.appendChild(requestDialog);

  const form = requestDialog.querySelector('#requestExchangeForm');
  const closeModal = () => {
    requestDialog.close();
    form.reset();
  };

  requestDialog.querySelector('#btnCloseRequestModal').addEventListener('click', closeModal);
  requestDialog.querySelector('#btnCancelRequest').addEventListener('click', closeModal);
  requestDialog.addEventListener('click', (e) => {
    if (e.target === requestDialog) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedPost) return;

    const offerSkill = requestDialog.querySelector('#reqOfferSkill').value.trim();
    const sessionTime = requestDialog.querySelector('#reqSessionTime').value.trim();
    const message = requestDialog.querySelector('#reqMessage').value.trim();

    openGmailCompose({
      to: selectedPost.authorEmail || '',
      subject: `SkillSwap Request: Learn "${selectedPost.teach}"`,
      body: [
        `Hi ${selectedPost.authorName},`,
        '',
        `I saw your SkillSwap post (Teaching: ${selectedPost.teach} | Learning: ${selectedPost.learn}).`,
        '',
        `Skill I can offer in exchange: ${offerSkill}`,
        `Proposed session time: ${sessionTime}`,
        '',
        'Personal message:',
        message,
        '',
        'Sent via SkillSwap'
      ].join('\n')
    });

    closeModal();
  });

  return requestDialog;
}

/** Opens the Request Exchange dialog for the selected skill post. */
export function openRequestModal(post, currentUser) {
  const dialog = ensureRequestModal();
  selectedPost = post;

  const targetEl = dialog.querySelector('#requestModalTarget');
  targetEl.textContent = `Sending request to ${post.authorName} (Teaching: ${post.teach})`;

  const offerInput = dialog.querySelector('#reqOfferSkill');
  if (post.learn) {
    offerInput.placeholder = `e.g. ${post.learn}`;
  }

  const msgInput = dialog.querySelector('#reqMessage');
  if (currentUser?.displayName) {
    msgInput.value = `Hi ${post.authorName}, I'm ${currentUser.displayName} and I'd love to swap skills with you!`;
  }

  dialog.showModal();
}
