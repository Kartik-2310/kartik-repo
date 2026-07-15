import { useMemo } from 'react';
import { motion } from 'framer-motion';

// Lightweight ambient background: floating gold particles + soft glow orbs.
// Pure CSS/SVG driven, no heavy WebGL — safe to keep mounted behind
// the entire scrollable page.
export default function AmbientBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: Math.random() * 10 + 12,
      })),
    []
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a1a24_0%,_#0a0a0f_60%)]" />

      {/* Soft glow orbs */}
      <div className="absolute top-[10%] left-[10%] w-[400px] h-[400px] bg-[var(--color-gold)]/8 rounded-full blur-[120px]" />
      <div className="absolute top-[60%] right-[5%] w-[500px] h-[500px] bg-[var(--color-gold)]/5 rounded-full blur-[140px]" />
      <div className="absolute bottom-[5%] left-[30%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[130px]" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[var(--color-gold-light)]"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            opacity: 0.4,
          }}
          animate={{
            y: ['110vh', '-10vh'],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}
