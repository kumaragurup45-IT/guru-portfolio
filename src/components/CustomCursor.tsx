import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const cursorX = useSpring(pointerX, { damping: 35, stiffness: 320, mass: 0.35 });
  const cursorY = useSpring(pointerY, { damping: 35, stiffness: 320, mass: 0.35 });
  const dotX = useSpring(pointerX, { damping: 48, stiffness: 640, mass: 0.22 });
  const dotY = useSpring(pointerY, { damping: 48, stiffness: 640, mass: 0.22 });

  useEffect(() => {
    const isFinePointerDevice =
      window.matchMedia('(min-width: 768px)').matches &&
      window.matchMedia('(pointer: fine)').matches;

    if (!isFinePointerDevice) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [pointerX, pointerY]);

  if (!isEnabled) return null;

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorX,
          y: cursorY,
          scale: isHovering ? 1.65 : 1,
          borderColor: isHovering ? '#360b9bff' : '#4ac9d7ff',
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
      />
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
      />
    </>
  );
};
