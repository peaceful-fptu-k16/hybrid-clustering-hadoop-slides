import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export type SpotlightAccent = 'slate' | 'cyan' | 'ember' | 'emerald' | 'crimson' | 'violet' | 'amber';

const SURFACE_CLASS_MAP: Record<SpotlightAccent, string> = {
  slate: 'surface-card',
  cyan: 'surface-cyan',
  ember: 'surface-ember',
  emerald: 'surface-emerald',
  crimson: 'surface-crimson',
  violet: 'surface-violet',
  amber: 'surface-amber',
};

const SPOTLIGHT_COLOR_MAP: Record<SpotlightAccent, string> = {
  slate: 'rgba(2, 132, 199, 0.08)',
  cyan: 'rgba(2, 132, 199, 0.11)',
  ember: 'rgba(234, 88, 12, 0.11)',
  emerald: 'rgba(5, 150, 105, 0.11)',
  crimson: 'rgba(225, 29, 72, 0.11)',
  violet: 'rgba(124, 58, 237, 0.11)',
  amber: 'rgba(217, 119, 6, 0.11)',
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: SpotlightAccent;
  delay?: number;
  maxTilt?: number;
  onClick?: () => void;
  asButton?: boolean;
}

/**
 * Light Porcelain surface card with subtle cursor-tracked pastel sheen,
 * gentle spring tilt, and single-shot smooth entrance.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'slate',
  delay = 0,
  maxTilt = 1.8,
  onClick,
  asButton = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  const baseSurface = SURFACE_CLASS_MAP[accent];
  const glowColor = SPOTLIGHT_COLOR_MAP[accent];

  return (
    <motion.div
      ref={ref}
      role={asButton ? 'button' : undefined}
      tabIndex={asButton ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        asButton && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 12, scale: 0.99 }}
      animate={{
        opacity: 1,
        y: tilt.hovered ? -2 : 0,
        scale: 1,
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{
        opacity: { duration: 0.38, delay },
        y: { type: 'spring', stiffness: 280, damping: 24, delay: tilt.hovered ? 0 : delay },
        scale: { type: 'spring', stiffness: 280, damping: 24, delay },
        rotateX: { type: 'spring', stiffness: 320, damping: 26 },
        rotateY: { type: 'spring', stiffness: 320, damping: 26 },
      }}
      style={{ transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden ${baseSurface} ${asButton ? 'cursor-pointer select-none' : ''} ${className}`}
    >
      {/* Dynamic cursor-tracking pastel sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(260px circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor} 0%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
};
