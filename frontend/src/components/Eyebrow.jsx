export default function Eyebrow({ children, tone = 'brand', className = '' }) {
  return (
    <>
      <style href="rusty-eyebrow" precedence="default">{STYLES}</style>
      <span className={`eyebrow eyebrow--${tone} ${className}`.trim()}>
      <span className="eyebrow-dot" aria-hidden="true" />
      <span>{children}</span>
      </span>
    </>
  );
}

const STYLES = `
/* Eyebrow */
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.22em;
}

.eyebrow-dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

.eyebrow--brand {
  color: var(--brand-deep);
}

.eyebrow--ink {
  color: var(--ink);
}

.eyebrow--white {
  color: var(--white);
}

.eyebrow--light {
  color: var(--brand-light);
}
`;
