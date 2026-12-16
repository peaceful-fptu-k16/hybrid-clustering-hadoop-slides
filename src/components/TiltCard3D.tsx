import React from 'react';
import { SpotlightAccent, SpotlightCard } from './SpotlightCard';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  accent?: SpotlightAccent;
  delay?: number;
  maxTilt?: number;
  onClick?: () => void;
  asButton?: boolean;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = (props) => {
  return <SpotlightCard {...props} />;
};
