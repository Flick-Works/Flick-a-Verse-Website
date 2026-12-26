# Flick-A-Verse — Landing Website

Public showcase & Android APK download site for **Flick-A-Verse**, built with zero dependencies (pure HTML, CSS, and JS) in the same matte-dark editorial aesthetic as the Android app (`#0D0D0F` + `#E50914`).

## Updating the APK Download Link
Open [`script.js`](script.js) and update `APK_DOWNLOAD_URL` at line 2 to your direct APK release link (e.g. a GitHub Release `.apk` asset URL):

```js
const APK_DOWNLOAD_URL = 'https://github.com/Flick-Works/Flick-A-Verse-Mobile/releases/latest';
```

Every Download APK button on the page updates automatically.

## Hosting (Free, 1-Minute Setup)
- **GitHub Pages:** Push this folder to a new repo (e.g. `Flick-A-Verse-Site`) → Settings → Pages → Deploy from `main` branch (`/root`).
- **Netlify / Vercel:** Drag-and-drop this folder or connect the repo — no build command needed.
