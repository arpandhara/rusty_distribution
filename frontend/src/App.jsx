import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';
import Install from './pages/Install.jsx';
import FeaturePage from './pages/FeaturePage.jsx';
import Windows from './pages/Windows.jsx';
import MacOS from './pages/MacOS.jsx';
import Linux from './pages/Linux.jsx';
import NotFound from './pages/NotFound.jsx';
import { FEATURE_PAGES } from './data/features.js';
import { useDownloads } from './hooks/useDownloads.js';
import { useLenis } from './hooks/useLenis.js';

const LOADER_SESSION_KEY = 'rusty_loader_seen';

function shouldShowLoaderInitially() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showLoader, setShowLoader] = useState(shouldShowLoaderInitially);
  const [heroReady, setHeroReady] = useState(() => !shouldShowLoaderInitially());
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);

  const { data: downloads, loading, error } = useDownloads();

  // Lock Lenis while loader or menu is open
  useLenis(showLoader || menuOpen);

  useEffect(() => {
    if (!showLoader) {
      setHeroReady(true);
    }
  }, [showLoader]);

  const handleLoaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    setShowLoader(false);
    setHeroReady(true);
  }, []);

  const handleOpenMenu = useCallback(() => setMenuOpen(true), []);
  const handleCloseMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <style href="rusty-global" precedence="default">{STYLES}</style>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Loader visible={showLoader} onComplete={handleLoaderComplete} />

      <Header
        onOpenMenu={handleOpenMenu}
        burgerRef={burgerRef}
        isMenuOpen={menuOpen}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={handleCloseMenu}
        returnFocusRef={burgerRef}
      />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home downloads={downloads} heroReady={heroReady} />} />
          <Route path="/install" element={<Install />} />
          {FEATURE_PAGES.map((feature) => (
            <Route
              key={feature.slug}
              path={feature.path}
              element={<FeaturePage feature={feature} />}
            />
          ))}
          <Route
            path="/windows"
            element={
              <Windows downloads={downloads} loading={loading} error={error} />
            }
          />
          <Route
            path="/linux"
            element={
              <Linux downloads={downloads} loading={loading} error={error} />
            }
          />
          <Route path="/macos" element={<MacOS downloads={downloads} loading={loading} error={error} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </main>
    </MotionConfig>
  );
}

