# Rusty Download Website

Official download website for **Rusty**, a distributed version control system written in Rust, built with React, Vite, Motion, Lenis, and Express.

## Project Structure

```text
package.json
backend/
  index.js
  downloads/              # Place rusty.exe and rusty-linux-x86_64.tar.gz here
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

## Adding Download Files

Place the release binaries directly in `backend/downloads/`:

- Windows: `backend/downloads/rusty.exe`
- Linux x86-64: `backend/downloads/rusty-linux-x86_64.tar.gz`

The server reads each file's real size and SHA-256 digest automatically for `GET /api/downloads`, and serves them as attachments via `GET /download/windows` and `GET /download/linux`.

If neither a local file nor a redirect URL is configured, `available` is `false` and the download button displays **Coming soon** (disabled).

### Optional External Redirects

You can redirect either platform to an external URL using environment variables:

- `WINDOWS_URL` — redirects `GET /download/windows` to this URL (`sizeBytes` and `sha256` become `null` and are hidden in the UI).
- `LINUX_URL` — redirects `GET /download/linux` to this URL (`sizeBytes` and `sha256` become `null` and are hidden in the UI).

## Adding Logo Assets

Place the logo files (approx. 4:1 ratio) in `frontend/public/`:

- `frontend/public/rusty-logo.png` (orange logo, used on white surfaces)
- `frontend/public/rusty-logo-white.png` (white logo, used on orange surfaces)

## License

Using or distributing Rusty requires written permission. See [LICENSE](https://github.com/DeepArnav1102/rusty/blob/main/LICENSE).
