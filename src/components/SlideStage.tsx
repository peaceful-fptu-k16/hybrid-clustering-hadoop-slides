import React, { useEffect, useRef, useState } from 'react';

interface SlideStageProps {
  children: React.ReactNode;
}

/**
 * Scales a fixed 1280x720 16:9 canvas cleanly into an airy Porcelain Light gallery surround.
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
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#E7EDF6] via-[#EEF3F9] to-[#E2EAF4]"
    >
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0 overflow-hidden rounded-[22px] shadow-[0_24px_80px_rgba(15,23,42,0.14)] ring-1 ring-slate-900/10"
      >
        {children}
      </div>
    </div>
  );
};
