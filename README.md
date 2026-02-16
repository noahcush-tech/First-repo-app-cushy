# MyShots v2

MyShots v2 is a simplified, iPhone-styled web app concept for discovering and booking local photographers.

## What's new in v2

- Cleaner, more minimal blue-themed interface.
- Interactive location chip at the top (set any city/place).
- Simplified browse experience with core filters only.
- Graphical star display next to each photographer name.
- Conceptual Meta integration surfaced as connection insights (mutuals/follow status).
- Full profile page (instead of modal) with:
  - Back arrow navigation
  - Photographer gallery section
  - Review section
  - Returning client count and profile stats
  - View availability + booking slot actions
- Saved tab still supports pinning photographers.

> Note: Meta integration is conceptual UI/UX only in this prototype; no real Facebook/Instagram API connection is implemented.

## Run locally

Open `index.html` directly in your browser, or serve this folder:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Open on your iPhone

### Option 1: Same Wi-Fi network

1. Start a local server from this project folder:

   ```bash
   python3 -m http.server 4173 --bind 0.0.0.0
   ```

2. Find your computer's local IP address:
   - macOS/Linux: `ip a` or `ifconfig`
   - Windows: `ipconfig`

3. On iPhone Safari (same Wi-Fi), open:

   ```text
   http://<YOUR_COMPUTER_IP>:4173
   ```

### Option 2: Host online

Upload `index.html`, `styles.css`, and `script.js` to a static host (GitHub Pages, Netlify, Vercel), then open the public URL on your iPhone.

### Optional iOS app-like launch

In Safari on iPhone, tap **Share** → **Add to Home Screen**.
