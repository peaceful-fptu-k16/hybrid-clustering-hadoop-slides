import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  HelpCircle,
  Lightbulb,
  Mic,
  Moon,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { PROJECT_META, SLIDES } from '../data/deckData';
import { PRESENTER_SCRIPTS, SPEAKER_ASSIGNMENTS } from '../data/presenterScripts';
import { SlidePreviewBox } from '../components/SlidePreviewBox';
import { PaperAnalysisPanel } from '../components/PaperAnalysisPanel';
import {
  SyncedDeckState,
  createInstanceId,
  loadSyncedState,
  publishDeckState,
  subscribeDeckSync,
} from '../utils/slideSync';

const FONT_STEPS = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24] as const;
const FONT_STORAGE_KEY = 'hybrid_clustering_presenter_font_v1';
const THEME_STORAGE_KEY = 'hybrid_clustering_presenter_dark_v2';

const FOCUS_CONTROLS: { id: number | null; shortLabel: string; label: string }[] = [
  { id: null, shortLabel: 'Tất cả', label: 'Tất cả 3 lỗi' },
  { id: 1, shortLabel: 'TP=1.2', label: 'Lỗi 1: TP=1.2' },
  { id: 2, shortLabel: 'TPR≠Rec', label: 'Lỗi 2: TPR≠Recall' },
  { id: 3, shortLabel: 'Data=Tháng', label: 'Lỗi 3: Data=Tháng' },
];

type ScriptTab = 'speech' | 'highlights' | 'paper' | 'qa' | 'team';
type FontMode = 'auto' | number;

