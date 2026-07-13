import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import HomeSplashCursor from '../components/HomeSplashCursor';
import resumePdf from '../photos/Resume/Resume.pdf';

const heroName = 'Kumaraguru P - IT';
export const Hero = () => {
  const [activeLetter, setActiveLetter] = useState<number | null>(null);
  const { scrollY } = useScroll();

  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <HomeSplashCursor
        DYE_RESOLUTION={900}
        DENSITY_DISSIPATION={2.4}
        VELOCITY_DISSIPATION={1.5}
        CURL={8}
        SPLAT_RADIUS={0.24}
        SPLAT_FORCE={7200}
        COLOR_UPDATE_SPEED={10}
        COLOR_INTENSITY={0.28}
        RAINBOW_MODE
      />

      <motion.div
        style={{ y: y1, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            style={{ y: y2 }}
            className="hero-name mb-6 text-5xl font-black md:text-8xl"
            aria-label={heroName}
            data-text={heroName}
          >
            {heroName.split('').map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                aria-hidden="true"
                className={`${letter === ' ' ? 'hero-name-space' : 'hero-name-letter'}${activeLetter === index ? ' hero-name-letter-active' : ''}`}
                initial={{ opacity: 0, y: 24, rotateX: -60 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 0.08 * index + 0.2,
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                  scale: 1.06,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                onMouseEnter={() => letter !== ' ' && setActiveLetter(index)}
                onMouseLeave={() => setActiveLetter(null)}
                onTouchStart={() => letter !== ' ' && setActiveLetter(index)}
                onTouchEnd={() => setActiveLetter(null)}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="mb-8 text-sm font-semibold uppercase tracking-[0.24em] text-white/75 md:text-base"
          >
            You do first, next others follow
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white px-8 py-4 font-bold text-bg-dark shadow-[0_0_24px_rgba(255,255,255,0.18)] transition-all hover:border-white hover:bg-black hover:text-white hover:shadow-[0_0_30px_rgba(255,255,255,0.28)]"
            >
              View Projects <ArrowRight size={20} />
            </motion.a>

            <motion.a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-white/20 transition-all"
            >
              View Resume <Download size={20} />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex flex-col items-center gap-3"
          >
            <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-bold">Discover More</p>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ opacity }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
