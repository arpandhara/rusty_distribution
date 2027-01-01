import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import CommitGraph from '../components/CommitGraph.jsx';
import FeatureCarousel from '../components/FeatureCarousel.jsx';
import Eyebrow from '../components/Eyebrow.jsx';
import PillButton from '../components/PillButton.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import InstallRusty from '../components/InstallRusty.jsx';
import Reveal, { ClipReveal, EXPO_EASE } from '../components/Reveal.jsx';

const WHY_SLIDES = [
  {
    id: 'readable',
    row1: ['Readable', 'History'],
    row2: ['You can', 'Inspect'],
    cmd: 'rusty log --oneline --graph',
    terminalTitle: 'history',
    output: 'Object graph and JSON manifests readable straight from .rusty/',
    caption: 'SHA-256 content addressing and readable JSON manifests under .rusty/.',
  },
  {
    id: 'crash-safe',
    row1: ['Built', 'Crash'],
    row2: ['Safe', 'First'],
    cmd: 'rusty fsck --strict',
    terminalTitle: 'integrity',
    output: 'Atomic file replacement, locks, journals and checksummed backups.',
    caption: 'Atomic file replacement, locks, operation journals and checksummed backups.',
  },
  {
    id: 'code-aware',
    row1: ['Code', 'Aware'],
    row2: ['By', 'Design'],
    cmd: 'rusty graph query callers hello',
    terminalTitle: 'graph',
    output: 'Rust, Python, TypeScript/TSX and Go indexed without a daemon.',
    caption: 'A built-in code knowledge graph, no daemon or external database.',
  },
];

const FEATURES = [
  {
    num: '01',
    title: 'Version control',
    desc: 'init, status, add, commit, diff, log, blame.',
    path: '/features/version-control',
  },
  {
    num: '02',
    title: 'Branch and merge',
    desc: 'branches, merge, rebase, cherry-pick, stash and tags.',
    path: '/features/branch-and-merge',
  },
  {
    num: '03',
    title: 'Sync',
    desc: 'clone, fetch, pull and push with a compatible server.',
    path: '/features/sync',
  },
  {
    num: '04',
    title: 'Code knowledge graph',
    desc: 'Rust, Python, TypeScript/TSX and Go, with a read-only MCP server.',
    path: '/features/code-knowledge-graph',
  },
];

const FIRST_COMMANDS = [
  {
    num: '01',
    title: 'Initialize a repository',
    code: 'rusty init',
  },
  {
    num: '02',
    title: 'Stage your files',
    code: 'rusty add .',
  },
  {
    num: '03',
    title: 'Record your first commit',
    code: 'rusty commit -m "First commit"',
  },
  {
    num: '04',
    title: 'Inspect the history',
    code: 'rusty log',
  },
];

function WindowsIcon() {
  return (
    <svg
      className="platform-icon"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 12.5L29.5 9.2V30.2H6V12.5Z" fill="currentColor" />
      <path d="M33.5 8.6L58 5V30.2H33.5V8.6Z" fill="currentColor" />
      <path d="M6 34H29.5V54.8L6 51.5V34Z" fill="currentColor" />
      <path d="M33.5 34H58V59L33.5 55.4V34Z" fill="currentColor" />
    </svg>
  );
}

