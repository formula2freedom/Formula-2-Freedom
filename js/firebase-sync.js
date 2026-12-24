// js/firebase-sync.js — Drop-in Firebase v10 (Free Spark Plan) Auth + Firestore Sync
// 1. Create a free Firebase project at https://console.firebase.google.com/
// 2. Enable Authentication -> Google Sign-In
// 3. Create Firestore Database -> Paste firestore.rules into Rules tab
// 4. Replace the firebaseConfig values and OWNER_EMAIL below.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

export const OWNER_EMAIL = "YOUR_EMAIL@gmail.com"; // <-- Change to your Gmail

const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

export async function loginWithGoogle() {
  const res = await signInWithPopup(auth, provider);
  return res.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function loadChapterState(chapterSlug) {
  const snap = await getDoc(doc(db, "chapters", chapterSlug));
  return snap.exists() ? snap.data() : null;
}

export async function saveChapterState(chapterSlug, payload) {
  // Firestore rules enforce that only OWNER_EMAIL or approvedEmails can write!
  await setDoc(doc(db, "chapters", chapterSlug), payload, { merge: true });
}
