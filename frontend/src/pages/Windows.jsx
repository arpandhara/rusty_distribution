import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Eyebrow from '../components/Eyebrow.jsx';
import DownloadPanel from '../components/DownloadPanel.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import PillButton from '../components/PillButton.jsx';
import Reveal, { ClipReveal, EXPO_EASE } from '../components/Reveal.jsx';

const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/main/LICENSE';

const BUILD_FROM_SOURCE = `git clone https://github.com/DeepArnav1102/rusty.git
cd rusty
cargo install --path . --locked`;

const FAQS = [
  {
    id: 'not-recognized',
    question: '"rusty" is not recognized as an internal or external command',
    answer: (
      <>
        Confirm that <code>C:\Tools\rusty</code> (the folder containing{' '}
        <code>rusty.exe</code>) is listed in your user or system <strong>Path</strong>{' '}
        under Environment Variables. Close your terminal window and open a new one so it
        reads the updated Path.
      </>
    ),
  },
  {
    id: 'smartscreen',
    question: 'Windows SmartScreen shows a warning when running the installer',
    answer: (
      <>
        Unsigned builds may trigger Windows SmartScreen. Before running the binary,
        verify the SHA-256 hash using{' '}
        the PowerShell command in the checksum section and compare it against
        the checksum shown in the download panel above.
      </>
    ),
  },
];

export default function Windows({ downloads, loading, error }) {
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = 'Rusty for Windows — Download';
  }, []);

  return (
    <>
      <section className="platform-hero on-brand">
        <div className="platform-hero-top">
          <Eyebrow tone="ink">Download</Eyebrow>
          <h1 className="platform-hero-title">
            <ClipReveal
              lines={['Rusty for', 'Windows']}
              active
              delayStart={0.04}
              stagger={0.12}
              duration={1.0}
            />
          </h1>
          <p className="platform-hero-note">
            Setup wizard for Windows x64.
          </p>
        </div>

        <div className="platform-hero-bottom">
          <DownloadPanel
            platform="windows"
            info={downloads.windows}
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
              <h3 className="step-title">Open Rusty Setup</h3>
              <p className="step-desc">Double-click {downloads.windows.fileName} in your Downloads folder.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="step-row">
            <span className="step-num">02</span>
            <div className="step-content">
              <h3 className="step-title">Review the license</h3>
              <p className="step-desc">Accept the terms if you agree and have permission to use Rusty. Click Next.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="step-row">
            <span className="step-num">03</span>
            <div className="step-content">
              <h3 className="step-title">Install Rusty</h3>
              <p className="step-desc">Keep Add Rusty to my PATH selected, click Install, then Finish. Reopen your terminal to use Rusty.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="doc-two-col">
        <Reveal delay={0} className="doc-card">
          <Eyebrow tone="brand">Checksum</Eyebrow>
          <h2 className="heading-md">Verify your download</h2>
          <p className="doc-card-text">
            Run PowerShell in the folder containing <code>{downloads.windows.fileName}</code> and compare
            the output with the SHA-256 checksum listed above.
          </p>
          <CodeBlock
            label="PowerShell"
            code={`Get-FileHash ".\\${downloads.windows.fileName}" -Algorithm SHA256`}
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

      <article className="other-platform-card other-platform-card--linux on-dark">
        <div className="other-platform-info">
          <Eyebrow tone="light">Other platform</Eyebrow>
          <h2 className="other-platform-title">Rusty for Linux</h2>
          <p className="other-platform-sub">Ubuntu, Arch Linux and Fedora · x86-64</p>
        </div>
        <PillButton to="/linux" variant="brand">
          Go to Linux
        </PillButton>
      </article>
    </>
  );
}
