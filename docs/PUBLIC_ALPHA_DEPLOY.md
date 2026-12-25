# HOTDROP Public Alpha — 3-Minute Deploy Guide

This pack publishes **HOTDROP (`v1.4.0`)** to a public shareable **GitHub Pages** URL with zero-cost **Google Sheets** bug logging and anonymous playtest telemetry.

---

## 1. Set Up the Google Sheets Logger (~2 min)

1. Open [Google Sheets](https://sheets.new) and create a sheet named **HOTDROP Alpha Logs**.
2. Click **Extensions → Apps Script**.
3. Replace any starter code in `Code.gs` with the contents of [`docs/GOOGLE_SHEETS_TELEMETRY.gs`](./GOOGLE_SHEETS_TELEMETRY.gs), then click **Save**.
4. Click **Deploy → New deployment**.
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Authorize when prompted and copy the **Web app URL** (ends with `/exec`).
6. Open `index.html` and paste that URL into:
   ```html
   <script>window.HOTDROP_ALPHA={version:"v1.4.0",endpoint:"https://script.google.com/macros/s/YOUR_ID/exec",telemetryDefault:true};</script>
   ```
7. The script automatically creates two tabs on first submission:
   - **`Bugs`**: category, player note, screen, viewport, region, season, phase, bank, Run Score, roster, settings, last 5 runtime errors, and last 20 action breadcrumbs.
   - **`Events`**: anonymous session ID (`hd_sid`), event name (`screen_view`, `career_start`, `vote_cast`, `match_complete`, `social_reply`, `tutorial_event`), timestamp, and JSON summary.

> **CORS note:** The client sends `POST` with `Content-Type: text/plain;charset=utf-8` (`mode: "no-cors"` / `navigator.sendBeacon`), which avoids preflight failures on Google Apps Script webhooks.

---

## 2. Publish to GitHub Pages (~1 min)

1. Push this repo to GitHub on branch `main`.
2. In the GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Run the **Deploy HOTDROP to GitHub Pages** workflow (or push any commit to `main`).
5. Your public alpha link will be live at `https://<your-username>.github.io/<repo-name>/`.

---

## 3. Player Privacy & Offline Fallback

- **No PII collected:** Only a random local session token (`hd_sid`), screen/match events, and user-submitted bug notes.
- **Consent & Toggle:** The Main Menu displays an Alpha notice strip, and the Side Drawer includes a 1-tap **Alpha Telemetry: ON / OFF** toggle (`localStorage.hd_telem_opt`).
- **Offline / Unconfigured Fallback:** If `endpoint` is blank or offline, the **Report Bug / Feedback** modal still lets testers **Copy JSON** or **Download `.json`** to share directly.

---

## 4. Local Pre-Deploy Checks

```bash
node --check src/game.js
npm test
node scripts/replay-audit.js
```