function LinuxIcon() {
  return (
    <svg
      className="platform-icon"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="10"
        width="52"
        height="44"
        rx="10"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <path
        d="M19 25L28 32L19 39"
        stroke="#ff9a52"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33 40H45"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WhyRustySection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const row1X = useTransform(scrollYProgress, [0, 1], ['-3.5%', '3.5%']);
  const row2X = useTransform(scrollYProgress, [0, 1], ['3.5%', '-3.5%']);

  const slide = WHY_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + WHY_SLIDES.length) % WHY_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % WHY_SLIDES.length);
  };

  return (
    <section
      ref={sectionRef}
      className="why-section"
      aria-label="Why Rusty"
    >
      <div className="why-top-bar">
        <Eyebrow tone="brand">Why Rusty</Eyebrow>
        <div className="why-controls">
          <button
            type="button"
            className="round-icon-btn"
            onClick={handlePrev}
            aria-label="Previous reason"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="round-icon-btn"
            onClick={handleNext}
            aria-label="Next reason"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8 6 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="why-stage">
        <motion.div
          className="why-word-row"
          style={prefersReduced ? undefined : { x: row1X }}
        >
          <span className="why-word--ghost">
            <ClipReveal
              key={`${slide.id}-r1a`}
              lines={[slide.row1[0]]}
              active
              delayStart={0}
              duration={0.9}
            />
          </span>
          <span className="why-word--ghost">
            <ClipReveal
              key={`${slide.id}-r1b`}
              lines={[slide.row1[1]]}
              active
              delayStart={0.08}
              duration={0.9}
            />
          </span>
        </motion.div>

        <div className="why-terminal-wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              className="why-terminal on-dark"
              initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: prefersReduced ? 0 : 0.38, ease: EXPO_EASE }}
            >
              <div className="why-terminal-bar">
                <div className="why-terminal-dots" aria-hidden="true">
                  <span className="why-terminal-dot" />
                  <span className="why-terminal-dot" />
                  <span className="why-terminal-dot" />
                </div>
                <span className="why-terminal-title">{slide.terminalTitle}</span>
              </div>
              <div className="why-terminal-cmd">
                <span className="code-prompt">$ </span>
                {slide.cmd}
              </div>
              <p className="why-terminal-out">{slide.output}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          className="why-word-row"
          style={prefersReduced ? undefined : { x: row2X }}
        >
          <span className="why-word--ink">
            <ClipReveal
              key={`${slide.id}-r2a`}
              lines={[slide.row2[0]]}
              active
              delayStart={0.14}
              duration={0.9}
            />
          </span>
          <span className="why-word--ghost">
            <ClipReveal
              key={`${slide.id}-r2b`}
              lines={[slide.row2[1]]}
              active
              delayStart={0.22}
              duration={0.9}
            />
          </span>
        </motion.div>
      </div>

      <div className="why-bottom">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${slide.id}-caption`}
            className="why-caption"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: EXPO_EASE }}
          >
            {slide.caption}
          </motion.p>
        </AnimatePresence>

        <div className="why-dots" role="tablist" aria-label="Why Rusty slides">
          {WHY_SLIDES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              aria-label={`Slide ${idx + 1}: ${item.row1.join(' ')} ${item.row2.join(' ')}`}
              className={`why-dot ${idx === slideIndex ? 'why-dot--active' : ''}`.trim()}
              onClick={() => setSlideIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home({ heroReady, downloads }) {
  const heroRef = useRef(null);

  useEffect(() => {
    document.title = 'Rusty — Own your history';
  }, []);

  return (
    <>
      <style href="rusty-home" precedence="default">{STYLES}</style>
      {/* 7.1 Hero */}
      <section ref={heroRef} className="hero-card on-brand">
        <CommitGraph containerRef={heroRef} ready={heroReady} />

        <div className="hero-title-wrap">
          <h1 className="hero-title">
            <ClipReveal
              lines={['OWN YOUR', 'HISTORY.']}
              active={heroReady}
              delayStart={0.05}
              stagger={0.14}
              duration={1.1}
            />
          </h1>
        </div>

        <div className="hero-bottom">
          <Reveal active={heroReady} delay={0.35} className="hero-copy">
            <p className="hero-kicker">Commit. Branch. Sync.</p>
            <p className="hero-lead">
              A distributed version control system written from scratch in Rust.
            </p>
            <div className="hero-actions">
              <PillButton href="/download/windows" download variant="white">
                Download for Windows
              </PillButton>
              <PillButton to="/linux" variant="ink">
                Download for Linux
              </PillButton>
              <PillButton to="/macos" variant="white">
                Download for macOS
              </PillButton>
            </div>
          </Reveal>

          <FeatureCarousel />
        </div>
      </section>

      {/* 7.2 Why Rusty carousel */}
      <WhyRustySection />

      {/* 7.3 Features */}
      <section id="features" className="features-section">
        <div className="section-header">
          <Eyebrow tone="brand">What&apos;s inside</Eyebrow>
          <h2 className="heading-lg">
            <ClipReveal
              lines={['Built for', 'real work']}
              inView
              stagger={0.14}
              duration={1.1}
            />
          </h2>
        </div>

        <div className="features-list">
          {FEATURES.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.08}>
              <Link to={item.path} className="feature-row">
                <span className="feature-num">{item.num}</span>
                <div className="feature-body">
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-desc">{item.desc}</p>
                </div>
                <span className="feature-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h9.5M8.5 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7.4 Choose your platform */}
      <section id="platforms" className="platforms-section">
        <div className="section-header">
          <Eyebrow tone="brand">Downloads</Eyebrow>
          <h2 className="heading-lg">
            <ClipReveal
              lines={['Pick your', 'platform']}
              inView
              stagger={0.14}
              duration={1.1}
            />
          </h2>
        </div>

        <div className="platforms-grid">
          <Reveal delay={0}>
            <article className="platform-card platform-card--windows on-brand">
              <div className="platform-card-top">
                <WindowsIcon />
                <span className="platform-card-tag">{downloads.windows.version ? `v${downloads.windows.version}` : 'Installer'}</span>
              </div>
              <div className="platform-card-body">
                <h3 className="platform-card-title">Windows</h3>
                <p className="platform-card-file">{downloads.windows.fileName}</p>
                <p className="platform-card-note">
                  Windows support is best effort. Verify your SHA-256 hash after download.
                </p>
                <div className="platform-card-cta">
                  <PillButton href="/download/windows" download variant="white">
                    Windows download
                  </PillButton>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.11}>
            <article className="platform-card platform-card--linux on-dark">
              <div className="platform-card-top">
                <LinuxIcon />
                <span className="platform-card-tag">x86-64</span>
              </div>
              <div className="platform-card-body">
                <h3 className="platform-card-title">Linux</h3>
                <p className="platform-card-file">.deb / .pkg.tar.zst / .rpm</p>
                <p className="platform-card-note">
                  Install your distribution’s package, then open Rusty Setup from Applications.
                </p>
                <div className="platform-card-cta hero-actions">
                  <PillButton href="/download/linux" download variant="brand">Ubuntu</PillButton>
                  <PillButton href="/download/arch" download disabled={!downloads.arch.available} variant="white">Arch</PillButton>
                  <PillButton href="/download/fedora" download disabled={!downloads.fedora.available} variant="white">Fedora</PillButton>
                </div>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.22}>
            <article className="platform-card platform-card--windows on-brand">
              <div className="platform-card-top">
                <svg className="platform-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M12 17v4M7 21h10M2 14h20" />
                </svg>
                <span className="platform-card-tag">{downloads.macos.version ? `v${downloads.macos.version}` : 'Installer'}</span>
              </div>
              <div className="platform-card-body">
                <h3 className="platform-card-title">macOS</h3>
                <p className="platform-card-file">Apple Silicon / Intel · .pkg</p>
                <p className="platform-card-note">Check About This Mac to choose your installer.</p>
                <div className="platform-card-cta hero-actions">
                  <PillButton href="/download/macos" download variant="white">Apple Silicon</PillButton>
                  <PillButton href="/download/macos-intel" download variant="ink">Intel</PillButton>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 7.5 Numbers */}
      <section className="numbers-section on-dark" aria-label="Rusty at a glance">
        <div className="numbers-grid">
          <Reveal delay={0} className="number-stat">
            <span className="number-value">4</span>
            <span className="number-label">languages parsed</span>
          </Reveal>
          <Reveal delay={0.11} className="number-stat">
            <span className="number-value">7</span>
            <span className="number-label">MCP tools</span>
          </Reveal>
          <Reveal delay={0.22} className="number-stat">
            <span className="number-value">256</span>
            <span className="number-label">-bit SHA object IDs</span>
          </Reveal>
          <Reveal delay={0.33} className="number-stat">
            <span className="number-value">2</span>
            <span className="number-label">
              commands, <code>rusty</code> and <code>rty</code>
            </span>
          </Reveal>
        </div>
      </section>

      {/* 7.5b Download & Install Rusty */}
      <InstallRusty id="install" />

      {/* 7.6 First commit */}
      <section className="start-section">
        <div className="section-header">
          <Eyebrow tone="brand">First commit</Eyebrow>
          <h2 className="heading-lg">
            <ClipReveal
              lines={['Four commands', 'to start']}
              inView
              stagger={0.14}
              duration={1.1}
            />
          </h2>
        </div>

        <div className="start-grid">
          {FIRST_COMMANDS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.11} className="start-card">
              <div className="start-card-head">
                <h3 className="start-card-title">{item.title}</h3>
                <span className="start-card-num">{item.num}</span>
              </div>
              <CodeBlock code={item.code} prompt="$" compact />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

const STYLES = `
/* Home Hero */
.hero-card {
  position: relative;
  background: var(--brand);
  color: var(--ink);
  border-radius: var(--radius-card-lg);
  min-height: max(36rem, calc(100svh - 1.5rem));
  padding: 6.25rem 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

@media (min-width: 640px) {
  .hero-card {
    padding: 7rem 2.25rem 2.25rem;
  }
}

.hero-graph-layer {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  opacity: 0.34;
  padding: 0 2%;
}

.hero-graph-svg {
  width: 100%;
  max-width: 92rem;
  height: auto;
  overflow: visible;
}

.hero-title-wrap {
  position: relative;
  z-index: 2;
  margin-top: auto;
  margin-bottom: auto;
}

.hero-title {
  color: var(--white);
  font-size: 12.5vw;
  font-weight: 500;
  line-height: 0.85;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  user-select: none;
}

@media (min-width: 1920px) {
  .hero-title {
    font-size: clamp(7rem, 12.5vw, 15rem);
  }
}

.hero-bottom {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  padding-top: 1.5rem;
}

.hero-copy {
  max-width: 34rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.hero-kicker {
  font-size: clamp(1.125rem, 1.8vw, 1.5rem);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--ink);
}

.hero-lead {
  font-size: 1rem;
  line-height: 1.45;
  color: var(--ink);
  max-width: 28rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.35rem;
}

/* Section 7.2: Why Rusty Carousel */
.why-section {
  position: relative;
  background: var(--white);
  border-radius: var(--radius-card-lg);
  padding: 5.5rem 1.25rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

@media (min-width: 640px) {
  .why-section {
    padding: 7rem 2.25rem;
  }
}

.why-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: relative;
  z-index: 4;
}

.why-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.round-icon-btn {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 1px solid var(--hairline);
  background: var(--white);
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease, transform 220ms ease;
}

@media (hover: hover) and (min-width: 769px) {
  .round-icon-btn:hover {
    background: var(--ink);
    color: var(--white);
    border-color: var(--ink);
  }
}

.why-stage {
  position: relative;
  min-height: 22rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding: 2rem 0;
}

@media (min-width: 768px) {
  .why-stage {
    min-height: 29rem;
  }
}

.why-word-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  column-gap: clamp(0.75rem, 3vw, 2.5rem);
  row-gap: 0.2rem;
  font-size: clamp(2.75rem, 11vw, 8.75rem);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  text-align: center;
  will-change: transform;
}

