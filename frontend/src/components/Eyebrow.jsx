export default function Eyebrow({ children, tone = 'brand', className = '' }) {
  return (
    <span className={`eyebrow eyebrow--${tone} ${className}`.trim()}>
      <span className="eyebrow-dot" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
