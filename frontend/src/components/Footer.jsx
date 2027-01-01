import { Link } from 'react-router-dom';
import PillButton from './PillButton.jsx';

const GITHUB_URL = 'https://github.com/DeepArnav1102/rusty';
const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE';

export default function Footer() {
  return (
    <>
      <style href="rusty-footer" precedence="default">{STYLES}</style>
      <footer className="site-footer on-dark">
      <div className="footer-top">
        <h2 className="footer-headline">Ready to commit?</h2>
        <PillButton to="/#platforms" variant="white">
          Download
        </PillButton>
      </div>

      <div className="footer-columns">
        <div className="footer-col">
          <span className="footer-col-title">Download</span>
          <div className="footer-links">
            <Link to="/install" className="footer-link">
              Install via Cargo
            </Link>
            <Link to="/windows" className="footer-link">
              Windows (.exe)
            </Link>
            <Link to="/linux" className="footer-link">
              Linux x86-64
            </Link>
            <Link to="/macos" className="footer-link">
              macOS (.pkg)
            </Link>
          </div>
        </div>

        <div className="footer-col">
          <span className="footer-col-title">Project</span>
          <div className="footer-links">
            <Link to="/features/version-control" className="footer-link">
              Version control
            </Link>
            <Link to="/features/branch-and-merge" className="footer-link">
              Branch and merge
            </Link>
            <Link to="/features/sync" className="footer-link">
              Sync
            </Link>
            <Link to="/features/code-knowledge-graph" className="footer-link">
              Code knowledge graph
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="footer-col">
          <span className="footer-col-title">License</span>
          <p className="footer-license-copy">
            Using or distributing Rusty requires written permission.{' '}
            <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
              See LICENSE
            </a>
            .
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Arnav and contributors</span>
        <span>Rusty v0.1.0</span>
      </div>
      </footer>
    </>
  );
}

const STYLES = `
/* Footer */
.site-footer {
  background: var(--brand-deep);
  color: var(--white);
  border-radius: var(--radius-card-lg);
  padding: 3.5rem 1.25rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

@media (min-width: 640px) {
  .site-footer {
    padding: 4.5rem 2.25rem 2.25rem;
    gap: 4.5rem;
  }
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
}

.footer-headline {
  font-size: clamp(2.5rem, 6.5vw, 5.5rem);
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.025em;
  color: var(--white);
  max-width: 12ch;
}

.footer-columns {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.25);
}

@media (max-width: 640px) {
  .footer-columns {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.footer-col-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: rgba(255, 255, 255, 0.78);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-link {
  font-size: 0.95rem;
  color: var(--white);
  width: fit-content;
  text-underline-offset: 3px;
}

@media (hover: hover) and (min-width: 769px) {
  .footer-link:hover {
    text-decoration: underline;
  }
}

.footer-license-copy {
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.9);
  max-width: 24rem;
}

.footer-license-copy a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.9);
}
`;
