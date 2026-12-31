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
      <button
        type="button"
        className={classes}
        disabled
        aria-disabled="true"
        aria-label={ariaLabel}
      >
        {inner}
      </button>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} {...hoverProps}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        aria-label={ariaLabel}
        {...hoverProps}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      {...hoverProps}
    >
      {inner}
    </button>
  );
}
