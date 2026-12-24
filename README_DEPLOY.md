# Formula 2 Freedom — GitHub Pages + Firebase Free-Tier Deployment Guide

## What's Inside
- `index.html` — Central Dark Focus Lab chapter landing page
- `chapters/dual-nature.html` — Full **Dual Nature of Radiation & Matter** chapter page (notes, 2 labs, 60 questions, mock exams, YouTube lectures, Owner Paper Builder)
- `js/firebase-sync.js` — Ready-to-connect Firebase Auth (Google Sign-In) + Firestore cloud sync
- `firestore.rules` — Server-enforced security rules so only your Owner email (and approved teachers) can save used-question memory or publish lecture links

## 10-Minute Free Setup
1. **Host on GitHub Pages (Free):**
   - Create a public GitHub repository (e.g., `formula2freedom`).
   - Upload all files from this folder to the repo root.
   - Go to **Settings → Pages → Deploy from branch (`main` / `root`)**. Your site goes live at `https://<your-username>.github.io/formula2freedom/`.
2. **Connect Firebase Free Tier (Spark Plan):**
   - Create a project at https://console.firebase.google.com/.
   - Go to **Authentication → Sign-in method → Enable Google**. Under **Settings → Authorized domains**, add `<your-username>.github.io`.
   - Go to **Firestore Database → Create database (Production mode)**, then paste `firestore.rules` into the **Rules** tab (replace `YOUR_EMAIL@gmail.com` with your actual Gmail).
   - Paste your web app's `firebaseConfig` into `js/firebase-sync.js` and import it in `chapters/dual-nature.html`.
3. **Add New Chapters:**
   - Drop each new chapter HTML file into `chapters/` and add a card for it in `index.html`.