.why-word--ghost {
  color: var(--ghost);
}

.why-word--ink {
  color: var(--ink);
}

.why-terminal-wrap {
  position: relative;
  z-index: 3;
  width: min(30rem, 92%);
  margin: -1.5rem auto;
  transform: rotate(6deg);
}

@media (max-width: 640px) {
  .why-terminal-wrap {
    margin: 0.5rem auto;
    transform: rotate(3deg);
  }
}

.why-terminal {
  background: var(--ink);
  color: var(--white);
  border-radius: var(--radius-card);
  padding: 1.15rem 1.35rem 1.35rem;
  box-shadow: 0 32px 70px -24px rgba(26, 14, 6, 0.38);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.why-terminal-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.why-terminal-dots {
  display: inline-flex;
  gap: 0.38rem;
}

.why-terminal-dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.28);
}

.why-terminal-dot:first-child {
  background: var(--brand);
}

.why-terminal-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--brand-light);
  letter-spacing: 0.1em;
}

.why-terminal-cmd {
  font-family: var(--font-mono);
  font-size: clamp(0.875rem, 1.35vw, 1rem);
  color: var(--white);
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.why-terminal-out {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px dashed rgba(255, 255, 255, 0.12);
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.78);
}

.why-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  position: relative;
  z-index: 4;
}

