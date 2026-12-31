import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MenuOverlay from './components/MenuOverlay.jsx';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';
import Install from './pages/Install.jsx';
import Windows from './pages/Windows.jsx';
import MacOS from './pages/MacOS.jsx';
import Linux from './pages/Linux.jsx';
import NotFound from './pages/NotFound.jsx';
import { useDownloads } from './hooks/useDownloads.js';
import { useLenis } from './hooks/useLenis.js';

const LOADER_SESSION_KEY = 'rusty_loader_seen';

function shouldShowLoaderInitially() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showLoader, setShowLoader] = useState(shouldShowLoaderInitially);
  const [heroReady, setHeroReady] = useState(() => !shouldShowLoaderInitially());
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef(null);

  const { data: downloads, loading, error } = useDownloads();

  // Lock Lenis while loader or menu is open
  useLenis(showLoader || menuOpen);

  useEffect(() => {
    if (!showLoader) {
      setHeroReady(true);
    }
  }, [showLoader]);

  const handleLoaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // ignore storage restrictions
    }
    setShowLoader(false);
    setHeroReady(true);
  }, []);

  const handleOpenMenu = useCallback(() => setMenuOpen(true), []);
  const handleCloseMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Loader visible={showLoader} onComplete={handleLoaderComplete} />

      <Header
        onOpenMenu={handleOpenMenu}
        burgerRef={burgerRef}
        isMenuOpen={menuOpen}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={handleCloseMenu}
        returnFocusRef={burgerRef}
      />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home downloads={downloads} heroReady={heroReady} />} />
          <Route path="/install" element={<Install />} />
          <Route
            path="/windows"
            element={
              <Windows downloads={downloads} loading={loading} error={error} />
            }
          />
          <Route
            path="/linux"
            element={
              <Linux downloads={downloads} loading={loading} error={error} />
            }
          />
          <Route path="/macos" element={<MacOS downloads={downloads} loading={loading} error={error} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </main>
    </MotionConfig>
  );
}
