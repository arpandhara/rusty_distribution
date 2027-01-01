import { useState, useRef, useEffect } from 'react';

export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export default function CodeBlock({
  code,
  label,
  prompt = '',
  compact = false,
  className = '',
  copyAriaLabel,
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyToClipboard(code);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const buttonLabel = copied
    ? 'Copied to clipboard'
    : copyAriaLabel || (label ? `Copy ${label} command` : 'Copy command');

  return (
    <>
      <style href="rusty-code-block" precedence="default">{STYLES}</style>
      <div
        className={`code-block ${compact ? 'code-block--compact' : ''} ${className}`.trim()}
      >
      {label !== undefined ? (
        <div className="code-block-header">
          <span className="code-block-label">{label}</span>
          <button
            type="button"
            className={`code-block-copy ${copied ? 'code-block-copy--copied' : ''}`.trim()}
            onClick={handleCopy}
            aria-label={buttonLabel}
            aria-live="polite"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      ) : null}
      <div className="code-block-body">
        <pre className="code-block-pre">
          <code>
            {prompt ? <span className="code-prompt">{prompt} </span> : null}
            {code}
          </code>
        </pre>
        {label === undefined ? (
          <button
            type="button"
            className={`code-block-copy ${copied ? 'code-block-copy--copied' : ''}`.trim()}
            onClick={handleCopy}
            aria-label={buttonLabel}
            aria-live="polite"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        ) : null}
      </div>
      </div>
    </>
  );
}

const STYLES = `
/* Code Block */
.code-block {
  background: var(--ink);
  color: var(--white);
  border-radius: var(--radius-card);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.code-block--compact {
  border-radius: 1rem;
}

.code-block-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.code-block-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--brand-light);
}

.code-block-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: var(--white);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  transition: border-color 180ms ease, color 180ms ease, background-color 180ms ease;
  flex-shrink: 0;
}

.code-block-copy--copied {
  border-color: var(--brand-light);
  color: var(--brand-light);
}

@media (hover: hover) and (min-width: 769px) {
  .code-block-copy:hover {
    border-color: var(--brand-light);
    color: var(--brand-light);
  }
}

.code-block-body {
  padding: 1rem 1.25rem;
  overflow-x: auto;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.code-block-pre {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--white);
  white-space: pre;
  tab-size: 2;
}

.code-prompt {
  color: var(--brand-light);
  user-select: none;
}
`;
