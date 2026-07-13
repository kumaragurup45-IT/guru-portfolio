import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LaserFlow = lazy(() => import('./LaserFlow'));

export const HomeStartupLaser = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsVisible(false), 5200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.88 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 z-[4] pointer-events-none"
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <LaserFlow
              color="#d8d8cc"
              horizontalBeamOffset={0}
              verticalBeamOffset={0.08}
              wispDensity={1.35}
              wispIntensity={6.4}
              fogIntensity={0.46}
              flowStrength={0.32}
              flowSpeed={0.38}
              mouseTiltStrength={0.018}
            />
          </Suspense>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_54%,rgba(36,38,36,0.22)_74%,rgba(0,0,0,0.44)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,0,0,0.1),rgba(218,218,204,0.16)_42%,rgba(0,0,0,0.14))]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
