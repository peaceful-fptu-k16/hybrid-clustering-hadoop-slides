import React, { useEffect, useRef, useState } from 'react';
import { SLIDES } from '../data/deckData';
import { Slide01Cover } from '../slides/Slide01Cover';
import { Slide02Problem } from '../slides/Slide02Problem';
import { Slide03RelatedWorks } from '../slides/Slide03RelatedWorks';
import { Slide04TheoryKMeans } from '../slides/Slide04TheoryKMeans';
import { Slide05TheoryHierarchical } from '../slides/Slide05TheoryHierarchical';
import { Slide06DataNCDC } from '../slides/Slide06DataNCDC';
import { Slide07DataTable1Audit } from '../slides/Slide07DataTable1Audit';
import { Slide08SystemMapReduce } from '../slides/Slide08SystemMapReduce';
import { Slide09MethodologyHybrid } from '../slides/Slide09MethodologyHybrid';
import { Slide10ExperimentalMetrics } from '../slides/Slide10ExperimentalMetrics';
import { Slide11ResultUnionTime } from '../slides/Slide11ResultUnionTime';
import { Slide12ResultTable2Audit } from '../slides/Slide12ResultTable2Audit';
import { Slide13ConclusionFuture } from '../slides/Slide13ConclusionFuture';
import { Slide14Closing } from '../slides/Slide14Closing';

export interface SlideContentProps {
  slideIndex: number;
  isPlaying: boolean;
  slide8Tab?: 'dataflow' | 'audit';
  onChangeSlide8Tab?: (tab: 'dataflow' | 'audit') => void;
  slide12Focus?: number | null;
  onChangeSlide12Focus?: (err: number | null) => void;
}

export const SlideContent: React.FC<SlideContentProps> = ({
  slideIndex,
  isPlaying,
  slide8Tab,
  onChangeSlide8Tab,
  slide12Focus,
  onChangeSlide12Focus,
}) => {
  const totalSlides = SLIDES.length;
  const slide = SLIDES[Math.max(0, Math.min(totalSlides - 1, slideIndex))];

  switch (slide.id) {
    case 1:
      return <Slide01Cover isPlaying={isPlaying} />;
    case 2:
      return <Slide02Problem slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 3:
      return <Slide03RelatedWorks slide={slide} totalSlides={totalSlides} />;
    case 4:
      return <Slide04TheoryKMeans slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 5:
      return <Slide05TheoryHierarchical slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 6:
      return <Slide06DataNCDC slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 7:
      return <Slide07DataTable1Audit slide={slide} totalSlides={totalSlides} />;
    case 8:
      return (
        <Slide08SystemMapReduce
          slide={slide}
          totalSlides={totalSlides}
          isPlaying={isPlaying}
          activeTab={slide8Tab}
          onChangeTab={onChangeSlide8Tab}
        />
      );
    case 9:
      return <Slide09MethodologyHybrid slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 10:
      return <Slide10ExperimentalMetrics slide={slide} totalSlides={totalSlides} />;
    case 11:
      return <Slide11ResultUnionTime slide={slide} totalSlides={totalSlides} isPlaying={isPlaying} />;
    case 12:
      return (
        <Slide12ResultTable2Audit
          slide={slide}
          totalSlides={totalSlides}
          focusError={slide12Focus}
          onChangeFocusError={onChangeSlide12Focus}
        />
      );
    case 13:
      return <Slide13ConclusionFuture slide={slide} totalSlides={totalSlides} />;
    case 14:
      return <Slide14Closing slide={slide} totalSlides={totalSlides} />;
    default:
      return <Slide01Cover isPlaying={isPlaying} />;
  }
};

interface SlidePreviewBoxProps {
  slideIndex: number;
  isPlaying: boolean;
  slide8Tab?: 'dataflow' | 'audit';
  slide12Focus?: number | null;
}

/**
 * Scales a fixed 1280x720 slide smoothly to fit inside any preview slot with exact 16:9 aspect ratio.
 */
export const SlidePreviewBox: React.FC<SlidePreviewBoxProps> = ({
  slideIndex,
  isPlaying,
  slide8Tab,
  slide12Focus,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      if (clientWidth <= 0 || clientHeight <= 0) return;
      const next = Math.max(0.08, Math.min(clientWidth / 1280, clientHeight / 720));
      setScale((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };

    update();
    const observer = new ResizeObserver(update);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div
        style={{
          width: Math.round(1280 * scale),
          height: Math.round(720 * scale),
        }}
        className="relative shrink-0 overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-900/15"
      >
        <div
          style={{
            width: 1280,
            height: 720,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="pointer-events-none select-none overflow-hidden"
        >
          <SlideContent
            slideIndex={slideIndex}
            isPlaying={isPlaying}
            slide8Tab={slide8Tab}
            slide12Focus={slide12Focus}
          />
        </div>
      </div>
    </div>
  );
};
