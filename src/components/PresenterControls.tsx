import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Radio,
  RotateCcw,
  X,
} from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { getThemePalette } from './AmbientBackdrop';

interface PresenterControlsProps {
  slides: SlideMeta[];
  currentIndex: number;
  onSelectSlide: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  onOpenPresenter: () => void;
}

export const PresenterControls: React.FC<PresenterControlsProps> = ({
  slides,
  currentIndex,
  onSelectSlide,
  onPrev,
  onNext,
  isPlaying,
  onTogglePlay,
  showNotes,
  onToggleNotes,
  showGrid,
  onToggleGrid,
  onOpenPresenter,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [showTimer, setShowTimer] = useState(true);

  const currentSlide = slides[currentIndex];
  const progressPct = ((currentIndex + 1) / slides.length) * 100;

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  };

  const fmtTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <>
      {/* Top Progress Hairline */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-slate-900/5">
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-orange-500 to-emerald-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Floating Porcelain Frosted Dock */}
      <div className="fixed bottom-3 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-900/10 bg-white/90 px-3 py-1.5 text-slate-800 opacity-90 shadow-[0_14px_38px_rgba(15,23,42,0.13)] backdrop-blur-xl transition-opacity duration-200 hover:opacity-100">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          title="Slide trước (←)"
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-slate-900/5 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggleGrid}
          title="Mở lưới tất cả slide (G)"
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tracking-wide transition hover:bg-slate-900/5"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-sky-600" />
          <span className="tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {slides.length}
          </span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === slides.length - 1}
          title="Slide tiếp theo (→ / Space)"
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-slate-900/5 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-slate-200" />

        {currentSlide.hasRemotion && (
          <button
            type="button"
            onClick={onTogglePlay}
            title="Play/Pause mô phỏng (P)"
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
              isPlaying
                ? 'bg-orange-50 text-orange-700 ring-1 ring-orange-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'Đang chạy' : 'Tạm dừng'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleNotes}
          title="Ghi chú thuyết trình (N)"
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
            showNotes
              ? 'bg-sky-50 text-sky-700 ring-1 ring-sky-200'
              : 'text-slate-700 hover:bg-slate-900/5'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Ghi chú</span>
        </button>

        <button
          type="button"
          onClick={onOpenPresenter}
          title="Mở màn hình điều khiển & đọc kịch bản 14 slide (/presenter)"
          className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-100"
        >
          <Radio className="h-3.5 w-3.5 text-emerald-600" />
          <span>Điều khiển</span>
        </button>

        {showTimer && (
          <div className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs ring-1 ring-slate-200">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              title="Bắt đầu / Dừng đồng hồ thuyết trình"
              className="flex items-center gap-1 hover:text-orange-600"
            >
              <Clock className={`h-3.5 w-3.5 ${timerRunning ? 'text-emerald-600' : 'text-slate-500'}`} />
              <span className={`tabular-nums ${elapsedSec > 900 ? 'font-bold text-rose-600' : 'text-slate-700'}`}>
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
                className="ml-0.5 text-slate-400 hover:text-slate-800"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowTimer((t) => !t)}
          title="Ẩn/Hiện đồng hồ"
          className="hidden h-8 w-8 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-900/5 sm:flex"
        >
          <Clock className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Toàn màn hình (F)"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-900/5"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Light Porcelain Speaker Notes Drawer */}
      {showNotes && (
        <aside className="fixed bottom-16 right-5 z-50 w-[440px] max-w-[92vw] rounded-2xl border border-slate-200 bg-white/95 p-4 text-slate-800 shadow-[0_20px_55px_rgba(15,23,42,0.16)] backdrop-blur-xl">
          <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-orange-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
                Ghi chú • Slide {currentSlide.id}/{slides.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
                ~{currentSlide.durationSec}s
              </span>
              <button
                type="button"
                onClick={onToggleNotes}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-700">{currentSlide.speakerNotes}</p>
        </aside>
      )}

      {/* Light Porcelain Grid Overview Modal */}
      {showGrid && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#F1F5F9]/95 p-6 backdrop-blur-xl">
          <div className="mx-auto mb-5 flex w-full max-w-6xl items-center justify-between text-slate-900">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                Tổng quan {slides.length} Slide Phân tích Bài báo
              </h2>
              <p className="text-xs text-slate-600">
                Nhấp vào slide bất kỳ để chuyển nhanh trong lúc thảo luận Q&amp;A (nhấn G hoặc Esc để đóng)
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleGrid}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <X className="h-4 w-4" />
              Đóng
            </button>
          </div>

          <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-2 gap-3.5 overflow-y-auto pb-8 md:grid-cols-3 lg:grid-cols-4">
            {slides.map((s, idx) => {
              const active = idx === currentIndex;
              const palette = getThemePalette(s.theme);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(idx);
                    onToggleGrid();
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-sky-500 bg-white ring-2 ring-sky-400/40 shadow-md'
                      : 'border-slate-200 bg-white/90 hover:border-slate-300 hover:bg-white shadow-sm'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: palette.accent }}
                        />
                        #{String(s.id).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">~{s.durationSec}s</span>
                    </div>
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">
                      {s.section}
                    </div>
                    <div className="mt-1 font-display text-balance-vi text-sm font-bold leading-snug text-slate-900 group-hover:text-sky-700">
                      {s.title}
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-pretty-vi text-[11px] text-slate-600">{s.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
