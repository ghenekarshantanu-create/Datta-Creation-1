import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export default function CursorGlow() {
  const mouseX = useSpring(0, { stiffness: 100, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="cursor-glow"
      style={{
        left: mouseX,
        top: mouseY,
      }}
    />
  );
}
