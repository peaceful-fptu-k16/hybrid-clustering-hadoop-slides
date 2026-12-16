import React from 'react';
import { SlideTheme } from '../data/deckData';

const THEME_PALETTE: Record<
  SlideTheme,
  { orb1: string; orb2: string; accent: string; line: string }
> = {
  ember: {
    orb1: 'rgba(251, 146, 60, 0.16)',
    orb2: 'rgba(56, 189, 248, 0.14)',
    accent: '#EA580C',
    line: 'from-orange-500 via-amber-400 to-sky-500',
  },
  cyan: {
    orb1: 'rgba(56, 189, 248, 0.16)',
    orb2: 'rgba(99, 102, 241, 0.12)',
    accent: '#0284C7',
    line: 'from-sky-500 via-cyan-400 to-indigo-500',
  },
  indigo: {
    orb1: 'rgba(99, 102, 241, 0.15)',
    orb2: 'rgba(56, 189, 248, 0.12)',
    accent: '#4F46E5',
    line: 'from-indigo-500 via-sky-400 to-violet-500',
  },
  emerald: {
    orb1: 'rgba(16, 185, 129, 0.15)',
    orb2: 'rgba(56, 189, 248, 0.12)',
    accent: '#059669',
    line: 'from-emerald-500 via-teal-400 to-sky-500',
  },
  crimson: {
    orb1: 'rgba(244, 63, 94, 0.14)',
    orb2: 'rgba(251, 146, 60, 0.12)',
    accent: '#E11D48',
    line: 'from-rose-500 via-orange-400 to-amber-400',
  },
  violet: {
    orb1: 'rgba(139, 92, 246, 0.15)',
    orb2: 'rgba(16, 185, 129, 0.12)',
    accent: '#7C3AED',
    line: 'from-violet-500 via-sky-400 to-emerald-500',
  },
};

export function getThemePalette(theme: SlideTheme) {
  return THEME_PALETTE[theme];
}

interface AmbientBackdropProps {
  theme: SlideTheme;
}

/**
 * Calm, static sunlit pastel washes for the Porcelain Light canvas.
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ theme }) => {
  const palette = THEME_PALETTE[theme];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -left-24 -top-28 h-[420px] w-[520px] rounded-full blur-[95px]"
        style={{ background: `radial-gradient(circle, ${palette.orb1} 0%, transparent 72%)` }}
      />
      <div
        className="absolute -bottom-32 -right-20 h-[440px] w-[540px] rounded-full blur-[105px]"
        style={{ background: `radial-gradient(circle, ${palette.orb2} 0%, transparent 72%)` }}
      />
      <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90 ${palette.line}`} />
    </div>
  );
};
