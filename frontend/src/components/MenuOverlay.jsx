import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CURTAIN_EASE, EXPO_EASE } from './Reveal.jsx';

const GITHUB_URL = 'https://github.com/DeepArnav1102/rusty';
const LICENSE_URL = 'https://github.com/DeepArnav1102/rusty/blob/master/LICENSE';

const MENU_ITEMS = [
  { label: 'Home', to: '/', num: '01' },
  { label: 'Install', to: '/install', num: '02' },
  { label: 'Windows', to: '/windows', num: '03' },
  { label: 'Linux', to: '/linux', num: '04' },
  { label: 'macOS', to: '/macos', num: '05' },
  { label: 'GitHub', href: GITHUB_URL, num: '06', external: true },
];

function MenuLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="brand-logo-fallback brand-logo-fallback--white">
        <span className="brand-logo-mark" aria-hidden="true">
          R
        </span>
        <span>Rusty</span>
      </span>
    );
  }

  return (
    <img
      src="/rusty-logo-white.png"
      alt="Rusty"
      className="brand-logo-img"
      onError={() => setImgFailed(true)}
    />
  );
}

export default function MenuOverlay({ open, onClose, returnFocusRef }) {
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;

    const prevFocused = returnFocusRef?.current || document.activeElement;
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <>
      <style href="rusty-menu-overlay" precedence="default">{STYLES}</style>
      <AnimatePresence>
      {open && (
        <motion.div
          ref={overlayRef}
          id="site-menu-overlay"
          className="menu-overlay on-brand"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={prefersReduced ? { opacity: 0 } : { y: '-100%' }}
          animate={prefersReduced ? { opacity: 1 } : { y: '0%' }}
          exit={prefersReduced ? { opacity: 0 } : { y: '-100%' }}
          transition={
            prefersReduced
              ? { duration: 0.01 }
              : { duration: 0.65, ease: CURTAIN_EASE }
          }
        >
          <div className="menu-overlay-top">
            <Link to="/" className="brand-logo" onClick={onClose} aria-label="Rusty home">
              <MenuLogo />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="menu-close-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M4 4l10 10M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Overlay menu" className="menu-links">
            {MENU_ITEMS.map((item, idx) => (
              <div key={item.label} className="menu-link-item">
                <motion.div
                  initial={prefersReduced ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : {
                          duration: 0.85,
                          ease: EXPO_EASE,
                          delay: 0.14 + idx * 0.09,
                        }
                  }
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="menu-link"
                      onClick={onClose}
                    >
                      <span className="menu-link-num">{item.num}</span>
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link to={item.to} className="menu-link" onClick={onClose}>
                      <span className="menu-link-num">{item.num}</span>
                      <span>{item.label}</span>
                    </Link>
                  )}
                </motion.div>
              </div>
            ))}
          </nav>

          <div className="menu-overlay-bottom">
            <p>
              Using or distributing Rusty requires written permission.{' '}
              <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer">
                See LICENSE.
              </a>
            </p>
            <span>© 2026 Arnav and contributors</span>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}

const STYLES = `
/* Menu Overlay */
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: var(--brand);
  color: var(--ink);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  overflow-y: auto;
}

@media (min-width: 640px) {
  .menu-overlay {
    padding: 2rem 2.5rem;
  }
}

.menu-overlay-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.menu-close-btn {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--ink);
  color: var(--white);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (min-width: 769px) {
  .menu-close-btn:hover {
    transform: rotate(90deg);
  }
}

.menu-links {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin: auto 0;
  padding: 2rem 0;
}

.menu-link-item {
  overflow: hidden;
}

.menu-link {
  display: inline-flex;
  align-items: baseline;
  gap: 1rem;
  font-size: clamp(2.75rem, 11vw, 7.5rem);
  font-weight: 500;
  line-height: 0.94;
  letter-spacing: -0.03em;
  color: var(--ink);
  text-transform: uppercase;
  transition: transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease;
}

.menu-link-num {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  letter-spacing: 0.08em;
  color: var(--ink);
  opacity: 0.7;
}

@media (hover: hover) and (min-width: 769px) {
  .menu-link:hover {
    transform: translateX(0.75rem);
  }
}

.menu-overlay-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  border-top: 1px solid rgba(26, 14, 6, 0.22);
  padding-top: 1.25rem;
  font-size: 0.875rem;
  color: var(--ink);
}

.menu-overlay-bottom a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
`;
