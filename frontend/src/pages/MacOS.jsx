import { useEffect } from 'react';
import Eyebrow from '../components/Eyebrow.jsx';
import DownloadPanel from '../components/DownloadPanel.jsx';
import { ClipReveal } from '../components/Reveal.jsx';

export default function MacOS({ downloads, loading, error }) {
  useEffect(() => {
    document.title = 'Rusty for macOS — Download';
  }, []);

  return (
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
        {['macos', 'macos-intel'].map(platform => (
          <div key={platform}>
            <h2 className="heading-md">{platform === 'macos' ? 'Apple Silicon' : 'Intel'}</h2>
            <DownloadPanel platform={platform} info={downloads[platform]} loading={loading} error={error} />
          </div>
        ))}
      </div>
    </section>
  );
}
