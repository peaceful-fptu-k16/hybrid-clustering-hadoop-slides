import React from 'react';
import { SlideTheme } from '../data/deckData';

const THEME_PALETTE: Record<
  SlideTheme,
  { orb1: string; orb2: string; accent: string; line: string }
> = {
  ember: {
    orb1: 'rgba(251, 146, 60, 0.22)',
    orb2: 'rgba(56, 189, 248, 0.16)',
    accent: '#FB923C',
    line: 'from-orange-400 via-amber-300 to-cyan-400',
  },
  cyan: {
    orb1: 'rgba(56, 189, 248, 0.22)',
    orb2: 'rgba(99, 102, 241, 0.16)',
    accent: '#38BDF8',
    line: 'from-cyan-400 via-sky-300 to-indigo-400',
  },
  indigo: {
    orb1: 'rgba(129, 140, 248, 0.22)',
    orb2: 'rgba(56, 189, 248, 0.14)',
    accent: '#818CF8',
    line: 'from-indigo-400 via-cyan-300 to-violet-400',
  },
  emerald: {
    orb1: 'rgba(52, 211, 153, 0.2)',
    orb2: 'rgba(56, 189, 248, 0.15)',
    accent: '#34D399',
    line: 'from-emerald-400 via-teal-300 to-cyan-400',
  },
  crimson: {
    orb1: 'rgba(251, 113, 133, 0.22)',
    orb2: 'rgba(251, 146, 60, 0.14)',
    accent: '#FB7185',
    line: 'from-rose-400 via-orange-400 to-amber-300',
  },
  violet: {
    orb1: 'rgba(167, 139, 250, 0.22)',
    orb2: 'rgba(52, 211, 153, 0.14)',
    accent: '#A78BFA',
    line: 'from-violet-400 via-cyan-300 to-emerald-400',
  },
};

export function getThemePalette(theme: SlideTheme) {
  return THEME_PALETTE[theme];
}

interface AmbientBackdropProps {
  theme: SlideTheme;
}

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ theme }) => {
  const palette = THEME_PALETTE[theme];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-left ambient aurora orb */}
      <div
        className="aurora-blob-1 absolute -left-28 -top-32 h-[440px] w-[520px] rounded-full blur-[95px]"
        style={{ background: `radial-gradient(circle, ${palette.orb1} 0%, transparent 72%)` }}
      />
      {/* Bottom-right ambient aurora orb */}
      <div
        className="aurora-blob-2 absolute -bottom-36 -right-24 h-[460px] w-[540px] rounded-full blur-[105px]"
        style={{ background: `radial-gradient(circle, ${palette.orb2} 0%, transparent 72%)` }}
      />
      {/* Top gradient hairline */}
      <div className={`absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r opacity-90 ${palette.line}`} />
      {/* Subtle grain overlay */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
};
