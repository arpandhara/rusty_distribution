<div align="center">

<img src="./frontend/public/rusty-logo.png" alt="Rusty logo" width="268" />

# Rusty Download Website

Official download and documentation website for **[Rusty](https://github.com/DeepArnav1102/rusty)** — a content-addressed, crash-safe distributed version control system written from scratch in Rust with an embedded code knowledge graph.

[Website Features](#what-has-been-built) · [Pages & Routes](#pages--routes) · [Project Structure](#project-structure) · [Run Locally](#run-locally) · [Backend API](#backend-api) · [License](#license)

</div>

---

## About

This repository contains the full web frontend and Express 5 backend for the **Rusty** website. It lets users:

- Explore Rusty's core capabilities with real CLI commands, workflows, REST protocol docs, and MCP tool references sourced directly from [`DeepArnav1102/rusty`](https://github.com/DeepArnav1102/rusty).
- Download platform installers for **Windows**, **Linux**, and **macOS** (with SHA-256 verification and file metadata pulled from GitHub Releases or a pinned verified CI run).
- Install **`rusty`** and its short alias **`rty`** directly from GitHub via Cargo using copyable OS-specific command tabs.

---

## What Has Been Built

- **Editorial Orange / White / Ink Design System**
  - Custom responsive layout scaling fluidly from `360px` mobile to `1920px+` desktop.
  - All CSS is **inlined inside JSX files** using React 19 deduplicated `<style href="..." precedence="default">` tags — **zero standalone `.css` files**.
  - `Onest` (400/500/600) and `JetBrains Mono` (400) typography via Google Fonts.
  - Transparent orange (`rusty-logo.png`) and white (`rusty-logo-white.png`) logo marks plus custom crab badge favicon (`favicon.png`).
- **Motion & Accessibility**
  - Spring-based animations via `motion/react` and smooth scrolling via `lenis` (locked when loader or menu is open).
  - First-visit session loader curtain, clip-mask word reveals, scroll-driven commit graph SVG and horizontal word parallax.
  - Keyboard-accessible menu overlay (focus trap + `Esc` close), keyboard-navigable install tabs, visible focus rings, `aria-live` copy feedback (`"Copied!"`), and full `prefers-reduced-motion` support.
- **Verified Installer Backend (`backend/`)**
  - Express 5 server with `node --watch` dev mode and timestamped `[info]` / `[error]` logging.
  - Fetches installer metadata and artifacts from `DeepArnav1102/rusty` GitHub Releases (or a pinned verified Actions run before the first release) with `adm-zip` SHA-256 checksum validation and automatic caching.
  - Express 5 compatible SPA fallback serving `frontend/dist`.
  - Dedicated `backend/package.json` and `frontend/package.json` so you can run both servers together from the root or independently in separate terminals.

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Home page — orange hero with animated commit graph SVG & command carousel, *Why Rusty* parallax carousel, 4 clickable feature rows, platform cards, stats band (`4` languages, `7` MCP tools, `256`-bit SHA, `2` commands), embedded *Download & Install Rusty* section, and *First commit* cards. |
| `/install` | Dedicated installation guide with interactive tabs (**Linux / macOS (Cargo)**, **Arch Linux (pacman)**, **Windows Terminal (PowerShell)**, **Clone & Build from Source**), prerequisites, Cargo bin `PATH` notes, and upgrade snippet. |
| `/windows` | Windows download page with live installer metadata, SHA-256 copy, setup steps, verification command, source build, and FAQ accordion. |
| `/linux` | Linux download page with live installer metadata, SHA-256 verification, install steps, source build, and FAQ accordion. |
| `/macos` | macOS download page offering both **Apple Silicon (`arm64`)** and **Intel (`x86_64`)** `.pkg` installers. |
| `/features/version-control` | Feature 01 — `init`, `status`, `add`, `rm`, `mv`, `clean`, `commit`, `hash-object`, `config`, `log`, `show`, `diff`, `grep`, `blame`, `reflog`, `bisect`, `fsck`, `gc`, `prune`, and `.rusty/` anatomy. |
| `/features/branch-and-merge` | Feature 02 — `branch`, `switch`, `checkout`, `restore`, `merge`, `rebase`, `cherry-pick`, `revert`, `stash`, signed `tag`, `reset` / `recover reset`, and conflict resolution flow. |
| `/features/sync` | Feature 03 — `login`, `whoami`, `logout`, `clone`, `remote`, `fetch`, `pull`, `push`, REST endpoint table, and `ref-cas-v1` compare-and-swap payload. |
| `/features/code-knowledge-graph` | Feature 04 — `rusty graph` commands, all **7 read-only MCP tools**, `mcpServers` JSON config, `.rusty/config` `kg` settings, and standalone `kg` CLI. |
| `*` | Styled 404 page with navigation back home and to downloads. |

---

## Project Structure

```text
package.json              # Root scripts: dev (both via concurrently), build, start
LICENSE                   # Use & Download Only License (Arpan Dhara, Abhijit Karmakar, Arnav Deep)
.env.example              # Environment variable reference
backend/
  package.json            # Standalone backend dev/start scripts (node --watch index.js)
  index.js                # Express 5 server, API routes, timestamped logger, SPA fallback
  installers.js           # GitHub Releases / verified CI artifact fetcher with SHA-256 checks
  downloads/              # Optional local downloads directory
frontend/
  package.json            # Standalone frontend dev/build scripts (Vite)
  index.html              # Google Fonts & crab badge favicon
  vite.config.js          # Dev server (:5173) proxying /api and /download to :5000
  public/                 # rusty-logo.png, rusty-logo-white.png, favicon.png
  src/
    main.jsx
    App.jsx               # Routes, global CSS-in-JSX, loader, menu & Lenis
    data/
      features.js         # Verified docs & commands for the 4 feature pages
      installMethods.js   # Verified Cargo & source install commands
    pages/                # Home, Install, FeaturePage, Windows, Linux, MacOS, NotFound
    components/           # Header, Footer, MenuOverlay, Loader, Reveal, PillButton,
                          # Eyebrow, CodeBlock, CommitGraph, FeatureCarousel,
                          # DownloadPanel, InstallRusty
    hooks/                # useDownloads, useLenis
```

---

## Run Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start development servers

Run **both** servers together from the project root:

```bash
npm run dev
```

Or run them in **separate terminals**:

```bash
cd backend && npm run dev    # Backend only  → http://localhost:5000
cd frontend && npm run dev   # Frontend only → http://localhost:5173
```

### 3. Production build & start

```bash
npm run build
npm start
```

In production, Express serves `frontend/dist` on `PORT` (defaults to `5000`).

---

## Backend API

| Endpoint | Description |
|---|---|
| `GET /api/downloads` | Returns availability, `fileName`, `version`, `sizeBytes`, `sha256`, and `url` for each verified platform installer (`windows`, `linux`, `macos`, `macos-intel`, plus `arch` / `fedora` when published in a GitHub Release). |
| `GET /download/:platform` | Redirects to the GitHub Release asset or streams the verified installer archive as an attachment (`404` for unknown platforms, `503` if temporarily unavailable). |

### Optional Environment Variables

- `PORT` — HTTP port for the backend server (default: `5000`).
- `GITHUB_TOKEN` — optional GitHub token used when querying the GitHub API / downloading Actions artifacts for higher rate limits.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, `react-router-dom` 7, `motion` (`motion/react`), `lenis`, plain CSS-in-JSX
- **Backend:** Node.js (ESM), Express 5, `adm-zip`
- **Tooling:** `concurrently`

---

## License

### This Website
Copyright (c) 2027 **Arpan Dhara, Abhijit Karmakar, and Arnav Deep**.
Licensed under the **Use and Download Only License (No Modifications)** — see [`LICENSE`](./LICENSE). You may view, download, and use this software as provided, but modifying, updating, or redistributing copies requires prior written permission from the copyright holders.

### Upstream Rusty VCS
Using or distributing the [Rusty](https://github.com/DeepArnav1102/rusty) VCS requires prior written permission (see upstream [`LICENSE`](https://github.com/DeepArnav1102/rusty/blob/master/LICENSE)). The standalone `kg/` knowledge-graph crate is licensed under **MIT OR Apache-2.0**.
