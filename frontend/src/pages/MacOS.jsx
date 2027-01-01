import { useEffect } from 'react';
import Eyebrow from '../components/Eyebrow.jsx';
import DownloadPanel from '../components/DownloadPanel.jsx';
import PillButton from '../components/PillButton.jsx';
import { ClipReveal } from '../components/Reveal.jsx';

const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE';

export default function MacOS({ downloads, loading, error }) {
  useEffect(() => {
    document.title = 'Rusty for macOS — Download';
  }, []);

  return (
    <>
      <section className="platform-hero on-brand">
        <div className="platform-hero-top">
          <Eyebrow tone="ink">Download</Eyebrow>
          <h1 className="platform-hero-title">
            <ClipReveal lines={['Rusty for', 'macOS']} active delayStart={0.04} stagger={0.12} duration={1} />
          </h1>
          <p className="platform-hero-note">
            Open the Apple menu → About This Mac. Choose Apple Silicon for an Apple M-series
            chip or Intel for an Intel processor. Open the downloaded .pkg to start setup.
          </p>
        </div>
        <div className="platform-hero-bottom">
          {['macos', 'macos-intel'].map((platform) => (
            <div key={platform} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h2 className="heading-md">{platform === 'macos' ? 'Apple Silicon' : 'Intel'}</h2>
              <DownloadPanel
                platform={platform}
                info={downloads[platform]}
                loading={loading}
                error={error}
              />
            </div>
          ))}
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
