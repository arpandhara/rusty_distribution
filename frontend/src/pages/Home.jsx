import { useEffect, useRef, useState } from 'react';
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
  },
  {
    num: '02',
    title: 'Branch and merge',
    desc: 'branches, merge, rebase, cherry-pick, stash and tags.',
  },
  {
    num: '03',
    title: 'Sync',
    desc: 'clone, fetch, pull and push with a compatible server.',
  },
  {
    num: '04',
    title: 'Code knowledge graph',
    desc: 'Rust, Python, TypeScript/TSX and Go, with a read-only MCP server.',
  },
  {
    num: '05',
    title: 'Terminal UI',
    desc: (
      <>
        Run <code>rusty</code> with no arguments.
      </>
    ),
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
            <Reveal key={item.num} delay={idx * 0.08} className="feature-row">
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
