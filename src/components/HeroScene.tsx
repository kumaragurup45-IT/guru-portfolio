import { useMemo } from 'react';

const PARTICLE_COUNT = 70;

const seededRandom = (seed: number) => {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
};

export const HeroScene = () => {
  const particles = useMemo(() => {
    const rand = seededRandom(42);
    return Array.from({ length: PARTICLE_COUNT }).map((_, idx) => {
      const size = 1 + rand() * 2.4;
      return {
        id: idx,
        left: `${rand() * 100}%`,
        top: `${rand() * 100}%`,
        opacity: 0.16 + rand() * 0.32,
        size,
        duration: `12s`,
        delay: `${-rand() * 12}s`,
      };
    });
  }, []);

  return (
    <div className="hero-loop-bg absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="hero-loop-base" />
      <div className="hero-loop-blob hero-loop-blob-a" />
      <div className="hero-loop-blob hero-loop-blob-b" />
      <div className="hero-loop-blob hero-loop-blob-c" />
      <div className="hero-loop-blob hero-loop-blob-d" />
      <div className="hero-loop-blob hero-loop-blob-e" />
      <div className="hero-loop-bloom" />
      <div className="hero-loop-vignette" />

      <div className="hero-loop-particles">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="hero-loop-particle"
            style={{
              left: particle.left,
              top: particle.top,
              opacity: particle.opacity,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="hero-loop-noise" />
    </div>
  );
};
