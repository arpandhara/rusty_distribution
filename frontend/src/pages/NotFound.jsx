import { useEffect } from 'react';
import Eyebrow from '../components/Eyebrow.jsx';
import PillButton from '../components/PillButton.jsx';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Rusty';
  }, []);

  return (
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
  );
}
