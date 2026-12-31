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
    pathname !== '/macos';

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
  );
}
