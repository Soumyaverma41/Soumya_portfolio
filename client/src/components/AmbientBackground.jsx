import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import FloatingParticles from './FloatingParticles.jsx';

export default function AmbientBackground() {
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { damping: 32, stiffness: 120 });
  const smoothY = useSpring(mouseY, { damping: 32, stiffness: 120 });

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX - 280);
      mouseY.set(e.clientY - 280);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base harmonic dark gradient in dark mode / soft cream-slate in light mode */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F9] via-[#EDF2F4] to-[#F7ECEF] dark:from-[#1C3334] dark:via-[#223942] dark:to-[#2F4454]" />

      {/* Subtle grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-45 dark:opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_88%)]" />

      {/* Soft ambient orbs: dusty rose, medium teal, deep maroon */}
      <motion.div
        animate={{ x: [0, 35, -20, 0], y: [0, -28, 22, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-rosebrand/15 blur-[130px] dark:bg-rosebrand/18"
      />
      <motion.div
        animate={{ x: [0, -40, 26, 0], y: [0, 26, -24, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-[25%] h-[26rem] w-[26rem] rounded-full bg-tealbg-medium/18 blur-[130px] dark:bg-tealbg-medium/25"
      />
      <motion.div
        animate={{ x: [0, 24, -24, 0], y: [0, -20, 18, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[5%] left-[30%] h-[24rem] w-[24rem] rounded-full bg-maroon/10 blur-[120px] dark:bg-maroon/45"
      />

      {/* Mouse-following soft dusty-rose/teal glow (desktop only) */}
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        className="hidden h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(218,123,147,0.12)_0%,rgba(54,125,138,0.06)_40%,transparent_72%)] lg:block"
      />

      <FloatingParticles className="absolute inset-0 opacity-60 dark:opacity-85" />
    </div>
  );
}
