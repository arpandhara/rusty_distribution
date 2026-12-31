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
  );
}
