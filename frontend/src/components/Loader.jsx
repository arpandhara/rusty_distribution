import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CURTAIN_EASE, EXPO_EASE } from './Reveal.jsx';

function LoaderLogo() {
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

export default function Loader({ visible, onComplete }) {
  const prefersReduced = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;

    if (prefersReduced) {
      onComplete();
      return undefined;
    }

    // Progress fills over 1.3s, then curtain slides up for 0.85s (total 2.15s < 2.6s)
    const startLeaveTimer = setTimeout(() => {
      setLeaving(true);
    }, 1350);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 2200);

    return () => {
      clearTimeout(startLeaveTimer);
      clearTimeout(finishTimer);
    };
  }, [visible, prefersReduced, onComplete]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-curtain"
          role="status"
          aria-label="Loading Rusty"
          initial={{ y: '0%' }}
          animate={{ y: leaving ? '-105%' : '0%' }}
          exit={{ y: '-105%' }}
          transition={{ duration: 0.85, ease: CURTAIN_EASE }}
        >
          <div className="loader-logo-wrap">
            <motion.div
              initial={{ y: '115%', opacity: 0.8 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.7, ease: EXPO_EASE }}
            >
              <LoaderLogo />
            </motion.div>
          </div>
          <div className="loader-track" aria-hidden="true">
            <motion.div
              className="loader-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
