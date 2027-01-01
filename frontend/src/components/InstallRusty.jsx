import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Eyebrow from './Eyebrow.jsx';
import PillButton from './PillButton.jsx';
import CodeBlock from './CodeBlock.jsx';
import Reveal, { ClipReveal, EXPO_EASE } from './Reveal.jsx';
import {
  INSTALL_TABS,
  PREREQUISITES,
  RUSTY_LINKS,
  UPGRADE_COMMAND,
} from '../data/installMethods.js';

export default function InstallRusty({
  id = 'install',
  showHeading = true,
  className = '',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const prefersReduced = useReducedMotion();

  const activeTab = INSTALL_TABS[activeIndex];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % INSTALL_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + INSTALL_TABS.length) % INSTALL_TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = INSTALL_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      <style href="rusty-install" precedence="default">{STYLES}</style>
      <section
        id={id}
      className={`install-section ${className}`.trim()}
      aria-label="Download and install Rusty"
    >
      {showHeading && (
        <div className="install-header">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow tone="brand">Download &amp; Install</Eyebrow>
            <h2 className="heading-lg">
              <ClipReveal
                lines={['Install Rusty', 'onto PATH']}
                inView
                stagger={0.14}
                duration={1.1}
              />
            </h2>
          </div>

          <div className="install-quick-links">
            <PillButton href={RUSTY_LINKS.repo} external variant="ink">
              GitHub Repository
            </PillButton>
            <PillButton href={RUSTY_LINKS.releases} external variant="outline">
              Releases
            </PillButton>
          </div>
        </div>
      )}

      {/* Availability & PATH notice */}
      <Reveal delay={0.05} className="install-notice">
        <span className="install-notice-tag">Source install only today</span>
        <p className="install-notice-copy">
          There are no published GitHub Releases, crates.io packages, or Arch/AUR
          packages yet. Every command below builds directly from GitHub and works
          today. Both <code>rusty</code> and its short alias <code>rty</code> are
          installed into Cargo&apos;s bin directory (<code>~/.cargo/bin</code> on
          Linux/macOS, <code>%USERPROFILE%\.cargo\bin</code> on Windows).
        </p>
      </Reveal>

      {/* Prerequisites */}
      <div className="install-prereqs" aria-label="Prerequisites">
        {PREREQUISITES.map((item, idx) => (
          <Reveal key={item.name} delay={idx * 0.06} className="install-prereq-card">
            <span className="install-prereq-num">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="install-prereq-title">{item.name}</h3>
            <p className="install-prereq-desc">{item.detail}</p>
          </Reveal>
        ))}
      </div>

      {/* Tabs + Command Blocks */}
      <div className="install-tabs-shell">
        <div
          className="install-tablist"
          role="tablist"
          aria-label="Installation method"
        >
          {INSTALL_TABS.map((tab, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`install-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`install-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                className={`install-tab ${isSelected ? 'install-tab--active' : ''}`.trim()}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
              >
                <span className="install-tab-label-full">{tab.label}</span>
                <span className="install-tab-label-short">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            role="tabpanel"
            id={`install-panel-${activeTab.id}`}
            aria-labelledby={`install-tab-${activeTab.id}`}
            className="install-tabpanel"
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: EXPO_EASE }}
          >
            {activeTab.note && (
              <p className="install-tab-note">{activeTab.note}</p>
            )}

            <div className="install-commands-list">
              {activeTab.blocks.map((block) => (
                <div key={block.label} className="install-command-item">
                  <CodeBlock
                    label={block.label}
                    code={block.code}
                    copyAriaLabel={`Copy command: ${block.label}`}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Upgrade snippet */}
      <Reveal delay={0.08} className="install-upgrade">
        <div className="install-upgrade-head">
          <span className="eyebrow eyebrow--brand">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Upgrade</span>
          </span>
          <p className="install-upgrade-copy">
            Rebuild and replace your existing <code>rusty</code> and <code>rty</code>{' '}
            binaries from the latest commit on GitHub.
          </p>
        </div>
        <CodeBlock
          label="Upgrade existing install"
          code={UPGRADE_COMMAND}
          copyAriaLabel="Copy upgrade command"
        />
      </Reveal>

      {/* Links & License */}
      <div className="install-footer-meta">
        <div className="install-meta-links">
          <a href={RUSTY_LINKS.repo} target="_blank" rel="noopener noreferrer">
            Repository
          </a>
          <span aria-hidden="true">·</span>
          <a href={RUSTY_LINKS.releases} target="_blank" rel="noopener noreferrer">
            Releases (future prebuilt binaries)
          </a>
          <span aria-hidden="true">·</span>
          <a href={RUSTY_LINKS.license} target="_blank" rel="noopener noreferrer">
            LICENSE
          </a>
        </div>
        <p className="install-license-note">
          Prior written permission is required to use or redistribute Rusty;{' '}
          <code>kg/</code> is licensed under MIT OR Apache-2.0.{' '}
          <a href={RUSTY_LINKS.license} target="_blank" rel="noopener noreferrer">
            View LICENSE
          </a>
          .
        </p>
      </div>
      </section>
    </>
  );
}

const STYLES = `
/* Download & Install Rusty section / page */
.platform-hero--compact {
  min-height: 52svh;
}

.install-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  position: relative;
  z-index: 2;
}

.install-section {
  background: var(--white);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card-lg);
  padding: 4.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

@media (min-width: 640px) {
  .install-section {
    padding: 5.5rem 2.25rem;
    gap: 2.75rem;
  }
}

.install-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem 2rem;
}

.install-quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.install-notice {
  background: var(--surface);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card);
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.install-notice-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-pill);
  background: var(--brand-deep);
  color: var(--white);
}

.install-notice-copy {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ink);
  max-width: 62ch;
}

.install-notice-copy code,
.install-upgrade-copy code,
.install-license-note code {
  font-size: 0.85em;
  background: var(--ghost);
  color: var(--ink);
  padding: 0.1rem 0.38rem;
  border-radius: 0.35rem;
}

.install-prereqs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 900px) {
  .install-prereqs {
    grid-template-columns: 1fr;
  }
}

.install-prereq-card {
  background: var(--surface);
  border-radius: var(--radius-card);
  padding: 1.35rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  border: 1px solid var(--hairline);
}

.install-prereq-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--brand-deep);
  letter-spacing: 0.1em;
}

.install-prereq-title {
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--ink);
  line-height: 1.2;
}

.install-prereq-desc {
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.install-tabs-shell {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.install-tablist {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.4rem;
  border-radius: var(--radius-card);
  background: var(--surface);
  border: 1px solid var(--hairline);
}

.install-tab {
  flex: 1 1 auto;
  padding: 0.8rem 1.15rem;
  border-radius: calc(var(--radius-card) - 0.35rem);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--ink);
  text-align: center;
  transition: background-color 200ms ease, color 200ms ease;
}

.install-tab--active {
  background: var(--ink);
  color: var(--white);
}

.install-tab--active:focus-visible {
  outline-color: var(--brand-deep);
}

@media (hover: hover) and (min-width: 769px) {
  .install-tab:not(.install-tab--active):hover {
    background: var(--ghost);
  }
}

.install-tab-label-short {
  display: none;
}

@media (max-width: 640px) {
  .install-tablist {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .install-tab {
    padding: 0.75rem 0.6rem;
    font-size: 0.8125rem;
  }

  .install-tab-label-full {
    display: none;
  }

  .install-tab-label-short {
    display: inline;
  }
}

.install-tabpanel {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.install-tab-note {
  background: var(--ghost);
  color: var(--ink);
  border-radius: 1rem;
  padding: 0.95rem 1.2rem;
  font-size: 0.9rem;
  line-height: 1.5;
  border-left: 3px solid var(--brand-deep);
}

.install-commands-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.install-command-item {
  min-width: 0;
}

.install-section .code-block-label {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0.01em;
  line-height: 1.35;
}

.install-upgrade {
  background: var(--surface);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (min-width: 640px) {
  .install-upgrade {
    padding: 1.75rem;
  }
}

.install-upgrade-head {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.install-upgrade-copy {
  font-size: 0.925rem;
  line-height: 1.5;
  color: var(--ink-soft);
}

.install-footer-meta {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--hairline);
}

.install-meta-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--brand-deep);
}

.install-meta-links a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.install-license-note {
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.install-license-note a {
  color: var(--brand-deep);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}
`;
