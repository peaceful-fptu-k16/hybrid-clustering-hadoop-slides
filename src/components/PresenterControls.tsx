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
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-orange-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Floating Obsidian Glass Dock */}
      <div className="fixed bottom-3 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#080E1E]/85 px-3 py-1.5 text-slate-100 opacity-85 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-opacity duration-200 hover:opacity-100">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentIndex === 0}
          title="Slide trước (←)"
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggleGrid}
          title="Mở lưới tất cả slide (G)"
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tracking-wide transition hover:bg-white/10"
        >
          <LayoutGrid className="h-3.5 w-3.5 text-cyan-400" />
          <span className="tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {slides.length}
          </span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={currentIndex === slides.length - 1}
          title="Slide tiếp theo (→ / Space)"
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="mx-1 h-4 w-px bg-white/12" />

        {currentSlide.hasRemotion && (
          <button
            type="button"
            onClick={onTogglePlay}
            title="Play/Pause hoạt ảnh Remotion (P)"
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
              isPlaying
                ? 'bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/40'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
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
              ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
              : 'text-slate-200 hover:bg-white/10'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Ghi chú</span>
        </button>

        <button
          type="button"
          onClick={onOpenPresenter}
          title="Mở màn hình điều khiển & đọc kịch bản 14 slide (/presenter)"
          className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30"
        >
          <Radio className="h-3.5 w-3.5 text-emerald-400" />
          <span>Điều khiển</span>
        </button>

        {showTimer && (
          <div className="flex items-center gap-1 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-xs ring-1 ring-white/10">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              title="Bắt đầu / Dừng đồng hồ thuyết trình (~15 phút)"
              className="flex items-center gap-1 hover:text-orange-300"
            >
              <Clock className={`h-3.5 w-3.5 ${timerRunning ? 'text-emerald-400' : 'text-slate-300'}`} />
              <span className={`tabular-nums ${elapsedSec > 900 ? 'font-bold text-rose-400' : ''}`}>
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
                className="ml-0.5 text-slate-400 hover:text-white"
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
          className="hidden h-8 w-8 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 sm:flex"
        >
          <Clock className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Toàn màn hình (F)"
          className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/10"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Obsidian Speaker Notes Drawer */}
      {showNotes && (
        <aside className="fixed bottom-16 right-5 z-50 w-[440px] max-w-[92vw] rounded-2xl border border-white/15 bg-[#080F20]/95 p-4 text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-orange-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Ghi chú • Slide {currentSlide.id}/{slides.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/25">
                ~{currentSlide.durationSec}s
              </span>
              <button
                type="button"
                onClick={onToggleNotes}
                className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-200">{currentSlide.speakerNotes}</p>
        </aside>
      )}

      {/* Obsidian Telemetry Grid Overview Modal */}
      {showGrid && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#03060C]/92 p-6 backdrop-blur-xl">
          <div className="mx-auto mb-5 flex w-full max-w-6xl items-center justify-between text-white">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight text-white">
                Tổng quan {slides.length} Slide Phân tích Bài báo
              </h2>
              <p className="text-xs text-slate-400">
                Nhấp vào slide bất kỳ để chuyển nhanh trong lúc thảo luận Q&amp;A (nhấn G hoặc Esc để đóng)
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleGrid}
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20"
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
                      ? 'border-cyan-400/60 bg-[#0D1A35] ring-2 ring-cyan-400/35'
                      : 'border-white/10 bg-[#091022]/90 hover:border-white/25 hover:bg-[#0F1933]'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-200">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: palette.accent, boxShadow: `0 0 8px ${palette.accent}` }}
                        />
                        #{String(s.id).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">~{s.durationSec}s</span>
                    </div>
                    <div className="font-mono text-[10.5px] font-semibold uppercase tracking-wide text-slate-400">
                      {s.section}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold leading-snug text-white group-hover:text-cyan-200">
                      {s.title}
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] text-slate-400">{s.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
