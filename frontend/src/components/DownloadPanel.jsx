import { useEffect, useRef, useState } from 'react';
import PillButton from './PillButton.jsx';
import { copyToClipboard } from './CodeBlock.jsx';

const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/main/LICENSE';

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
    (platform === 'windows' ? 'rusty.exe' : 'rusty-linux-x86_64.tar.gz');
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
          <span className="download-meta-value">0.1.0</span>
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
  );
}
