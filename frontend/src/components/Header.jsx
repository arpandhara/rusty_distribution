import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const GITHUB_URL = 'https://github.com/DeepArnav1102/rusty';

function HeaderLogo({ tone }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [tone]);

  const src = tone === 'white' ? '/rusty-logo-white.png' : '/rusty-logo.png';
  const fallbackMod = tone === 'white' ? 'white' : 'brand';

  if (imgFailed) {
    return (
      <span className={`brand-logo-fallback brand-logo-fallback--${fallbackMod}`}>
        <span className="brand-logo-mark" aria-hidden="true">
          R
        </span>
        <span>Rusty</span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt="Rusty"
      className="brand-logo-img"
      onError={() => setImgFailed(true)}
    />
  );
}

export default function Header({ onOpenMenu, burgerRef, isMenuOpen }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isLightRoute =
    pathname !== '/' &&
    pathname !== '/install' &&
    pathname !== '/windows' &&
    pathname !== '/linux' &&
    pathname !== '/macos' &&
    !pathname.startsWith('/features/');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLightBar = scrolled || isLightRoute;
  const logoTone = useLightBar ? 'brand' : 'white';

  const headerClass = [
    'site-header',
    scrolled ? 'site-header--scrolled' : '',
    !scrolled && isLightRoute ? 'site-header--on-light' : '',
    !useLightBar ? 'on-brand' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <style href="rusty-header" precedence="default">{STYLES}</style>
      <header className={headerClass}>
      <div className="site-header-inner">
        <nav className="header-nav-left" aria-label="Primary">
          <Link to="/#features" className="header-link">
            Features
          </Link>
          <Link
            to="/install"
            className="header-link"
            aria-current={pathname === '/install' ? 'page' : undefined}
          >
            Install
          </Link>
          <Link
            to="/windows"
            className="header-link"
            aria-current={pathname === '/windows' ? 'page' : undefined}
          >
            Windows
          </Link>
          <Link
            to="/linux"
            className="header-link"
            aria-current={pathname === '/linux' ? 'page' : undefined}
          >
            Linux
          </Link>
          <Link to="/macos" className="header-link" aria-current={pathname === '/macos' ? 'page' : undefined}>
            macOS
          </Link>
        </nav>

        <Link
          to="/"
          className="header-logo-link brand-logo"
          aria-label="Rusty home"
        >
          <HeaderLogo tone={logoTone} />
        </Link>

        <div className="header-nav-right">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="header-link header-github-desktop"
          >
            GitHub
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="header-burger"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="site-menu-overlay"
          >
            <span className="header-burger-line" aria-hidden="true" />
            <span className="header-burger-line" aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>
    </>
  );
}

const STYLES = `
/* Header */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 90;
  padding: 1.125rem 1.5rem;
  pointer-events: none;
  transition: padding 260ms ease;
}

@media (min-width: 640px) {
  .site-header {
    padding: 1.5rem 2.25rem;
  }
}

.site-header-inner {
  pointer-events: auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  padding: 0.55rem 0.75rem;
  border-radius: var(--radius-pill);
  transition: background-color 280ms ease, box-shadow 280ms ease, border-color 280ms ease, padding 280ms ease;
  border: 1px solid transparent;
}

.site-header--scrolled .site-header-inner {
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-color: var(--hairline);
  box-shadow: 0 10px 30px -20px rgba(26, 14, 6, 0.25);
  padding: 0.55rem 1rem;
}

.site-header--on-light .site-header-inner {
  background: rgba(255, 255, 255, 0.92);
  border-color: var(--hairline);
}

.header-nav-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  justify-self: start;
}

.header-nav-right {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  justify-self: end;
}

.header-logo-link {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-pill);
}

.header-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  position: relative;
  padding: 0.25rem 0;
  white-space: nowrap;
}

.header-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 240ms cubic-bezier(0.16, 1, 0.3, 1);
}

@media (hover: hover) and (min-width: 769px) {
  .header-link:hover::after,
  .header-link[aria-current='page']::after {
    transform: scaleX(1);
  }
}

.header-link[aria-current='page']::after {
  transform: scaleX(1);
}

.header-burger {
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background: var(--ink);
  color: var(--white);
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.32rem;
  flex-shrink: 0;
  transition: transform 240ms ease, background-color 220ms ease;
}

.header-burger-line {
  display: block;
  width: 1.1rem;
  height: 1.5px;
  background: var(--white);
  border-radius: 2px;
}

@media (hover: hover) and (min-width: 769px) {
  .header-burger:hover {
    transform: scale(1.06);
  }
}

@media (max-width: 960px) {
  .site-header-inner {
    grid-template-columns: 1fr auto;
    padding: 0.4rem 0.5rem 0.4rem 0.9rem;
  }

  .header-nav-left,
  .header-github-desktop {
    display: none;
  }

  .header-logo-link {
    justify-self: start;
    padding-left: 0;
  }

  .brand-logo-img {
    height: 1.7rem;
  }
}
`;
