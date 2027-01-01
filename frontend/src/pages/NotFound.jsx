import { useEffect } from 'react';
import Eyebrow from '../components/Eyebrow.jsx';
import PillButton from '../components/PillButton.jsx';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Rusty';
  }, []);

  return (
    <>
      <style href="rusty-not-found" precedence="default">{STYLES}</style>
      <section className="notfound-section">
      <Eyebrow tone="brand">Error 404</Eyebrow>
      <h1 className="notfound-code">404</h1>
      <p className="notfound-lead">
        This path is not in the tree. Head back to the home page or jump straight to a
        platform download.
      </p>
      <div className="notfound-actions">
        <PillButton to="/" variant="ink">
          Back home
        </PillButton>
        <PillButton to="/windows" variant="brand">
          Windows
        </PillButton>
        <PillButton to="/linux" variant="outline">
          Linux
        </PillButton>
      </div>
      </section>
    </>
  );
}

const STYLES = `
/* Not Found Page */
.notfound-section {
  background: var(--surface);
  border-radius: var(--radius-card-lg);
  min-height: calc(78svh - 1.5rem);
  padding: 7rem 1.25rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .notfound-section {
    padding: 8rem 2.25rem 4rem;
  }
}

.notfound-code {
  font-size: clamp(5rem, 18vw, 13rem);
  font-weight: 500;
  line-height: 0.85;
  letter-spacing: -0.04em;
  color: var(--brand-deep);
}

.notfound-lead {
  font-size: 1.125rem;
  line-height: 1.5;
  color: var(--ink-soft);
  max-width: 30rem;
}

.notfound-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding-top: 0.5rem;
}
`;
