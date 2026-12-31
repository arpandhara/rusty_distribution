# Rusty Download Website

Official download website for **Rusty**, a distributed version control system written in Rust, built with React, Vite, Motion, Lenis, and Express.

## Project Structure

```text
package.json
backend/
  index.js
  installers.js           # Verified GitHub Actions downloads
frontend/
  index.html
  vite.config.js          # Proxies /api and /download to localhost:5000
  public/                 # Place rusty-logo.png and rusty-logo-white.png here
  src/
    main.jsx
    App.jsx
    styles.css
    pages/                # Home, Windows, Linux, NotFound
    components/           # Header, Footer, MenuOverlay, Loader, Reveal, PillButton,
                          # Eyebrow, CodeBlock, CommitGraph, FeatureCarousel, DownloadPanel
    hooks/                # useDownloads, useLenis
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start both servers together from the project root (Express API on `:5000` + Vite client on `:5173`):
   ```bash
   npm run dev
   ```
   Or run them in separate terminals:
   ```bash
   cd backend && npm run dev    # backend only (:5000)
   cd frontend && npm run dev   # frontend only (:5173)
   ```
3. Build and run in production mode:
   ```bash
   npm run build
   npm start
   ```
   The server listens on `http://localhost:5000` (or the `PORT` environment variable) and serves `frontend/dist`.

## Installer downloads

Use Node.js 20+ and run the Express backend. The website checks the latest published GitHub Release in `DeepArnav1102/rusty` every ten minutes on demand. `/download/windows`, `/download/linux` (Ubuntu), `/download/arch`, `/download/fedora`, `/download/macos` (Apple Silicon) and `/download/macos-intel` redirect to the corresponding installer assets. `/api/downloads` reports filenames, versions, sizes and SHA-256 digests.

No token is required for public releases. An optional server-only `GITHUB_TOKEN` with Contents read access increases the API rate limit. Before the first release, the backend can serve the previous verified build from run 53018772850 via nightly.link or a token with Actions read access. New testing builds never replace published releases. The last complete release stays cached during transient failures.

## Adding Logo Assets

Place the logo files (approx. 4:1 ratio) in `frontend/public/`:

- `frontend/public/rusty-logo.png` (orange logo, used on white surfaces)
- `frontend/public/rusty-logo-white.png` (white logo, used on orange surfaces)

## License

Using or distributing Rusty requires written permission. See [LICENSE](https://github.com/DeepArnav1102/rusty/blob/main/LICENSE).
