import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { CustomCursor } from './components/CustomCursor';
import { HeroScene } from './components/HeroScene';

const About = lazy(() => import('./sections/About').then((module) => ({ default: module.About })));
const Skills = lazy(() => import('./sections/Skills').then((module) => ({ default: module.Skills })));
const Journey = lazy(() => import('./sections/Journey').then((module) => ({ default: module.Journey })));
const Projects = lazy(() => import('./sections/Projects').then((module) => ({ default: module.Projects })));
const Contact = lazy(() => import('./sections/Contact').then((module) => ({ default: module.Contact })));
const Footer = lazy(() => import('./components/Footer').then((module) => ({ default: module.Footer })));
const AiChatBot = lazy(() => import('./components/AiChatBot').then((module) => ({ default: module.AiChatBot })));

const LoadingScreen = () => (
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.8, ease: 'easeInOut' }}
    className="fixed inset-0 z-[200] bg-bg-dark flex flex-col items-center justify-center"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold font-display">
        <span className="text-primary">K</span>
        <span className="text-white">P</span>
      </div>
    </motion.div>
    <motion.p
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-6 text-white/40 text-sm font-medium tracking-widest uppercase"
    >
      Initializing Futuristic Experience...
    </motion.p>
  </motion.div>
);

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-[100] origin-left"
      style={{ scaleX }}
    />
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const hideLoader = () => {
      window.setTimeout(() => setIsLoading(false), 320);
    };

    if (document.readyState === 'complete') {
      hideLoader();
      return;
    }

    window.addEventListener('load', hideLoader, { once: true, passive: true });
    return () => window.removeEventListener('load', hideLoader);
  }, []);

  useEffect(() => {
    const scrollToHash = (hash: string) => {
      if (!hash.startsWith('#')) return;
      const target = document.querySelector(hash);
      if (!(target instanceof HTMLElement)) return;

      const navbarOffset = 96;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarOffset;

      window.history.replaceState(null, '', hash);
      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: 'smooth',
      });
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      event.preventDefault();
      scrollToHash(hash);
    };

    document.addEventListener('click', handleAnchorClick);

    if (window.location.hash) {
      window.setTimeout(() => scrollToHash(window.location.hash), 0);
    }

    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="relative bg-bg-dark text-white min-h-screen selection:bg-primary/30 selection:text-primary">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <HeroScene />
          <div className="relative z-10">
            <CustomCursor />
            <ScrollProgress />
            <Navbar />

            <main>
              <Hero />
              <Suspense fallback={null}>
                <About />
                <Skills />
                <Journey />
                <Projects />
                <Contact />
              </Suspense>
            </main>

            <Suspense fallback={null}>
              <Footer />
              <AiChatBot />
            </Suspense>
          </div>
        </motion.div>
      )}
    </div>
  );
}
