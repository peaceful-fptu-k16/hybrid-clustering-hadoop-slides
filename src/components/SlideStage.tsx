import React, { useEffect, useRef, useState } from 'react';

interface SlideStageProps {
  children: React.ReactNode;
}

/**
 * Scales a fixed 1280x720 16:9 canvas cleanly into any viewport
 * with zero outer or inner scrollbars.
 */
export const SlideStage: React.FC<SlideStageProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const scaleX = (clientWidth - 20) / 1280;
      const scaleY = (clientHeight - 20) / 720;
      const next = Math.max(0.25, Math.min(scaleX, scaleY));
      setScale(next);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#03060C]"
    >
      {/* Subtle theater glow behind canvas */}
      <div
        className="pointer-events-none absolute h-[75%] w-[75%] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.12) 0%, rgba(251,146,60,0.08) 55%, transparent 75%)',
        }}
      />
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0 overflow-hidden rounded-[22px] shadow-[0_32px_100px_rgba(0,0,0,0.85)] ring-1 ring-white/12"
      >
        {children}
      </div>
    </div>
  );
};
