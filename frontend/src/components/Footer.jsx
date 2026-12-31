import { Link } from 'react-router-dom';
import PillButton from './PillButton.jsx';

const GITHUB_URL = 'https://github.com/DeepArnav1102/rusty';
const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/main/LICENSE';

export default function Footer() {
  return (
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
              Linux x86-64 (.deb)
            </Link>
            <Link to="/macos" className="footer-link">
              macOS (.pkg)
            </Link>
          </div>
        </div>

        <div className="footer-col">
          <span className="footer-col-title">Project</span>
          <div className="footer-links">
            <Link to="/#features" className="footer-link">
              Features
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
  );
}