.why-caption {
  max-width: 34rem;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.why-dots {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.why-dot {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: var(--ghost);
  transition: width 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease;
}

.why-dot--active {
  width: 1.75rem;
  border-radius: var(--radius-pill);
  background: var(--brand);
}

/* Section 7.3: Features */
.features-section {
  background: var(--surface);
  border-radius: var(--radius-card-lg);
  padding: 5rem 1.25rem 7rem;
}

@media (min-width: 640px) {
  .features-section {
    padding: 6.5rem 2.25rem 8.5rem;
  }
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  margin-bottom: 3rem;
}

.features-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--hairline);
}

.feature-row {
  display: grid;
  grid-template-columns: 3.5rem 1fr auto;
  align-items: center;
  gap: 1rem 1.5rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid var(--hairline);
  transition: background-color 220ms ease, padding-inline 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (max-width: 640px) {
  .feature-row {
    grid-template-columns: 2.5rem 1fr auto;
    padding: 1.35rem 0;
    gap: 0.75rem 0.9rem;
  }
}

.feature-num {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--brand-deep);
  letter-spacing: 0.08em;
}

.feature-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.feature-title {
  font-size: clamp(1.35rem, 2.6vw, 2.1rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.feature-desc {
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.feature-desc code {
  font-size: 0.875rem;
  color: var(--ink);
  background: var(--ghost);
  padding: 0.1rem 0.35rem;
  border-radius: 0.35rem;
}

.feature-arrow {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  border: 1px solid var(--hairline);
  background: var(--white);
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms ease, color 220ms ease, border-color 220ms ease;
}

@media (hover: hover) and (min-width: 769px) {
  .feature-row:hover {
    padding-inline: 0.75rem;
  }

  .feature-row:hover .feature-arrow {
    transform: translateX(6px);
    background: var(--brand);
    border-color: var(--brand);
    color: var(--ink);
  }
}

/* Section 7.4: Choose Your Platform */
.platforms-section {
  position: relative;
  z-index: 3;
  margin-top: -2.5rem;
  background: var(--white);
  border-radius: var(--radius-card-lg);
  padding: 4.5rem 1.25rem 5rem;
  border: 1px solid var(--hairline);
}

@media (min-width: 640px) {
  .platforms-section {
    padding: 5.5rem 2.25rem 6rem;
  }
}

.platforms-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

@media (min-width: 1100px) {
  .platforms-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .platforms-grid {
    grid-template-columns: 1fr;
  }
}

.platform-card {
  border-radius: var(--radius-card-lg);
  padding: 2rem;
  min-height: 26rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 320ms ease;
}

@media (min-width: 640px) {
  .platform-card {
    padding: 2.5rem;
    min-height: 31rem;
  }
}

@media (min-width: 769px) {
  .platform-card--linux {
    margin-top: 3.25rem;
  }
}

.platform-card--windows {
  background: var(--brand);
  color: var(--ink);
}

.platform-card--linux {
  background: var(--ink);
  color: var(--white);
}

@media (hover: hover) and (min-width: 769px) {
  .platform-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 28px 50px -28px rgba(26, 14, 6, 0.35);
  }
}

.platform-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.platform-icon {
  width: 4.25rem;
  height: 4.25rem;
  flex-shrink: 0;
}

.platform-card-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.4rem 0.75rem;
  border-radius: var(--radius-pill);
}

.platform-card--windows .platform-card-tag {
  border: 1px solid rgba(26, 14, 6, 0.25);
  color: var(--ink);
}

.platform-card--linux .platform-card-tag {
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: var(--brand-light);
}

.platform-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.platform-card-title {
  font-size: clamp(2.25rem, 4vw, 3.5rem);
  font-weight: 500;
  line-height: 0.95;
  letter-spacing: -0.025em;
}

.platform-card-file {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  opacity: 0.9;
  overflow-wrap: anywhere;
}

.platform-card-note {
  font-size: 0.9375rem;
  line-height: 1.45;
  max-width: 24rem;
}

.platform-card--windows .platform-card-note {
  color: var(--ink);
}

.platform-card--linux .platform-card-note {
  color: rgba(255, 255, 255, 0.82);
}

.platform-card-cta {
  padding-top: 0.5rem;
}

/* Section 7.5: Numbers Band */
.numbers-section {
  background: var(--brand-deep);
  color: var(--white);
  border-radius: var(--radius-card-lg);
  padding: 4rem 1.25rem;
}

@media (min-width: 640px) {
  .numbers-section {
    padding: 5rem 2.25rem;
  }
}

.numbers-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 2rem 1.5rem;
}

@media (max-width: 900px) {
  .numbers-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .numbers-grid {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
}

.number-stat {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.28);
}

.number-value {
  font-size: clamp(3rem, 5.5vw, 4.75rem);
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.03em;
  color: var(--white);
}

.number-label {
  font-size: 0.9375rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.92);
}

.number-label code {
  font-size: 0.875rem;
  background: rgba(255, 255, 255, 0.16);
  padding: 0.1rem 0.38rem;
  border-radius: 0.35rem;
}

/* Section 7.6: First Commit */
.start-section {
  background: var(--surface);
  border-radius: var(--radius-card-lg);
  padding: 5rem 1.25rem;
}

@media (min-width: 640px) {
  .start-section {
    padding: 6rem 2.25rem;
  }
}

.start-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 768px) {
  .start-grid {
    grid-template-columns: 1fr;
  }
}

.start-card {
  background: var(--white);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (min-width: 769px) {
  .start-card:hover {
    transform: translateY(-8px);
  }
}

.start-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.start-card-num {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--brand-deep);
  letter-spacing: 0.08em;
}

.start-card-title {
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--ink);
}
`;
