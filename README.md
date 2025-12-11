
MOTI Starter - Offline-first PWA (React + Vite)
===============================================

What you get:
- Minimal React + Vite project preconfigured for offline-first PWA behavior.
- localForage-based local storage pattern for IndexedDB persistence (services/storage.js).
- Simple service worker (sw.js) for caching app shell.
- Basic components: Calendar, Habits, RewardCenter (demo logic).
- manifest.json to enable "Add to Home Screen" install on supported browsers.
- Placeholder icons (replace with real PNGs).

Quick start (on your machine)
1. Install Node.js (v18+ recommended).
2. Unzip the project and open terminal in the project folder.
3. Install dependencies:
   npm install
4. Run development server:
   npm run dev
   - Open http://localhost:5173
5. Build for production:
   npm run build
   npm run preview  # preview the built app locally

Make it installable (PWA)
- The manifest.json and service worker make this a PWA. Use Chrome (Android) to 'Add to Home screen'.
- On iOS Safari, use 'Add to Home Screen' from the share menu (some PWA APIs are limited on iOS).

Wrap as native app (Capacitor)
1. Install Capacitor globally (if not):
   npm install @capacitor/cli @capacitor/core
2. Initialize Capacitor (run once):
   npx cap init moti-app com.example.moti
3. Build the web app:
   npm run build
4. Copy web assets to native project:
   npx cap copy
5. Open Android project:
   npx cap open android
   - You can build an APK in Android Studio.
6. For iOS you need Xcode and an Apple Developer account:
   npx cap open ios

Notes for your HCI project
- All data is stored locally via localForage/IndexedDB. You can export state by reading the saved state (services/storage.js KEY: state_v1).
- To simulate sync or server behavior, inspect the action queue (localForage key 'action_queue').
- Replace placeholder icons (icon-192.png, icon-512.png) with real images for polished demos.

If you want, I can now:
- Add Capacitor config and example commands pre-populated (I can run and package an Android APK here if you want a file to sideload).
- Replace placeholder icons with polished PNGs and add theme CSS.
- Extend the reward engine and add toast notifications + double-XP demo timer.

Tell me which next step you'd like, or download the starter ZIP and start coding.