function renderSpeechWithCues(paragraph: string, isDark: boolean) {
  const parts = paragraph.split(/(\([^)]+\))/g);
  return parts.map((part, idx) => {
    const isCue =
      part.startsWith('(') &&
      part.endsWith(')') &&
      /(Chỉ|Đợi|Bấm|Chuyển|Ở Tab|Có thể|Nhớ)/i.test(part);
    if (isCue) {
      return (
        <span
          key={idx}
          className={`mx-1 inline-block rounded-md px-1.5 py-0.5 align-baseline text-[0.8em] font-bold tracking-tight ${
            isDark
              ? 'border border-amber-400/40 bg-amber-500/20 text-amber-200'
              : 'border border-amber-300 bg-amber-100 text-amber-900'
          }`}
        >
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const PresenterView: React.FC = () => {
  const instanceIdRef = useRef<string>(createInstanceId());
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const speechBodyRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLParagraphElement>(null);
  const tipRef = useRef<HTMLParagraphElement>(null);

  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (ev: MediaQueryListEvent) => setIsDesktop(ev.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const initialSynced = useMemo(() => loadSyncedState(), []);

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const idx = initialSynced?.currentIndex ?? 0;
    return idx >= 0 && idx < SLIDES.length ? idx : 0;
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(() => initialSynced?.isPlaying ?? true);
  const [slide8Tab, setSlide8Tab] = useState<'dataflow' | 'audit'>(
    () => initialSynced?.slide8Tab ?? 'dataflow'
  );
  const [slide12Focus, setSlide12Focus] = useState<number | null>(
    () => initialSynced?.slide12Focus ?? null
  );

  const [audienceConnected, setAudienceConnected] = useState<boolean>(false);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const [fontMode, setFontMode] = useState<FontMode>(() => {
    try {
      const saved = window.localStorage.getItem(FONT_STORAGE_KEY);
      if (!saved || saved === 'auto') return 'auto';
      const num = Number(saved);
      return FONT_STEPS.includes(num as (typeof FONT_STEPS)[number]) ? num : 'auto';
    } catch {
      return 'auto';
    }
  });
  const [computedFontPx, setComputedFontPx] = useState<number>(17);
  const lastComputedFontRef = useRef<number>(17);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === null ? false : saved === 'true';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<ScriptTab>('speech');
  const [showPaperModal, setShowPaperModal] = useState<boolean>(false);
  const [showAllQa, setShowAllQa] = useState<boolean>(false);
  const [resizeTick, setResizeTick] = useState<number>(0);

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

  // Real-time cross-tab sync with Audience screen (/)
  useEffect(() => {
    let seenTimeout: number | null = null;
    const unsubscribe = subscribeDeckSync('presenter', instanceIdRef.current, {
      onState: (incoming) => {
        if (incoming.currentIndex >= 0 && incoming.currentIndex < SLIDES.length) {
          setCurrentIndex(incoming.currentIndex);
        }
        setIsPlaying(incoming.isPlaying);
        setSlide8Tab(incoming.slide8Tab);
        setSlide12Focus(incoming.slide12Focus);
      },
      onPeerSeen: (peerRole) => {
        if (peerRole === 'audience') {
          setAudienceConnected(true);
          if (seenTimeout) window.clearTimeout(seenTimeout);
          seenTimeout = window.setTimeout(() => setAudienceConnected(false), 7500);
        }
      },
      getCurrentState: () => latestStateRef.current,
    });

    return () => {
      if (seenTimeout) window.clearTimeout(seenTimeout);
      unsubscribe();
    };
  }, []);

  // Timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Persist preferences
  useEffect(() => {
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, String(fontMode));
      window.localStorage.setItem(THEME_STORAGE_KEY, String(isDark));
    } catch {
      // Ignore
    }
  }, [fontMode, isDark]);

  // Re-measure on viewport resize
  useEffect(() => {
    let rafId = 0;
    const onResize = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => setResizeTick((t) => t + 1));
    };
    window.addEventListener('resize', onResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
  }, [currentIndex, activeTab]);

  // Synchronous Auto-Fit engine so speech + transition + tip fit cleanly
  useLayoutEffect(() => {
    if (activeTab !== 'speech') return;

    const container = scrollContainerRef.current;
    const bodyEl = speechBodyRef.current;
    const transEl = transitionRef.current;
    const tipEl = tipRef.current;

    if (!container || !bodyEl || container.clientHeight <= 0) return;

    if (fontMode !== 'auto') {
      bodyEl.style.fontSize = `${fontMode}px`;
      if (transEl) transEl.style.fontSize = `${Math.max(11, fontMode - 2)}px`;
      if (tipEl) tipEl.style.fontSize = `${Math.max(11, fontMode - 2.5)}px`;
      if (lastComputedFontRef.current !== fontMode) {
        lastComputedFontRef.current = fontMode;
        setComputedFontPx(fontMode);
      }
      return;
    }

    const maxPx = isDesktop ? 19.5 : 14.5;
    const minPx = isDesktop ? 13 : 10.5;
    let best = minPx;

    for (let s = maxPx; s >= minPx; s -= 0.5) {
      bodyEl.style.fontSize = `${s}px`;
      if (transEl) transEl.style.fontSize = `${Math.max(10.5, s - 2)}px`;
      if (tipEl) tipEl.style.fontSize = `${Math.max(10.5, s - 2.5)}px`;
      if (container.scrollHeight <= container.clientHeight + 1) {
        best = s;
        break;
      }
    }

    bodyEl.style.fontSize = `${best}px`;
    if (transEl) transEl.style.fontSize = `${Math.max(10.5, best - 2)}px`;
    if (tipEl) tipEl.style.fontSize = `${Math.max(10.5, best - 2.5)}px`;
    if (lastComputedFontRef.current !== best) {
      lastComputedFontRef.current = best;
      setComputedFontPx(best);
    }
  }, [fontMode, currentIndex, activeTab, resizeTick, isDesktop]);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= SLIDES.length) return;
      setCurrentIndex(nextIdx);
      emitState({ currentIndex: nextIdx });
    },
    [emitState]
  );

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      emitState({ isPlaying: next });
      return next;
    });
  }, [emitState]);

  const handleSlide8Tab = (tab: 'dataflow' | 'audit') => {
    setSlide8Tab(tab);
    emitState({ slide8Tab: tab });
  };

  const handleSlide12Focus = (err: number | null) => {
    setSlide12Focus(err);
    emitState({ slide12Focus: err });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, goToSlide, togglePlay]);

  const currentSlide = SLIDES[currentIndex];
  const nextSlide = SLIDES[currentIndex + 1] ?? null;
  const script = PRESENTER_SCRIPTS[currentSlide.id];
  const nextScript = nextSlide ? PRESENTER_SCRIPTS[nextSlide.id] : null;

  const activeDisplayPx = fontMode === 'auto' ? computedFontPx : fontMode;

  const decreaseFont = () => {
    const cur = Math.round(activeDisplayPx);
    const smaller = [...FONT_STEPS].reverse().find((step) => step < cur);
    setFontMode(smaller ?? FONT_STEPS[0]);
  };

  const increaseFont = () => {
    const cur = Math.round(activeDisplayPx);
    const larger = FONT_STEPS.find((step) => step > cur);
    setFontMode(larger ?? FONT_STEPS[FONT_STEPS.length - 1]);
  };

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const openAudienceScreen = () => {
    window.open(`/#slide-${currentSlide.id}`, 'hybrid-clustering-audience');
  };

  const shellBg = isDark ? 'bg-[#03060C] text-slate-100' : 'bg-[#EEF2F6] text-slate-900';
  const cardCls = isDark
    ? 'border-white/10 bg-[#0B1224] text-slate-100 shadow-[0_18px_40px_rgba(0,0,0,0.45)]'
    : 'border-slate-200 bg-white text-slate-900 shadow-sm';
  const barBg = isDark ? 'border-white/10 bg-[#070C18]' : 'border-slate-200 bg-white';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';

  const renderTabBody = () => {
    if (activeTab === 'speech') {
      return (
        <div className="space-y-2">
          <div
            ref={speechBodyRef}
            className={`space-y-1.5 font-medium leading-[1.38] tracking-[-0.005em] sm:space-y-2 sm:leading-[1.46] ${
              isDark ? 'text-slate-50' : 'text-slate-900'
            }`}
            style={{ fontSize: `${activeDisplayPx}px` }}
          >
            {script.speechParagraphs.map((para, pIdx) => (
              <p key={pIdx} className="break-words">
                {renderSpeechWithCues(para, isDark)}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2 md:grid-cols-12">
            <div
              className={`rounded-xl border p-2.5 md:col-span-7 ${
                isDark
                  ? 'border-emerald-500/35 bg-emerald-950/40 text-emerald-100'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-950'
              }`}
            >
              <div className="mb-0.5 flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider text-emerald-400">
                <ArrowRight className="h-3 w-3" />
                <span>Câu chuyển tiếp</span>
              </div>
              <p
                ref={transitionRef}
                className="font-semibold leading-snug"
                style={{ fontSize: `${Math.max(11, activeDisplayPx - 2)}px` }}
              >
                {script.transitionCue}
              </p>
            </div>

            <div
              className={`flex items-start gap-2 rounded-xl border p-2.5 md:col-span-5 ${
                isDark
                  ? 'border-amber-500/30 bg-amber-950/30 text-amber-100'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <div className="min-w-0">
                <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-amber-400">
                  Mẹo trình bày
                </div>
                <p
                  ref={tipRef}
                  className="mt-0.5 leading-snug"
                  style={{ fontSize: `${Math.max(11, activeDisplayPx - 2.5)}px` }}
                >
                  {script.presenterTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'highlights') {
      return (
        <div className="space-y-3 text-sm">
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Điểm nhấn hình ảnh &amp; Thao tác</span>
            </div>
            <ul className="space-y-1.5 text-[13.5px] leading-snug">
              {script.visualHighlights.map((item, idx) => (
                <li
                  key={idx}
                  className={`rounded-xl border p-2.5 ${
                    isDark ? 'border-slate-700/70 bg-slate-900/60' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FB923C]">
              Giải thích chuyên sâu (Kỹ thuật &amp; Phương pháp luận)
            </div>
            <div className="space-y-2">
              {script.deepDive.map((d, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border p-3 ${
                    isDark ? 'border-slate-700/70 bg-slate-900/60' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="text-[13.5px] font-extrabold text-sky-400">{d.heading}</div>
                  <p className="mt-1 text-[13px] leading-relaxed opacity-95">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'paper') {
      return (
        <PaperAnalysisPanel
          currentSlideId={currentSlide.id}
          isDark={isDark}
          onJumpToSlide={goToSlide}
          onToggleExpand={() => setShowPaperModal(true)}
        />
      );
    }

    if (activeTab === 'qa') {
      return (
        <div className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FB923C]">
              {showAllQa ? `Toàn bộ Q&A ${SLIDES.length} Slide` : `Hỏi đáp dự kiến · Slide ${currentSlide.id}`}
            </span>
            <button
              type="button"
              onClick={() => setShowAllQa((v) => !v)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                isDark ? 'bg-slate-800 text-sky-300' : 'bg-slate-100 text-[#1C4587]'
              }`}
            >
              {showAllQa ? 'Chỉ slide này' : `Xem tất cả ${SLIDES.length} slide`}
            </button>
          </div>

          <div className="space-y-2">
            {(showAllQa ? SLIDES.map((s) => PRESENTER_SCRIPTS[s.id]) : [script]).map((sc) => (
              <div key={sc.slideId} className="space-y-2">
                {showAllQa && (
                  <div className="font-mono text-xs font-extrabold text-emerald-400">
                    SLIDE {String(sc.slideId).padStart(2, '0')} · {sc.speakerName}
                  </div>
                )}
                {sc.qaItems.map((qa, qIdx) => (
                  <div
                    key={qIdx}
                    className={`rounded-xl border p-3 ${
                      isDark ? 'border-slate-700/70 bg-slate-900/60' : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="text-[14px] font-extrabold text-amber-400">
                      Hỏi: {qa.question}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-relaxed opacity-95">
                      <strong className="text-emerald-400">Trả lời: </strong>
                      {qa.answer}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2 text-sm">
        <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
          Phân công trình bày &amp; Trực Q&amp;A (3 thành viên)
        </div>
        {SPEAKER_ASSIGNMENTS.map((sp) => (
          <div
            key={sp.name}
            className={`rounded-xl border p-3 ${
              isDark ? 'border-slate-700/70 bg-slate-900/60' : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-extrabold" style={{ color: isDark ? '#F8FAFC' : sp.accent }}>
                {sp.order}. {sp.name} ({sp.tag})
              </span>
              <button
                type="button"
                onClick={() => goToSlide(sp.slideIds[0] - 1)}
                className="rounded-lg bg-white/10 px-2 py-0.5 font-mono text-xs font-bold hover:bg-[#E65100] hover:text-white"
              >
                {sp.slideRange}
              </button>
            </div>
            <p className="mt-1 text-[13px] opacity-90">
              <strong>Thuyết trình ({sp.durationSummary}):</strong> {sp.focusSummary}
            </p>
            <p className="mt-1 text-[13px] text-sky-400">
              <strong>Trực Q&amp;A:</strong> {sp.qaDomain}
            </p>
          </div>
        ))}
      </div>
    );
  };

  const renderContextSubControls = (compact?: boolean) => {
    if (currentSlide.id === 8) {
      return (
        <div
          className={`flex flex-wrap items-center gap-1.5 rounded-xl border px-2 py-1 ${
            isDark ? 'border-amber-500/30 bg-amber-500/10' : 'border-amber-200 bg-amber-50'
          }`}
        >
          {!compact && <span className="mr-1 text-[10.5px] font-extrabold text-amber-400">Tab:</span>}
          <button
            type="button"
            onClick={() => handleSlide8Tab('dataflow')}
            className={`rounded-lg px-2 py-1 text-[10.5px] font-extrabold transition ${
              slide8Tab === 'dataflow'
                ? 'bg-[#1B365D] text-white shadow'
                : isDark
                  ? 'bg-slate-800 text-slate-300'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200'
            }`}
          >
            Tab 1: MapReduce Flow
          </button>
          <button
            type="button"
            onClick={() => handleSlide8Tab('audit')}
            className={`rounded-lg px-2 py-1 text-[10.5px] font-extrabold transition ${
              slide8Tab === 'audit'
                ? 'bg-[#E65100] text-white shadow'
                : isDark
                  ? 'bg-slate-800 text-slate-300'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200'
            }`}
          >
            Tab 2: Kiểm toán Fig. 3 ↔ 4
          </button>
        </div>
      );
    }
    if (currentSlide.id === 12) {
      return (
        <div
          className={`flex flex-wrap items-center gap-1 rounded-xl border px-2 py-1 ${
            isDark ? 'border-rose-500/30 bg-rose-500/10' : 'border-rose-200 bg-rose-50'
          }`}
        >
          {!compact && (
            <span className="mr-1 flex items-center gap-1 text-[10.5px] font-extrabold text-rose-400">
              <Filter className="h-3 w-3" />
            </span>
          )}
          {FOCUS_CONTROLS.map((btn) => {
            const active = slide12Focus === btn.id;
            return (
              <button
                key={String(btn.id)}
                type="button"
                onClick={() => handleSlide12Focus(btn.id)}
                className={`rounded-lg px-2 py-1 text-[10.5px] font-bold transition ${
                  active
                    ? 'bg-[#DC2626] text-white shadow'
                    : isDark
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200'
                }`}
              >
                {compact ? btn.shortLabel : btn.label}
              </button>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const renderTabBar = (compact?: boolean) => (
    <div className="grid grid-cols-5 gap-1 rounded-xl bg-slate-950/15 p-1">
      <button
        type="button"
        onClick={() => setActiveTab('speech')}
        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11.5px] font-bold transition ${
          activeTab === 'speech'
            ? 'bg-[#E65100] text-white shadow'
            : `${mutedText} hover:text-slate-900 dark:hover:text-white`
        }`}
      >
        <BookOpen className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{compact ? 'Lời nói' : 'Lời thoại'}</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('highlights')}
        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11.5px] font-bold transition ${
          activeTab === 'highlights'
            ? 'bg-[#1C4587] text-white shadow'
            : `${mutedText} hover:text-slate-900 dark:hover:text-white`
        }`}
      >
        <Eye className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{compact ? 'Chi tiết' : 'Chuyên sâu'}</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('paper')}
        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11.5px] font-bold transition ${
          activeTab === 'paper'
            ? 'bg-[#7C3AED] text-white shadow'
            : `${mutedText} hover:text-slate-900 dark:hover:text-white`
        }`}
      >
        <FileText className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{compact ? 'Bài báo' : 'Bài báo gốc'}</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('qa')}
        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11.5px] font-bold transition ${
          activeTab === 'qa'
            ? 'bg-[#0F766E] text-white shadow'
            : `${mutedText} hover:text-slate-900 dark:hover:text-white`
        }`}
      >
        <HelpCircle className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{compact ? 'Q&A' : 'Hỏi đáp'}</span>
      </button>
      <button
        type="button"
        onClick={() => setActiveTab('team')}
        className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1 text-[11.5px] font-bold transition ${
          activeTab === 'team'
            ? 'bg-[#059669] text-white shadow'
            : `${mutedText} hover:text-slate-900 dark:hover:text-white`
        }`}
      >
        <Users className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">{compact ? 'Nhóm' : '3 Thành viên'}</span>
      </button>
    </div>
  );

  return (
    <div className={`flex h-[100dvh] w-screen flex-col overflow-hidden ${shellBg}`}>
      {/* 1. Compact Top Bar */}
      <header className={`shrink-0 border-b px-3 py-1.5 sm:px-5 ${barBg}`}>
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E65100] text-white">
              <Radio className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="hidden truncate text-xs font-extrabold uppercase tracking-wide text-[#FB923C] sm:inline">
                  Điều khiển Slide
                </span>
                <span
                  title={audienceConnected ? 'Đã kết nối màn hình chiếu' : 'Chưa mở màn hình chiếu'}
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10.5px] font-bold sm:px-2 ${
                    audienceConnected
                      ? isDark
                        ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                        : 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : isDark
                        ? 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30'
                        : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      audienceConnected ? 'animate-pulse bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {audienceConnected ? 'Đã kết nối màn hình chiếu' : 'Chưa mở màn hình chiếu'}
                  </span>
                </span>
              </div>
              <div className={`hidden truncate text-[10px] sm:block ${mutedText}`}>
                {PROJECT_META.presentersLine}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setShowPaperModal(true)}
              title="Mở cửa sổ đọc Bài báo gốc & Phân tích chi tiết từng phần (giống bản PDF)"
              className="inline-flex items-center gap-1 rounded-xl bg-[#7C3AED] px-2.5 py-1 text-[11px] font-bold text-white shadow-sm transition hover:bg-violet-700"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Phân tích Bài báo</span>
            </button>

            <button
              type="button"
              onClick={openAudienceScreen}
              title="Mở màn hình chiếu (/)"
              className="inline-flex items-center gap-1 rounded-xl bg-[#1C4587] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#16386e]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Mở màn hình chiếu</span>
            </button>

            <div
              className={`flex items-center gap-1 rounded-xl border px-2 py-1 font-mono text-[11.5px] ${
                isDark ? 'border-slate-700 bg-slate-900/80' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                title="Đồng hồ thuyết trình"
                className="flex items-center gap-1 font-bold"
              >
                <Clock className={`h-3.5 w-3.5 ${timerRunning ? 'text-emerald-400' : 'text-amber-400'}`} />
                <span className={`tabular-nums ${elapsedSec > 900 ? 'text-rose-400' : ''}`}>
                  {fmtTime(elapsedSec)}
                </span>
              </button>
              {elapsedSec > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setElapsedSec(0);
                  }}
                  title="Đặt lại đồng hồ"
                  className="rounded p-0.5 opacity-70 hover:opacity-100"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              )}
            </div>

            <div
              className={`flex items-center rounded-xl border p-0.5 ${
                isDark ? 'border-slate-700 bg-slate-900/80' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <button
                type="button"
                onClick={decreaseFont}
                disabled={Math.round(activeDisplayPx) <= FONT_STEPS[0]}
                aria-label="Giảm cỡ chữ"
                className="rounded-lg px-1.5 py-0.5 text-[11px] font-extrabold transition hover:bg-white/10 disabled:opacity-35"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontMode('auto')}
                title="Đặt lại Auto-Fit vừa khít 1 màn hình"
                className={`rounded px-1.5 font-mono text-[10.5px] font-bold tabular-nums transition ${
                  fontMode === 'auto' ? 'text-emerald-400' : 'text-amber-300 hover:bg-white/10'
                }`}
              >
                {fontMode === 'auto' ? `Auto · ${activeDisplayPx}px` : `${activeDisplayPx}px`}
              </button>
              <button
                type="button"
                onClick={increaseFont}
                disabled={Math.round(activeDisplayPx) >= FONT_STEPS[FONT_STEPS.length - 1]}
                aria-label="Tăng cỡ chữ"
                className="rounded-lg px-1.5 py-0.5 text-[11px] font-extrabold transition hover:bg-white/10 disabled:opacity-35"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Đổi chế độ Sáng / Tối"
              className={`inline-flex items-center gap-1 rounded-xl border px-2 py-1 text-[11.5px] font-bold transition ${
                isDark
                  ? 'border-slate-700 bg-slate-900/80 text-amber-300 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* 2. Single-Screen Workspace */}
      <main className="mx-auto flex w-full max-w-[1560px] flex-1 min-h-0 flex-col overflow-hidden">
        {isDesktop ? (
          <div className="grid h-full min-h-0 flex-1 grid-cols-12 gap-3 px-4 py-2.5">
            <div className="col-span-4 flex h-full min-h-0 flex-col gap-2.5">
              {/* Current Slide Visual Preview */}
              <section className={`flex flex-[1.2] min-h-0 flex-col rounded-2xl border p-2 ${cardCls}`}>
                <div className="mb-1 flex shrink-0 items-center justify-between gap-1.5">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="shrink-0 rounded-md bg-[#E65100] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      HIỆN TẠI · #{String(currentSlide.id).padStart(2, '0')}
                    </span>
                    <span
                      className="truncate rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: script.speakerAccent }}
                    >
                      {script.speakerName}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10.5px] font-bold text-emerald-400">
                    {script.durationLabel}
                  </span>
                </div>

                <div className="flex-1 min-h-0">
                  <SlidePreviewBox
                    slideIndex={currentIndex}
                    isPlaying={isPlaying}
                    slide8Tab={slide8Tab}
                    slide12Focus={slide12Focus}
                  />
                </div>

                {(currentSlide.id === 8 || currentSlide.id === 12) && (
                  <div className="mt-1.5 shrink-0">{renderContextSubControls(false)}</div>
                )}
              </section>

              {/* Next Slide Visual Preview */}
              <section className={`flex flex-1 min-h-0 flex-col rounded-2xl border p-2 ${cardCls}`}>
                <div className="mb-1 flex shrink-0 items-center justify-between gap-1.5">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-sky-400">
                    SLIDE KẾ TIẾP {nextSlide ? `· #${String(nextSlide.id).padStart(2, '0')}` : ''}
                  </span>
                  {nextScript ? (
                    <span className={`truncate text-[10.5px] font-semibold ${mutedText}`}>
                      {nextScript.speakerName} • {nextScript.durationLabel}
                    </span>
                  ) : (
                    <span className="text-[10.5px] font-bold text-emerald-400">Kết thúc</span>
                  )}
                </div>

                {nextSlide ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => goToSlide(currentIndex + 1)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        goToSlide(currentIndex + 1);
                      }
                    }}
                    title="Bấm để chuyển sang slide kế tiếp"
                    className="group relative flex-1 min-h-0 w-full cursor-pointer overflow-hidden rounded-xl transition hover:ring-2 hover:ring-emerald-400/70"
                  >
                    <div className="pointer-events-none h-full w-full">
                      <SlidePreviewBox
                        slideIndex={currentIndex + 1}
                        isPlaying={false}
                        slide8Tab={slide8Tab}
                        slide12Focus={slide12Focus}
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded-lg bg-slate-900/85 px-2 py-0.5 text-[10px] font-bold text-emerald-300 opacity-0 transition group-hover:opacity-100">
                      Chuyển tiếp →
                    </span>
                  </div>
                ) : (
                  <div
                    className={`flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed text-center ${
                      isDark ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-emerald-300 bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    <div className="mt-1 text-xs font-extrabold">Slide cuối — Sẵn sàng Q&amp;A!</div>
                  </div>
                )}
              </section>
            </div>

            <section className={`col-span-8 flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border ${cardCls}`}>
              <div className="shrink-0 space-y-2 border-b border-slate-700/30 px-4 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h1 className="truncate text-base font-extrabold tracking-tight">
                      Slide {String(currentSlide.id).padStart(2, '0')}: {currentSlide.title}
                    </h1>
                    <p className={`truncate text-[11.5px] ${mutedText}`}>{currentSlide.subtitle}</p>
                  </div>

                  {script.micHandoffTo && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-0.5 text-[11.5px] font-extrabold text-amber-300 ring-1 ring-amber-400/40">
                      <Mic className="h-3.5 w-3.5" />
                      <span>Chuyển mic → {script.micHandoffTo}</span>
                    </span>
                  )}
                </div>

                {renderTabBar(false)}
              </div>

              <div
                ref={scrollContainerRef}
                className={`flex-1 min-h-0 px-4 py-3 ${activeTab === 'paper' ? 'flex flex-col overflow-hidden' : 'overflow-y-auto'}`}
              >
                {renderTabBody()}
              </div>
            </section>
          </div>
        ) : (
          <div className="flex h-full min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-2.5 py-1.5">
            <div className="grid h-[100px] shrink-0 grid-cols-2 gap-2">
              <div className={`flex min-h-0 flex-col rounded-xl border p-1 ${cardCls}`}>
                <div className="mb-0.5 flex items-center justify-between text-[9.5px] font-extrabold">
                  <span className="rounded bg-[#E65100] px-1.5 py-0.5 font-mono text-white">
                    HIỆN TẠI #{String(currentSlide.id).padStart(2, '0')}
                  </span>
                  <span className="truncate font-mono text-emerald-400">{script.durationLabel}</span>
                </div>
                <div className="flex-1 min-h-0">
                  <SlidePreviewBox
                    slideIndex={currentIndex}
                    isPlaying={isPlaying}
                    slide8Tab={slide8Tab}
                    slide12Focus={slide12Focus}
                  />
                </div>
              </div>

              <div className={`flex min-h-0 flex-col rounded-xl border p-1 ${cardCls}`}>
                <div className="mb-0.5 flex items-center justify-between text-[9.5px] font-extrabold">
                  <span className="text-sky-400">
                    KẾ TIẾP {nextSlide ? `#${String(nextSlide.id).padStart(2, '0')}` : ''}
                  </span>
                  {nextScript && (
                    <span className={`truncate ${mutedText}`}>{nextScript.speakerName.split(' ').slice(-1)[0]}</span>
                  )}
                </div>
                {nextSlide ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => goToSlide(currentIndex + 1)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        goToSlide(currentIndex + 1);
                      }
                    }}
                    className="flex-1 min-h-0 w-full cursor-pointer overflow-hidden"
                  >
                    <div className="pointer-events-none h-full w-full">
                      <SlidePreviewBox
                        slideIndex={currentIndex + 1}
                        isPlaying={false}
                        slide8Tab={slide8Tab}
                        slide12Focus={slide12Focus}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-emerald-500/30 text-[10.5px] font-bold text-emerald-400">
                    Slide cuối (Q&amp;A)
                  </div>
                )}
              </div>
            </div>

            {(currentSlide.id === 8 || currentSlide.id === 12) && (
              <div className="shrink-0">{renderContextSubControls(true)}</div>
            )}

            <section className={`flex flex-1 min-h-0 flex-col overflow-hidden rounded-2xl border ${cardCls}`}>
              <div className="shrink-0 space-y-1.5 border-b border-slate-700/30 px-2.5 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="truncate rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                    style={{ backgroundColor: script.speakerAccent }}
                  >
                    {script.speakerName}
                  </span>
                  {script.micHandoffTo && (
                    <span className="truncate rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                      Chuyển mic → {script.micHandoffTo.split('(')[0].trim()}
                    </span>
                  )}
                </div>
                {renderTabBar(true)}
              </div>

              <div
                ref={scrollContainerRef}
                className={`flex-1 min-h-0 px-3 py-2 ${activeTab === 'paper' ? 'flex flex-col overflow-hidden' : 'overflow-y-auto'}`}
              >
                {renderTabBody()}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* 3. Always-Visible Bottom Slide Control Dock */}
      <footer className={`shrink-0 border-t px-3 py-1.5 sm:px-5 ${barBg}`}>
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Lùi trang"
            onClick={() => goToSlide(currentIndex - 1)}
            disabled={currentIndex === 0}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition disabled:cursor-not-allowed disabled:opacity-35 sm:px-4 ${
              isDark
                ? 'border border-slate-600 bg-slate-800 text-white hover:bg-slate-700'
                : 'border border-slate-300 bg-white text-[#1B365D] hover:bg-slate-50'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Lùi trang</span>
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-2">
            <div className="hidden items-center gap-1 overflow-x-auto md:flex">
              {SLIDES.map((s, idx) => {
                const sc = PRESENTER_SCRIPTS[s.id];
                const active = idx === currentIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    title={`Slide ${s.id}: ${s.title} (${sc.speakerName})`}
                    className={`flex h-7 w-8 shrink-0 flex-col items-center justify-center rounded-lg border font-mono text-[10.5px] font-extrabold transition ${
                      active
                        ? 'border-[#FB923C] bg-[#E65100] text-white shadow'
                        : isDark
                          ? 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <span>{String(s.id).padStart(2, '0')}</span>
                    <span
                      className="mt-0.5 h-0.5 w-3.5 rounded-full"
                      style={{ backgroundColor: active ? '#FFFFFF' : sc.speakerAccent }}
                    />
                  </button>
                );
              })}
            </div>

            {currentSlide.hasRemotion && (
              <button
                type="button"
                onClick={togglePlay}
                title="Play/Pause hoạt ảnh"
                className={`hidden shrink-0 items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition xl:inline-flex ${
                  isPlaying
                    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40'
                    : isDark
                      ? 'bg-slate-800 text-slate-300 ring-1 ring-slate-600'
                      : 'bg-slate-100 text-slate-700 ring-1 ring-slate-300'
                }`}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Đang chạy' : 'Tạm dừng'}</span>
              </button>
            )}

            <div className="rounded-xl bg-[#E65100] px-3 py-1.5 font-mono text-xs font-extrabold text-white md:hidden">
              {String(currentSlide.id).padStart(2, '0')} / {SLIDES.length}
            </div>
          </div>

          <button
            type="button"
            aria-label="Tiếp trang"
            onClick={() => goToSlide(currentIndex + 1)}
            disabled={currentIndex === SLIDES.length - 1}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#059669] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-35 sm:px-4"
          >
            <span>Tiếp trang</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>

      {/* Full-Screen Paper & Side-by-Side Analysis Studio Modal */}
      {showPaperModal && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-950/75 p-3 backdrop-blur-md sm:p-5">
          <div
            className={`mx-auto flex h-full w-full max-w-[1520px] flex-col overflow-hidden rounded-2xl border p-3.5 shadow-2xl sm:p-4 ${
              isDark ? 'border-slate-700 bg-[#0B1224] text-slate-100' : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="mb-2.5 flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/70 pb-2.5 dark:border-slate-700/60">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED] text-white">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold sm:text-base">
                    Tài liệu Gốc &amp; Phân tích Giải thích Chi tiết Song song (Kumar &amp; Singh, BDMA 2019)
                  </h2>
                  <p className={`text-[11.5px] ${mutedText}`}>
                    Đối chiếu trực tiếp văn bản tiếng Anh, hình vẽ/bảng biểu gốc bên trái với phần dịch nghĩa, mổ xẻ kỹ thuật &amp; phản biện bên phải
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPaperModal(false)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
                <span>Đóng</span>
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-hidden">
              <PaperAnalysisPanel
                currentSlideId={currentSlide.id}
                isDark={isDark}
                onJumpToSlide={(idx) => {
                  goToSlide(idx);
                }}
                isExpandedModal
                onToggleExpand={() => setShowPaperModal(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