const STYLES = `
:root {
  --white: #ffffff;
  --brand: #ff6a00;
  --brand-deep: #b84a00;
  --brand-light: #ff9a52;
  --surface: #fff6f0;
  --ink: #1a0e06;
  --ink-soft: #6f625a;
  --ghost: #ffe1cc;
  --hairline: #f1ded1;
  --radius-card: 1.5rem;
  --radius-card-lg: 2rem;
  --radius-pill: 62.5rem;
  --font-sans: 'Onest', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}

html {
  font-size: 16px;
}

@media (max-width: 1920px) {
  html {
    font-size: max(14px, 0.8333vw);
  }
}

@media (max-width: 1440px) {
  html {
    font-size: max(14px, 1.1111vw);
  }
}

@media (max-width: 1024px) {
  html {
    font-size: max(14px, 1.5625vw);
  }
}

@media (max-width: 640px) {
  html {
    font-size: clamp(15px, 4.4444vw, 18px);
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background: var(--white);
  color: var(--ink);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: clip;
}

html.scroll-locked,
body.scroll-locked {
  overflow: hidden;
}

main {
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  overflow-x: clip;
}

@media (min-width: 640px) {
  main {
    padding: 0.75rem;
    gap: 1rem;
  }
}

h1,
h2,
h3,
h4,
p,
ul,
ol,
figure {
  margin: 0;
}

ul,
ol {
  padding: 0;
  list-style: none;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
  color: inherit;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

img,
svg {
  display: block;
}

code,
pre {
  font-family: var(--font-mono);
}

::selection {
  background: var(--brand);
  color: var(--ink);
}

:focus-visible {
  outline: 2px solid var(--brand-deep);
  outline-offset: 3px;
}

.on-brand :focus-visible {
  outline-color: var(--ink);
}

.on-dark :focus-visible {
  outline-color: var(--white);
}

.skip-link {
  position: fixed;
  top: -100%;
  left: 1rem;
  z-index: 200;
  padding: 0.75rem 1.25rem;
  border-radius: var(--radius-pill);
  background: var(--ink);
  color: var(--white);
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.skip-link:focus {
  top: 1rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Typography helpers */
.heading-xl {
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.025em;
}

.heading-lg {
  font-size: clamp(2.5rem, 6vw, 5.25rem);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.02em;
}

.heading-md {
  font-size: clamp(1.75rem, 3.6vw, 3rem);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.02em;
}

.clip-line {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  padding-bottom: 0.06em;
  margin-bottom: -0.06em;
}

.clip-word-wrap {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
  padding-bottom: 0.06em;
  margin-bottom: -0.06em;
}

.clip-word {
  display: inline-block;
  will-change: transform;
}

/* Brand Logo */
.brand-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-logo-img {
  height: 2.15rem;
  width: auto;
  display: block;
}

.brand-logo-fallback {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 600;
  font-size: 1.25rem;
  letter-spacing: -0.03em;
  line-height: 1;
  white-space: nowrap;
}

.brand-logo-fallback--white {
  color: var(--white);
}

.brand-logo-fallback--brand {
  color: var(--brand-deep);
}

.brand-logo-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.65rem;
  height: 1.65rem;
  border-radius: 0.4rem;
  font-weight: 600;
  font-size: 1rem;
  line-height: 1;
}

.brand-logo-fallback--white .brand-logo-mark {
  background: var(--white);
  color: var(--brand);
}

.brand-logo-fallback--brand .brand-logo-mark {
  background: var(--brand);
  color: var(--white);
}

/* Platform Pages (/windows, /linux) */
.platform-hero {
  position: relative;
  background: var(--brand);
  color: var(--ink);
  border-radius: var(--radius-card-lg);
  min-height: 70svh;
  padding: 6.5rem 1.25rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  overflow: hidden;
}

@media (min-width: 640px) {
  .platform-hero {
    padding: 7.5rem 2.25rem 2.5rem;
  }
}

.platform-hero-top {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  position: relative;
  z-index: 2;
}

.platform-hero-title {
  color: var(--white);
  font-size: clamp(3rem, 9.5vw, 7.75rem);
  font-weight: 500;
  line-height: 0.88;
  letter-spacing: -0.03em;
  text-transform: uppercase;
}

.platform-hero-note {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  align-self: flex-start;
  padding: 0.55rem 0.95rem;
  border-radius: var(--radius-pill);
  background: rgba(26, 14, 6, 0.1);
  color: var(--ink);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.35;
}

.platform-hero-bottom {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

/* Platform Body Sections */
.doc-section {
  background: var(--white);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card-lg);
  padding: 3.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

@media (min-width: 640px) {
  .doc-section {
    padding: 4.5rem 2.25rem;
  }
}

.doc-section--surface {
  background: var(--surface);
  border: none;
}

.steps-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--hairline);
}

.step-row {
  display: grid;
  grid-template-columns: 3.5rem 1fr;
  gap: 0.75rem 1.25rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid var(--hairline);
  align-items: start;
}

@media (max-width: 640px) {
  .step-row {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }
}

.step-num {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--brand-deep);
  letter-spacing: 0.08em;
  padding-top: 0.25rem;
}

.step-content {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  min-width: 0;
}

.step-title {
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--ink);
  line-height: 1.25;
}

.step-desc {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--ink-soft);
  max-width: 44rem;
}

.step-desc code {
  font-size: 0.875rem;
  background: var(--ghost);
  color: var(--ink);
  padding: 0.1rem 0.35rem;
  border-radius: 0.35rem;
}

.doc-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 900px) {
  .doc-two-col {
    grid-template-columns: 1fr;
  }
}

.doc-card {
  background: var(--surface);
  border-radius: var(--radius-card-lg);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .doc-card {
    padding: 2.5rem;
  }
}

.doc-card-text {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.doc-card-text code {
  font-size: 0.875rem;
  color: var(--ink);
  background: var(--ghost);
  padding: 0.1rem 0.35rem;
  border-radius: 0.35rem;
}

/* FAQ Accordion */
.faq-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--hairline);
}

.faq-item {
  border-bottom: 1px solid var(--hairline);
}

.faq-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: 1.5rem 0;
  text-align: left;
  font-size: clamp(1.05rem, 1.8vw, 1.35rem);
  font-weight: 500;
  line-height: 1.25;
  color: var(--ink);
}

.faq-icon {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 1px solid var(--hairline);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease, color 220ms ease;
}

.faq-icon--open {
  transform: rotate(45deg);
  background: var(--ink);
  color: var(--white);
  border-color: var(--ink);
}

.faq-answer-inner {
  padding-bottom: 1.5rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ink-soft);
  max-width: 48rem;
}

.faq-answer-inner code {
  font-size: 0.875rem;
  background: var(--ghost);
  color: var(--ink);
  padding: 0.1rem 0.35rem;
  border-radius: 0.35rem;
}

/* Cross-platform banner */
.other-platform-card {
  border-radius: var(--radius-card-lg);
  padding: 2.5rem 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .other-platform-card {
    padding: 3.25rem 2.5rem;
  }
}

.other-platform-card--linux {
  background: var(--ink);
  color: var(--white);
}

.other-platform-card--windows {
  background: var(--brand);
  color: var(--ink);
}

@media (hover: hover) and (min-width: 769px) {
  .other-platform-card:hover {
    transform: translateY(-6px);
  }
}

.other-platform-info {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.other-platform-title {
  font-size: clamp(1.75rem, 3.8vw, 3rem);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.02em;
}

.other-platform-sub {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  opacity: 0.86;
}

/* License callout on platform pages */
.license-banner {
  background: var(--surface);
  border-radius: var(--radius-card);
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.875rem;
  color: var(--ink-soft);
}

.license-banner a {
  color: var(--brand-deep);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  margin-bottom: 3rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.35rem;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .why-terminal-wrap {
    transform: rotate(0deg);
  }
}
`;
