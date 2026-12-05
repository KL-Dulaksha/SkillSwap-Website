// Firebase initialization for SkillSwap (Spark free plan)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCvs5iLHRPvtB4slwOfxp0tShprqsKXzQc',
  authDomain: 'skillswap-ruhuna.firebaseapp.com',
  projectId: 'skillswap-ruhuna',
  storageBucket: 'skillswap-ruhuna.firebasestorage.app',
  messagingSenderId: '286021210818',
  appId: '1:286021210818:web:571530aac2a79f5d8ba15b'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
