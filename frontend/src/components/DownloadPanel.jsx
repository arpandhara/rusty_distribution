import { useEffect, useRef, useState } from 'react';
import PillButton from './PillButton.jsx';
import { copyToClipboard } from './CodeBlock.jsx';

const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE';

function formatBytes(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) {
    return null;
  }
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(2)} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}

export default function DownloadPanel({ platform, info, loading, error }) {
  const [copiedSha, setCopiedSha] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const fileName =
    info?.fileName ||
    `${platform} installer`;
  const available = Boolean(info?.available && info?.url);
  const formattedSize = formatBytes(info?.sizeBytes);
  const sha256 = typeof info?.sha256 === 'string' && info.sha256 ? info.sha256 : null;

  const handleCopySha = async () => {
    if (!sha256) return;
    try {
      await copyToClipboard(sha256);
      setCopiedSha(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedSha(false), 1800);
    } catch {
      setCopiedSha(false);
    }
  };

  return (
    <>
      <style href="rusty-download-panel" precedence="default">{STYLES}</style>
      <div className="download-panel on-dark">
      <div className="download-panel-main">
        <div className="download-panel-heading">
          <span className="download-meta-label">Release package</span>
          <div className="download-panel-file">{fileName}</div>
          <p className="download-panel-sub">
            {loading
              ? 'Checking build availability...'
              : available
                ? 'Ready for download.'
                : error
                  ? 'Unable to check download status right now.'
                  : 'Binary is not published yet. Check back soon or build from source below.'}
          </p>
        </div>

        {loading ? (
          <PillButton variant="brand" disabled showArrow={false}>
            Checking...
          </PillButton>
        ) : available ? (
          <PillButton
            variant="brand"
            href={info.url}
            download={fileName}
            ariaLabel={`Download ${fileName}`}
          >
            Download
          </PillButton>
        ) : (
          <PillButton variant="brand" disabled showArrow={false}>
            Coming soon
          </PillButton>
        )}
      </div>

      <div className="download-meta-grid">
        <div className="download-meta-item">
          <span className="download-meta-label">Version</span>
          <span className="download-meta-value">{info?.version ?? '—'}</span>
        </div>
        <div className="download-meta-item">
          <span className="download-meta-label">File name</span>
          <span className="download-meta-value">{fileName}</span>
        </div>
        {formattedSize !== null && (
          <div className="download-meta-item">
            <span className="download-meta-label">Size</span>
            <span className="download-meta-value">{formattedSize}</span>
          </div>
        )}
      </div>

      {sha256 !== null && (
        <div className="download-sha-row">
          <div className="download-sha-info">
            <span className="download-meta-label">SHA-256</span>
            <code className="download-sha-value">{sha256}</code>
          </div>
          <button
            type="button"
            className={`code-block-copy ${copiedSha ? 'code-block-copy--copied' : ''}`.trim()}
            onClick={handleCopySha}
            aria-label={copiedSha ? 'SHA-256 copied' : 'Copy SHA-256 checksum'}
          >
            {copiedSha ? 'Copied' : 'Copy SHA-256'}
          </button>
        </div>
      )}

      <p className="download-license-note">
        Using or distributing Rusty requires written permission.{' '}
        <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
          See LICENSE
        </a>
        .
      </p>
      </div>
    </>
  );
}

const STYLES = `
/* DownloadPanel */
.download-panel {
  background: var(--ink);
  color: var(--white);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .download-panel {
    padding: 2rem;
  }
}

.download-panel-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.download-panel-heading {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.download-panel-file {
  font-family: var(--font-mono);
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--white);
  overflow-wrap: anywhere;
}

.download-panel-sub {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.78);
}

.download-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}

.download-meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.download-meta-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--brand-light);
}

.download-meta-value {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--white);
}

.download-sha-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  flex-wrap: wrap;
}

.download-sha-info {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
  flex: 1 1 14rem;
}

.download-sha-value {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.9);
  word-break: break-all;
}

.download-license-note {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.78);
}

.download-license-note a {
  color: var(--brand-light);
  text-decoration: underline;
  text-underline-offset: 3px;
}
`;
