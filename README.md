# BHAIRAVA — Blood of the Smashana | Full GDD (React version)

This is the EXACT professional React version — same App.tsx, same concept art, same layout.

## How to put it on GitHub (2 minutes)

### Option A — Automatic (recommended)
1. Create a new repo on GitHub, e.g. `bhairava-gdd`
2. Upload ALL files from this ZIP to the repo (keep the folder structure: `src/App.tsx`, `src/assets/`, `package.json`, `.github/workflows/deploy.yml`)
3. Go to repo → **Settings → Pages** → Source: **GitHub Actions**
4. Wait 1-2 min → your live link appears at top of Settings → Pages
   `https://YOUR-USERNAME.github.io/bhairava-gdd/`

GitHub Actions will run `npm ci` + `npm run build` and publish the `dist/` folder. You never need to build locally.

### Option B — Vercel / Netlify (easiest, also free)
1. Upload this folder to GitHub (same as above)
2. Go to vercel.com → Add New → Import Git Repository → pick this repo → Deploy
   No settings to change. Done in ~1 min.

### Option C — Build locally, upload only dist/
1. `npm install`
2. `npm run build`
3. Upload ONLY the contents of the `dist/` folder to a repo, enable Pages from branch.
   Do NOT upload App.tsx / src/ alone — Pages cannot run React source.

## What NOT to do
- Do NOT upload only App.tsx + assets to GitHub Pages and expect it to work. Pages serves static HTML, it does not compile React.
- Do NOT rename App.tsx to index.html.
