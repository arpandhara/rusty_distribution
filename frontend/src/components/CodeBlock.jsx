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
  );
}
