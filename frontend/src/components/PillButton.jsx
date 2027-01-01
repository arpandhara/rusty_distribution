import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { SPRING_ARROW } from './Reveal.jsx';

function useCanHover() {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (min-width: 769px)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return canHover;
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PillButton({
  children,
  variant = 'white',
  to,
  href,
  download,
  external = false,
  onClick,
  disabled = false,
  showArrow = true,
  className = '',
  type = 'button',
  ariaLabel,
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const canHover = useCanHover();

  const shouldNudge = showArrow && hovered && canHover && !prefersReduced && !disabled;
  const classes = `pill-btn pill-btn--${variant} ${disabled ? 'pill-btn--disabled' : ''} ${className}`.trim();

  const styleTag = <style href="rusty-pill-btn" precedence="default">{STYLES}</style>;

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <motion.span
          className="pill-btn-arrow"
          animate={{ x: shouldNudge ? 5 : 0 }}
          transition={SPRING_ARROW}
        >
          <ArrowIcon />
        </motion.span>
      )}
    </>
  );

  const hoverProps = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
  };

  if (disabled) {
    return (
      <>{styleTag}<button
        type="button"
        className={classes}
        disabled
        aria-disabled="true"
        aria-label={ariaLabel}
      >
        {inner}
      </button></>
    );
  }

  if (to) {
    return (
      <>{styleTag}<Link to={to} className={classes} aria-label={ariaLabel} {...hoverProps}>
        {inner}
      </Link></>
    );
  }

  if (href) {
    return (
      <>{styleTag}<a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        aria-label={ariaLabel}
        {...hoverProps}
      >
        {inner}
      </a></>
    );
  }

  return (
    <>{styleTag}<button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      {...hoverProps}
    >
      {inner}
    </button></>
  );
}

const STYLES = `
/* Pill Button */
.pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius-pill);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
  transition: background-color 220ms ease, color 220ms ease, border-color 220ms ease, opacity 220ms ease;
}

.pill-btn--white {
  background: var(--white);
  color: var(--ink);
}

.pill-btn--ink {
  background: var(--ink);
  color: var(--white);
}

.pill-btn--brand {
  background: var(--brand);
  color: var(--ink);
}

.pill-btn--deep {
  background: var(--brand-deep);
  color: var(--white);
}

.pill-btn--outline {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--ink);
}

.pill-btn--outline-white {
  background: transparent;
  color: var(--white);
  border: 1px solid rgba(255, 255, 255, 0.55);
}

.pill-btn--disabled,
.pill-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.pill-btn-arrow {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

@media (hover: hover) and (min-width: 769px) {
  .pill-btn--white:not(:disabled):not(.pill-btn--disabled):hover {
    background: var(--surface);
  }

  .pill-btn--ink:not(:disabled):not(.pill-btn--disabled):hover {
    background: #2f1b0d;
  }

  .pill-btn--brand:not(:disabled):not(.pill-btn--disabled):hover {
    background: var(--brand-light);
  }

  .pill-btn--deep:not(:disabled):not(.pill-btn--disabled):hover {
    background: #983d00;
  }

  .pill-btn--outline:not(:disabled):not(.pill-btn--disabled):hover {
    background: var(--ink);
    color: var(--white);
  }
}
`;
