import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  Columns2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Layers,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { PAPER_ANALYSIS_SECTIONS } from '../data/paperAnalysisSections';

type DocViewMode = 'side-by-side' | 'orig-pdf' | 'analysis-pdf';

interface PaperAnalysisPanelProps {
  currentSlideId: number;
  isDark: boolean;
  onJumpToSlide?: (slideIndex: number) => void;
  isExpandedModal?: boolean;
  onToggleExpand?: () => void;
}

export const PaperAnalysisPanel: React.FC<PaperAnalysisPanelProps> = ({
  currentSlideId,
  isDark,
  onJumpToSlide,
  isExpandedModal = false,
  onToggleExpand,
}) => {
  const [viewMode, setViewMode] = useState<DocViewMode>('side-by-side');
  const [showAllSections, setShowAllSections] = useState<boolean>(false);
  const [manualSlideId, setManualSlideId] = useState<number | null>(null);

  const activeSectionId = manualSlideId ?? currentSlideId;

  const activeSection = useMemo(
    () =>
      PAPER_ANALYSIS_SECTIONS.find((s) => s.slideId === activeSectionId) ??
      PAPER_ANALYSIS_SECTIONS[0],
    [activeSectionId]
  );

  const visibleSections = useMemo(
    () => (showAllSections ? PAPER_ANALYSIS_SECTIONS : [activeSection]),
    [showAllSections, activeSection]
  );

  const toolbarCls = isDark
    ? 'border-slate-700 bg-slate-900/90 text-slate-100'
    : 'border-slate-200 bg-slate-50 text-slate-800';

  return (
    <div className="flex h-full min-h-0 flex-col gap-2.5">
      {/* Top Mode & Sync Control Strip */}
      <div className={`shrink-0 space-y-2 rounded-xl border p-2.5 ${toolbarCls}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* 3 View Modes */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-950/10 p-1">
            <button
              type="button"
              onClick={() => setViewMode('side-by-side')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-extrabold transition ${
                viewMode === 'side-by-side'
                  ? 'bg-[#7C3AED] text-white shadow-sm'
                  : 'opacity-80 hover:opacity-100'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Song song (Bản gốc ↔ Giải thích)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('orig-pdf')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-extrabold transition ${
                viewMode === 'orig-pdf'
                  ? 'bg-[#0284C7] text-white shadow-sm'
                  : 'opacity-80 hover:opacity-100'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>PDF Bài báo gốc (tr. 240–247)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('analysis-pdf')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-extrabold transition ${
                viewMode === 'analysis-pdf'
                  ? 'bg-[#059669] text-white shadow-sm'
                  : 'opacity-80 hover:opacity-100'
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>PDF Phân tích (14 trang)</span>
            </button>
          </div>

          {/* Right Controls: Sync Mode + Expand */}
          <div className="flex items-center gap-1.5">
            {viewMode === 'side-by-side' && (
              <button
                type="button"
                onClick={() => {
                  setShowAllSections((v) => !v);
                  setManualSlideId(null);
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  showAllSections
                    ? 'bg-orange-600 text-white'
                    : isDark
                      ? 'bg-slate-800 text-sky-300 hover:bg-slate-700'
                      : 'bg-white text-sky-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{showAllSections ? 'Đang xem cả 14 mục' : `Theo Slide #${String(activeSection.slideId).padStart(2, '0')}`}</span>
              </button>
            )}

            {onToggleExpand && (
              <button
                type="button"
                onClick={onToggleExpand}
                title={isExpandedModal ? 'Thu gọn' : 'Mở rộng toàn màn hình đọc tài liệu'}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  isDark
                    ? 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                    : 'bg-white text-slate-800 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {isExpandedModal ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Thu gọn</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Mở rộng</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Quick 14-Section Pill Selector */}
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 shrink-0 font-mono text-[10.5px] font-bold opacity-70">Mục:</span>
          {PAPER_ANALYSIS_SECTIONS.map((sec) => {
            const isSelected = !showAllSections && sec.slideId === activeSection.slideId;
            const isCurrentSlide = sec.slideId === currentSlideId;
            return (
              <button
                key={sec.slideId}
                type="button"
                onClick={() => {
                  setShowAllSections(false);
                  setManualSlideId(sec.slideId === currentSlideId ? null : sec.slideId);
                }}
                title={`${sec.title} (${sec.pageRef})`}
                className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-extrabold transition ${
                  isSelected
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : isCurrentSlide
                      ? 'bg-orange-500/20 text-orange-600 ring-1 ring-orange-400/50 dark:text-orange-300'
                      : isDark
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                #{String(sec.slideId).padStart(2, '0')}
              </button>
            );
          })}

          {manualSlideId !== null && manualSlideId !== currentSlideId && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setManualSlideId(null)}
                className="shrink-0 rounded-md bg-emerald-600 px-2 py-0.5 text-[10.5px] font-bold text-white hover:bg-emerald-700"
              >
                Khớp lại Slide #{String(currentSlideId).padStart(2, '0')}
              </button>

              {onJumpToSlide && (
                <button
                  type="button"
                  onClick={() => {
                    onJumpToSlide(manualSlideId - 1);
                    setManualSlideId(null);
                  }}
                  className="shrink-0 rounded-md bg-sky-600 px-2 py-0.5 text-[10.5px] font-bold text-white hover:bg-sky-700"
                >
                  Chiếu Slide #{String(manualSlideId).padStart(2, '0')} →
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      {viewMode === 'side-by-side' && (
        <div className="paper-doc-scope flex-1 min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3.5 shadow-inner">
          {visibleSections.map((sec) => (
            <article key={sec.slideId} className="mb-6 last:mb-0">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100 px-3 py-1.5 text-xs">
                <div className="flex items-center gap-2 font-extrabold text-slate-800">
                  <BookOpenCheck className="h-4 w-4 text-[#7C3AED]" />
                  <span>
                    Slide #{String(sec.slideId).padStart(2, '0')} — {sec.title}
                  </span>
                </div>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">
                  {sec.pageRef} · PDF gốc tr.{sec.origPdfPage}
                </span>
              </div>
              <div dangerouslySetInnerHTML={{ __html: sec.html }} />
            </article>
          ))}
        </div>
      )}

      {viewMode === 'orig-pdf' && (
        <div className="flex flex-1 min-h-[420px] flex-col gap-2">
          <div className="flex items-center justify-between rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs text-sky-900">
            <span className="font-bold">
              Bản gốc bài báo Kumar &amp; Singh (BDMA 2019) — Đang mở Trang {activeSection.origPdfPage}/8 ({activeSection.pageRef})
            </span>
            <a
              href={`/docs/original-paper-bdma-2019.pdf#page=${activeSection.origPdfPage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 font-bold text-white hover:bg-sky-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Mở tab mới / Tải PDF</span>
            </a>
          </div>
          <iframe
            key={`orig-${activeSection.origPdfPage}`}
            title="Original Paper PDF"
            src={`/docs/original-paper-bdma-2019.pdf#page=${activeSection.origPdfPage}`}
            className="w-full flex-1 rounded-xl border border-slate-300 bg-white"
          />
        </div>
      )}

      {viewMode === 'analysis-pdf' && (
        <div className="flex flex-1 min-h-[420px] flex-col gap-2">
          <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs text-emerald-900">
            <span className="font-bold">
              Bản PDF Phân tích Song song 14 trang — Đang mở Trang {activeSection.analysisPdfPage}/14
            </span>
            <a
              href={`/docs/phan-tich-chi-tiet-bdma-2019.pdf#page=${activeSection.analysisPdfPage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 font-bold text-white hover:bg-emerald-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Mở tab mới / Tải PDF</span>
            </a>
          </div>
          <iframe
            key={`ana-${activeSection.analysisPdfPage}`}
            title="Side-by-Side Analysis PDF"
            src={`/docs/phan-tich-chi-tiet-bdma-2019.pdf#page=${activeSection.analysisPdfPage}`}
            className="w-full flex-1 rounded-xl border border-slate-300 bg-white"
          />
        </div>
      )}
    </div>
  );
};
