import { useEffect } from 'react';
import Eyebrow from '../components/Eyebrow.jsx';
import PillButton from '../components/PillButton.jsx';
import InstallRusty from '../components/InstallRusty.jsx';
import { ClipReveal } from '../components/Reveal.jsx';
import { RUSTY_LINKS } from '../data/installMethods.js';

export default function Install() {
  useEffect(() => {
    document.title = 'Install Rusty — Cargo & Source Guide';
  }, []);

  return (
    <>
      <section className="platform-hero platform-hero--compact on-brand">
        <div className="platform-hero-top">
          <Eyebrow tone="ink">Download &amp; Install</Eyebrow>
          <h1 className="platform-hero-title">
            <ClipReveal
              lines={['Install', 'Rusty']}
              active
              delayStart={0.04}
              stagger={0.12}
              duration={1.0}
            />
          </h1>
          <p className="platform-hero-note">
            Install <code>rusty</code> and <code>rty</code> onto your PATH using
            Cargo — no broken scripts or missing releases.
          </p>
        </div>

        <div className="install-hero-actions">
          <PillButton href={RUSTY_LINKS.repo} external variant="white">
            GitHub Repository
          </PillButton>
          <PillButton href={RUSTY_LINKS.releases} external variant="ink">
            Releases
          </PillButton>
        </div>
      </section>

      <InstallRusty id="install-guide" showHeading={false} />
    </>
  );
}
