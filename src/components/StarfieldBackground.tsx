import { useCallback, useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseOpacity: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tint: 'white' | 'cyan' | 'violet';
}

interface LayerConfig {
  count: number;
  minRadius: number;
  maxRadius: number;
  minOpacity: number;
  maxOpacity: number;
  mouseStrength: number;
  scrollStrength: number;
  tintChance: number;
}

const LAYER_CONFIGS: LayerConfig[] = [
  { count: 520, minRadius: 0.35, maxRadius: 0.9, minOpacity: 0.15, maxOpacity: 0.45, mouseStrength: 8, scrollStrength: 0.04, tintChance: 0.04 },
  { count: 280, minRadius: 0.5, maxRadius: 1.35, minOpacity: 0.25, maxOpacity: 0.65, mouseStrength: 18, scrollStrength: 0.09, tintChance: 0.08 },
  { count: 90, minRadius: 0.85, maxRadius: 2.1, minOpacity: 0.4, maxOpacity: 0.95, mouseStrength: 32, scrollStrength: 0.16, tintChance: 0.12 },
];

const TINT_COLORS: Record<Star['tint'], string> = {
  white: '255, 255, 255',
  cyan: '0, 255, 200',
  violet: '155, 170, 255',
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickTint(chance: number): Star['tint'] {
  const roll = Math.random();
  if (roll < chance * 0.45) return 'cyan';
  if (roll < chance) return 'violet';
  return 'white';
}

function getLayerConfigs(): LayerConfig[] {
  const narrow = window.innerWidth < 768;
  const scale = narrow ? 0.55 : window.innerWidth < 1024 ? 0.78 : 1;
  return LAYER_CONFIGS.map(layer => ({
    ...layer,
    count: Math.round(layer.count * scale),
  }));
}

function createStars(config: LayerConfig): Star[] {
  return Array.from({ length: config.count }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: randomBetween(config.minRadius, config.maxRadius),
    baseOpacity: randomBetween(config.minOpacity, config.maxOpacity),
    twinklePhase: Math.random() * Math.PI * 2,
    twinkleSpeed: randomBetween(0.4, 1.4),
    tint: pickTint(config.tintChance),
  }));
}

function wrapCoord(value: number, size: number) {
  const wrapped = value % size;
  return wrapped < 0 ? wrapped + size : wrapped;
}

export const StarfieldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const configsRef = useRef(getLayerConfigs());
  const layersRef = useRef<Star[][]>(configsRef.current.map(createStars));
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef(0);
  const frameRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const drawFrame = useCallback((time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (width === 0 || height === 0) return;

    const pixelWidth = Math.floor(width * dpr);
    const pixelHeight = Math.floor(height * dpr);

    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const reduced = reducedMotionRef.current;
    const mouse = mouseRef.current;

    if (!reduced) {
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;
    }

    ctx.clearRect(0, 0, width, height);

    const scroll = scrollRef.current;
    const twinkleTime = time * 0.001;

    layersRef.current.forEach((stars, layerIndex) => {
      const config = configsRef.current[layerIndex];
      const offsetX = mouse.x * config.mouseStrength;
      const offsetY = mouse.y * config.mouseStrength + scroll * config.scrollStrength;

      for (const star of stars) {
        const x = wrapCoord(star.x * width + offsetX, width);
        const y = wrapCoord(star.y * height + offsetY, height);

        let opacity = star.baseOpacity;
        if (!reduced) {
          opacity *= 0.72 + 0.28 * Math.sin(twinkleTime * star.twinkleSpeed + star.twinklePhase);
        }

        const rgb = TINT_COLORS[star.tint];
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${opacity})`;
        ctx.arc(x, y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.radius > 1.2 && star.tint !== 'white') {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${rgb}, ${opacity * 0.22})`;
          ctx.arc(x, y, star.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    frameRef.current = requestAnimationFrame(drawFrame);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };

    const onMouseMove = (event: MouseEvent) => {
      if (reducedMotionRef.current) return;
      mouseRef.current.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      configsRef.current = getLayerConfigs();
      layersRef.current = configsRef.current.map(createStars);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);
    motionQuery.addEventListener('change', onMotionChange);

    frameRef.current = requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotionChange);
      cancelAnimationFrame(frameRef.current);
    };
  }, [drawFrame]);

  return (
    <div className="starfield-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="starfield-canvas" />
      <div className="starfield-nebula starfield-nebula-cyan" />
      <div className="starfield-nebula starfield-nebula-violet" />
      <div className="starfield-vignette" />
    </div>
  );
};
