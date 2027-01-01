import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Eyebrow from '../components/Eyebrow.jsx';
import PillButton from '../components/PillButton.jsx';
import CodeBlock from '../components/CodeBlock.jsx';
import Reveal, { ClipReveal } from '../components/Reveal.jsx';
import { FEATURE_PAGES } from '../data/features.js';

export default function FeaturePage({ feature }) {
  const idx = FEATURE_PAGES.findIndex((item) => item.slug === feature.slug);
  const prev = idx > 0 ? FEATURE_PAGES[idx - 1] : null;
  const next = idx < FEATURE_PAGES.length - 1 ? FEATURE_PAGES[idx + 1] : null;

  useEffect(() => {
    document.title = feature.pageTitle;
  }, [feature.pageTitle]);

  return (
    <>
      <style href="rusty-feature-page" precedence="default">{STYLES}</style>

      {/* Hero matching /windows, /linux, /install */}
      <section className="platform-hero platform-hero--compact on-brand">
        <div className="platform-hero-top">
          <Eyebrow tone="ink">Feature {feature.num}</Eyebrow>
          <h1 className="platform-hero-title">
            <ClipReveal
              lines={feature.heroLines}
              active
              delayStart={0.04}
              stagger={0.12}
              duration={1.0}
            />
          </h1>
          <p className="platform-hero-note feature-hero-summary">{feature.summary}</p>
        </div>

        <div className="feature-hero-actions">
          <PillButton to="/install" variant="white">
            Install Rusty
          </PillButton>
          <PillButton href={feature.sourceUrl} external variant="ink">
            View source
          </PillButton>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="numbers-section on-dark" aria-label={`${feature.title} highlights`}>
        <div className="numbers-grid">
          {feature.highlights.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08} className="number-stat">
              <span className="number-value feature-highlight-val">{item.value}</span>
              <span className="number-label">{item.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Command reference groups */}
      {feature.commandGroups.map((group) => (
        <section key={group.heading} className="doc-section">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow tone="brand">Commands</Eyebrow>
            <h2 className="heading-md">{group.heading}</h2>
            <p className="feature-group-desc">{group.desc}</p>
          </div>

          <div className="steps-list">
            {group.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="step-row">
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="step-content">
                  <h3 className="step-title">{item.title}</h3>
                  {item.note && <p className="step-desc">{item.note}</p>}
                  <CodeBlock label={item.title} code={item.cmd} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      {/* Structured tables (REST endpoints / MCP tools) */}
      {feature.tables?.map((table) => (
        <section key={table.title} className="doc-section doc-section--surface">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow tone="brand">{table.eyebrow}</Eyebrow>
            <h2 className="heading-md">{table.title}</h2>
            <p className="feature-group-desc">{table.desc}</p>
          </div>

          <div className="feature-table-wrap">
            <table className="feature-table">
              <thead>
                <tr>
                  {table.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row[0] + row[1]}>
                    {row.map((cell, ci) => (
                      <td key={ci}>
                        {ci < 2 ? <code>{cell}</code> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {/* Code callouts (.rusty/ tree, CAS payload, MCP config, kg config) */}
      {feature.codeCallouts?.length > 0 && (
        <div className={feature.codeCallouts.length > 1 ? 'doc-two-col' : undefined}>
          {feature.codeCallouts.map((callout, i) => (
            <Reveal key={callout.title} delay={i * 0.08} className="doc-card">
              <Eyebrow tone="brand">{callout.eyebrow}</Eyebrow>
              <h2 className="heading-md">{callout.title}</h2>
              <p className="doc-card-text">{callout.desc}</p>
              <CodeBlock label={callout.label} code={callout.code} />
            </Reveal>
          ))}
        </div>
      )}

      {/* Runnable walkthrough */}
      {feature.workflow && (
        <section className="doc-section">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow tone="brand">{feature.workflow.eyebrow}</Eyebrow>
            <h2 className="heading-md">{feature.workflow.title}</h2>
          </div>

          <div className="steps-list">
            {feature.workflow.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08} className="step-row">
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.desc}</p>
                  <CodeBlock label={`Step ${i + 1}`} code={step.code} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Source module map */}
      <section className="doc-section doc-section--surface">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <Eyebrow tone="brand">Source map</Eyebrow>
          <h2 className="heading-md">Where it lives in Rusty</h2>
        </div>

        <div className="feature-modules-grid">
          {feature.modules.map((mod) => (
            <a
              key={mod.name}
              href={mod.url}
              target="_blank"
              rel="noopener noreferrer"
              className="feature-module-card"
            >
              <code className="feature-module-name">{mod.name}</code>
              <span className="feature-module-desc">{mod.desc}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Prev / Next feature navigation */}
      <div className="feature-pager">
        {prev ? (
          <Link to={prev.path} className="feature-pager-card feature-pager-card--light">
            <span className="feature-pager-label">Previous · {prev.num}</span>
            <span className="feature-pager-title">{prev.title}</span>
          </Link>
        ) : (
          <Link to="/#features" className="feature-pager-card feature-pager-card--light">
            <span className="feature-pager-label">Overview</span>
            <span className="feature-pager-title">All features</span>
          </Link>
        )}

        {next ? (
          <Link to={next.path} className="feature-pager-card feature-pager-card--dark on-dark">
            <span className="feature-pager-label">Next · {next.num}</span>
            <span className="feature-pager-title">{next.title}</span>
          </Link>
        ) : (
          <Link to="/install" className="feature-pager-card feature-pager-card--brand on-brand">
            <span className="feature-pager-label">Get started</span>
            <span className="feature-pager-title">Install Rusty</span>
          </Link>
        )}
      </div>
    </>
  );
}

const STYLES = `
.platform-hero--compact {
  min-height: 52svh;
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  margin-bottom: 3rem;
}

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

.doc-section .code-block-label,
.doc-card .code-block-label {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0.01em;
  line-height: 1.35;
}

.feature-hero-summary {
  max-width: 52rem;
}

.feature-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  position: relative;
  z-index: 2;
}

.feature-highlight-val {
  font-size: clamp(2rem, 4vw, 3.25rem);
}

.feature-group-desc {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--ink-soft);
  max-width: 48rem;
}

.feature-table-wrap {
  overflow-x: auto;
  border-radius: var(--radius-card);
  border: 1px solid var(--hairline);
  background: var(--white);
}

.feature-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.9rem;
}

.feature-table th,
.feature-table td {
  padding: 0.95rem 1.15rem;
  border-bottom: 1px solid var(--hairline);
  vertical-align: top;
  line-height: 1.45;
}

.feature-table tr:last-child td {
  border-bottom: none;
}

.feature-table th {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--brand-deep);
  background: var(--surface);
  white-space: nowrap;
}

.feature-table td {
  color: var(--ink-soft);
}

.feature-table td code {
  font-size: 0.82rem;
  color: var(--ink);
  background: var(--ghost);
  padding: 0.12rem 0.4rem;
  border-radius: 0.35rem;
  white-space: nowrap;
}

.feature-modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  gap: 0.75rem;
}

.feature-module-card {
  background: var(--white);
  border: 1px solid var(--hairline);
  border-radius: var(--radius-card);
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease;
}

@media (hover: hover) and (min-width: 769px) {
  .feature-module-card:hover {
    transform: translateY(-4px);
    border-color: var(--brand-deep);
  }
}

.feature-module-name {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--brand-deep);
  word-break: break-word;
}

.feature-module-desc {
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--ink-soft);
}

.feature-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 640px) {
  .feature-pager {
    grid-template-columns: 1fr;
  }
}

.feature-pager-card {
  border-radius: var(--radius-card-lg);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 640px) {
  .feature-pager-card {
    padding: 2.5rem;
  }
}

@media (hover: hover) and (min-width: 769px) {
  .feature-pager-card:hover {
    transform: translateY(-6px);
  }
}

.feature-pager-card--light {
  background: var(--surface);
  color: var(--ink);
  border: 1px solid var(--hairline);
}

.feature-pager-card--dark {
  background: var(--ink);
  color: var(--white);
}

.feature-pager-card--brand {
  background: var(--brand);
  color: var(--ink);
}

.feature-pager-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  opacity: 0.8;
}

.feature-pager-title {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.02em;
}
`;
