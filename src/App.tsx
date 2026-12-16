import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SLIDES } from './data/deckData';
import { SlideStage } from './components/SlideStage';
import { SlideContent } from './components/SlidePreviewBox';
import { PresenterControls } from './components/PresenterControls';
import { PresenterView } from './pages/PresenterView';
import {
  SyncedDeckState,
  createInstanceId,
  loadSyncedState,
  publishDeckState,
  subscribeDeckSync,
} from './utils/slideSync';

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 72 : -72,
    rotateY: dir >= 0 ? 5 : -5,
    scale: 0.96,
    filter: 'blur(8px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    filter: 'blur(0px)',
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -72 : 72,
    rotateY: dir >= 0 ? -5 : 5,
    scale: 0.95,
    filter: 'blur(8px)',
  }),
};

function isPresenterRoute(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/presenter';
}

const AudienceDeck: React.FC = () => {
  const instanceIdRef = useRef<string>(createInstanceId());
  const totalSlides = SLIDES.length;

  const initialIndex = useMemo(() => {
    const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
    if (hashMatch) {
      const idx = Number(hashMatch[1]) - 1;
      if (idx >= 0 && idx < totalSlides) return idx;
    }
    const saved = loadSyncedState();
    if (typeof saved?.currentIndex === 'number' && saved.currentIndex >= 0 && saved.currentIndex < totalSlides) {
      return saved.currentIndex;
    }
    return 0;
  }, [totalSlides]);

  const initialSaved = useMemo(() => loadSyncedState(), []);

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => initialSaved?.isPlaying ?? true);
  const [slide8Tab, setSlide8Tab] = useState<'dataflow' | 'audit'>(
    () => initialSaved?.slide8Tab ?? 'dataflow'
  );
  const [slide12Focus, setSlide12Focus] = useState<number | null>(
    () => initialSaved?.slide12Focus ?? null
  );
  const [showNotes, setShowNotes] = useState(false);
  const [showGrid, setShowGrid] = useState(false);

  const currentSlide = SLIDES[currentIndex];

  const latestStateRef = useRef<SyncedDeckState>({
    currentIndex,
    isPlaying,
    slide8Tab,
    slide12Focus,
    updatedAt: Date.now(),
    sourceId: instanceIdRef.current,
  });

  useEffect(() => {
    latestStateRef.current = {
      currentIndex,
      isPlaying,
      slide8Tab,
      slide12Focus,
      updatedAt: Date.now(),
      sourceId: instanceIdRef.current,
    };
  }, [currentIndex, isPlaying, slide8Tab, slide12Focus]);

  const emitState = useCallback(
    (patch: Partial<Pick<SyncedDeckState, 'currentIndex' | 'isPlaying' | 'slide8Tab' | 'slide12Focus'>>) => {
      const next: SyncedDeckState = {
        currentIndex: patch.currentIndex ?? latestStateRef.current.currentIndex,
        isPlaying: patch.isPlaying ?? latestStateRef.current.isPlaying,
        slide8Tab: patch.slide8Tab ?? latestStateRef.current.slide8Tab,
        slide12Focus:
          patch.slide12Focus !== undefined ? patch.slide12Focus : latestStateRef.current.slide12Focus,
        updatedAt: Date.now(),
        sourceId: instanceIdRef.current,
      };
      latestStateRef.current = next;
      publishDeckState(next);
    },
    []
  );

  useEffect(() => {
    const unsubscribe = subscribeDeckSync('audience', instanceIdRef.current, {
      onState: (incoming) => {
        if (incoming.currentIndex >= 0 && incoming.currentIndex < totalSlides) {
          setCurrentIndex((prev) => {
            if (prev === incoming.currentIndex) return prev;
            setDirection(incoming.currentIndex > prev ? 1 : -1);
            return incoming.currentIndex;
          });
        }
        setIsPlaying(incoming.isPlaying);
        setSlide8Tab(incoming.slide8Tab);
        setSlide12Focus(incoming.slide12Focus);
      },
      onPeerSeen: () => {},
      getCurrentState: () => latestStateRef.current,
    });
    return unsubscribe;
  }, [totalSlides]);

  const selectSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx === currentIndex || nextIdx < 0 || nextIdx >= totalSlides) return;
      setDirection(nextIdx > currentIndex ? 1 : -1);
      setCurrentIndex(nextIdx);
      emitState({ currentIndex: nextIdx });
    },
    [currentIndex, totalSlides, emitState]
  );

  const goPrev = useCallback(() => {
    selectSlide(currentIndex - 1);
  }, [currentIndex, selectSlide]);

  const goNext = useCallback(() => {
    selectSlide(currentIndex + 1);
  }, [currentIndex, selectSlide]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      emitState({ isPlaying: next });
      return next;
    });
  }, [emitState]);

  const handleSlide8Tab = useCallback(
    (tab: 'dataflow' | 'audit') => {
      setSlide8Tab(tab);
      emitState({ slide8Tab: tab });
    },
    [emitState]
  );

  const handleSlide12Focus = useCallback(
    (err: number | null) => {
      setSlide12Focus(err);
      emitState({ slide12Focus: err });
    },
    [emitState]
  );

  useEffect(() => {
    window.history.replaceState(null, '', `#slide-${currentIndex + 1}`);
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        selectSlide(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setShowGrid((g) => !g);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowNotes((n) => !n);
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      } else if (e.key === 'Escape') {
        setShowGrid(false);
        setShowNotes(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, selectSlide, handleTogglePlay, totalSlides]);

  return (
    <div className="relative h-screen w-screen select-none overflow-hidden bg-[#03060C]">
      <SlideStage>
        <div className="relative h-full w-full overflow-hidden" style={{ perspective: 1600 }}>
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <SlideContent
                slideIndex={currentIndex}
                isPlaying={isPlaying}
                slide8Tab={slide8Tab}
                onChangeSlide8Tab={handleSlide8Tab}
                slide12Focus={slide12Focus}
                onChangeSlide12Focus={handleSlide12Focus}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </SlideStage>

      <PresenterControls
        slides={SLIDES}
        currentIndex={currentIndex}
        onSelectSlide={selectSlide}
        onPrev={goPrev}
        onNext={goNext}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        showNotes={showNotes}
        onToggleNotes={() => setShowNotes((n) => !n)}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid((g) => !g)}
        onOpenPresenter={() => window.open('/presenter', 'hybrid-clustering-presenter')}
      />
    </div>
  );
};

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (isPresenterRoute(pathname)) {
    return <PresenterView />;
  }

  return <AudienceDeck />;
};

export default App;
