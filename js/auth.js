// Google Sign-In, account chooser, navbar avatar, and Sign-Out across all pages
import { auth } from './firebase-config.js';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

const provider = new GoogleAuthProvider();
// Always prompt Google's account chooser so users can pick which account to sign in with
provider.setCustomParameters({ prompt: 'select_account' });

const authBtn = document.getElementById('btn-google-signin');
let currentUser = null;

/** Returns the currently signed-in Firebase user, or null. */
export function getCurrentUser() {
  return currentUser;
}

/** Opens the Google account chooser popup and signs the user in. */
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (err) {
    if (err.code !== 'auth/popup-closed-by-user') {
      console.error('Google sign-in failed:', err);
      alert(`Could not sign in with Google (${err.code || err.message}).`);
    }
    return null;
  }
}

function updateAuthButton(user) {
  if (!authBtn) return;

  authBtn.replaceChildren();
  const img = document.createElement('img');
  const label = document.createElement('span');

  if (user) {
    const name = user.displayName || 'Student';
    authBtn.classList.add('is-signed-in');
    authBtn.title = `Signed in as ${name} — Click to sign out`;

    img.src = user.photoURL || 'images/avatar (1).jpg';
    img.alt = name;
    img.className = 'auth-avatar';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => {
      img.src = 'images/avatar (1).jpg';
    }, { once: true });

    label.textContent = 'Sign out';
  } else {
    authBtn.classList.remove('is-signed-in');
    authBtn.title = 'Sign in with Google';

    img.src = 'images/google%20icon.png';
    img.alt = 'Google';

    label.textContent = 'Sign in with Google';
  }

  authBtn.append(img, label);
}

if (authBtn) {
  authBtn.addEventListener('click', async () => {
    if (currentUser) {
      await signOut(auth);
    } else {
      await signInWithGoogle();
    }
  });
}

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  updateAuthButton(user);
  window.dispatchEvent(new CustomEvent('skillswap:auth', { detail: { user } }));
});
