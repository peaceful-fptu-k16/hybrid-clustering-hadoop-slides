import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export type SpotlightAccent = 'slate' | 'cyan' | 'ember' | 'emerald' | 'crimson' | 'violet' | 'amber';

const GLASS_CLASS_MAP: Record<SpotlightAccent, string> = {
  slate: 'glass-panel',
  cyan: 'glass-cyan',
  ember: 'glass-ember',
  emerald: 'glass-emerald',
  crimson: 'glass-crimson',
  violet: 'glass-violet',
  amber: 'glass-amber',
};

const SPOTLIGHT_COLOR_MAP: Record<SpotlightAccent, string> = {
  slate: 'rgba(148, 163, 184, 0.14)',
  cyan: 'rgba(56, 189, 248, 0.2)',
  ember: 'rgba(251, 146, 60, 0.22)',
  emerald: 'rgba(52, 211, 153, 0.2)',
  crimson: 'rgba(251, 113, 133, 0.22)',
  violet: 'rgba(167, 139, 250, 0.22)',
  amber: 'rgba(251, 191, 36, 0.2)',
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
 * Obsidian frosted glass card with cursor-tracked radial spotlight glow,
 * subtle 3D spring tilt, and blur-resolve choreography.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  accent = 'slate',
  delay = 0,
  maxTilt = 3.2,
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

  const baseGlass = GLASS_CLASS_MAP[accent];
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
      initial={{ opacity: 0, y: 14, scale: 0.985, filter: 'blur(5px)' }}
      animate={{
        opacity: 1,
        y: tilt.hovered ? -2.5 : 0,
        scale: 1,
        filter: 'blur(0px)',
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{
        opacity: { duration: 0.4, delay },
        filter: { duration: 0.4, delay },
        y: { type: 'spring', stiffness: 280, damping: 24, delay: tilt.hovered ? 0 : delay },
        scale: { type: 'spring', stiffness: 280, damping: 24, delay },
        rotateX: { type: 'spring', stiffness: 320, damping: 26 },
        rotateY: { type: 'spring', stiffness: 320, damping: 26 },
      }}
      style={{ transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden ${baseGlass} ${asButton ? 'cursor-pointer select-none' : ''} ${className}`}
    >
      {/* Dynamic cursor-tracking radial spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor} 0%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
};
