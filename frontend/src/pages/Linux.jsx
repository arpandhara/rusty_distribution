import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Eyebrow from '../components/Eyebrow.jsx';
import DownloadPanel from '../components/DownloadPanel.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import PillButton from '../components/PillButton.jsx';
import Reveal, { ClipReveal, EXPO_EASE } from '../components/Reveal.jsx';

const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE';

const BUILD_FROM_SOURCE = `git clone https://github.com/DeepArnav1102/rusty.git
cd rusty
cargo install --path . --locked`;

const FAQS = [
  {
    id: 'permission-denied',
    question: 'Permission denied when running rusty or rty',
    answer: (
      <>
        Make sure both binaries have execute permission. Run{' '}
        <code>chmod +x /usr/local/bin/rusty /usr/local/bin/rty</code> (with{' '}
        <code>sudo</code> if installed in <code>/usr/local/bin/</code>).
      </>
    ),
  },
  {
    id: 'glibc',
    question: 'GLIBC version not found',
    answer: (
      <>
        If your distribution ships an older glibc than the installer expects,
        compile Rusty locally using the <strong>Build from source</strong> commands
        above.
      </>
    ),
  },
];

export default function Linux({ downloads, loading, error }) {
  const [platform, setPlatform] = useState('linux');
  const selected = downloads[platform];
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = 'Rusty for Linux — Download';
  }, []);

  return (
    <>
      <section className="platform-hero on-brand">
        <div className="platform-hero-top">
          <Eyebrow tone="ink">Download</Eyebrow>
          <h1 className="platform-hero-title">
            <ClipReveal
              lines={['Rusty for', 'Linux']}
              active
              delayStart={0.04}
              stagger={0.12}
              duration={1.0}
            />
          </h1>
          <p className="platform-hero-note">For x86-64 systems with glibc 2.39 or newer.</p>
        </div>

        <div className="platform-hero-bottom">
          <div className="hero-actions" role="group" aria-label="Linux distribution">
            {[['linux', 'Ubuntu'], ['arch', 'Arch Linux'], ['fedora', 'Fedora']].map(([key, label]) => (
              <button key={key} type="button" aria-pressed={platform === key}
                className={`pill-btn pill-btn--${platform === key ? 'ink' : 'white'}`}
                onClick={() => setPlatform(key)}>{label}</button>
            ))}
          </div>
          <DownloadPanel
            key={platform}
            platform={platform}
            info={selected}
            loading={loading}
            error={error}
          />
        </div>
      </section>

      <section className="doc-section">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <Eyebrow tone="brand">Install</Eyebrow>
          <h2 className="heading-md">Install Rusty</h2>
        </div>

        <div className="steps-list">
          <Reveal delay={0.0} className="step-row">
            <span className="step-num">01</span>
            <div className="step-content">
              <h3 className="step-title">Open the package</h3>
              <p className="step-desc">
                Open {selected.fileName} in {platform === 'arch'
                  ? 'a graphical package manager that supports local Arch packages, such as Pamac'
                  : platform === 'fedora' ? 'GNOME Software on Fedora' : 'App Center on Ubuntu 24.04'} and click Install.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="step-row">
            <span className="step-num">02</span>
            <div className="step-content">
              <h3 className="step-title">Launch Rusty Setup</h3>
              <p className="step-desc">Open Rusty Setup from Applications. Review the license and accept it if you agree and have permission.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="step-row">
            <span className="step-num">03</span>
            <div className="step-content">
              <h3 className="step-title">Install Rusty</h3>
              <p className="step-desc">Click Install, then Finish. Sign out and back in to refresh your PATH.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="doc-two-col">
        <Reveal delay={0} className="doc-card">
          <Eyebrow tone="brand">Checksum</Eyebrow>
          <h2 className="heading-md">Verify your download</h2>
          <p className="doc-card-text">
            Compute the SHA-256 digest of <code>{selected.fileName}</code> and
            match it against the checksum in the download panel above.
          </p>
          <CodeBlock
            label="Shell"
            code={`sha256sum "${selected.fileName}"`}
          />
        </Reveal>

        <Reveal delay={0.11} className="doc-card">
          <Eyebrow tone="brand">From source</Eyebrow>
          <h2 className="heading-md">Build from source</h2>
          <p className="doc-card-text">
            Requires Rust 1.88+, Cargo and a C compiler.
          </p>
          <CodeBlock label="Shell" code={BUILD_FROM_SOURCE} />
        </Reveal>
      </div>

      <section className="doc-section">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <Eyebrow tone="brand">Troubleshooting</Eyebrow>
          <h2 className="heading-md">FAQ</h2>
        </div>

        <div className="faq-list">
          {FAQS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenFaq(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span
                    className={`faq-icon ${isOpen ? 'faq-icon--open' : ''}`.trim()}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 2v10M2 7h10"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.3, ease: EXPO_EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="faq-answer-inner">{item.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <div className="license-banner">
        <span>Using or distributing Rusty requires written permission.</span>
        <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
          See LICENSE
        </a>
      </div>

      <article className="other-platform-card other-platform-card--windows on-brand">
        <div className="other-platform-info">
          <Eyebrow tone="ink">Other platform</Eyebrow>
          <h2 className="other-platform-title">Rusty for Windows</h2>
          <p className="other-platform-sub">{downloads.windows.fileName} · x64</p>
        </div>
        <PillButton to="/windows" variant="white">
          Go to Windows
        </PillButton>
      </article>
    </>
  );
}
