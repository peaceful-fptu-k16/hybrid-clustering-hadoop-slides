import React from 'react';
import { AlertOctagon, ArrowRight, CheckCircle2, Filter, Layers, TableProperties } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const OFFSET_ERRORS = [
  { attr: 'Attr 2 · USAF Station', pos: '5–10', paperLen: '5', realLen: '6', cause: 'Trừ nhầm 10 − 5 = 5' },
  { attr: 'Attr 3 · WBAN Station', pos: '11–15', paperLen: '4', realLen: '5', cause: 'Trừ nhầm 15 − 11 = 4' },
  { attr: 'Attr 4 · Obs Date ★', pos: '16–23', paperLen: '7', realLen: '8', cause: 'YYYYMMDD luôn 8 ký tự' },
  { attr: 'Attr 7 · Latitude', pos: '29–34', paperLen: '5', realLen: '6', cause: '+62900 gồm dấu + 5 số' },
  { attr: 'Attr 8 · Longitude', pos: '35–41', paperLen: '6', realLen: '7', cause: '+027667 gồm dấu + 6 số' },
  { attr: 'Attr 9 · Report Type', pos: '42–46', paperLen: '6', realLen: '5', cause: '46 − 42 + 1 = 5 (FM-12)' },
];

export const Slide07DataTable1Audit: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 5 Cols: Forensic KPIs + 30 → 3 Funnel */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          {/* 3 Compact Forensic KPI Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <SpotlightCard accent="crimson" className="p-3.5" delay={0.05}>
              <div className="font-mono text-[10px] font-bold uppercase text-rose-300">Đếm sai</div>
              <div className="mt-1 font-mono text-[22px] font-extrabold text-white">
                32 ↔ 30
              </div>
              <div className="mt-1 text-[11px] leading-tight text-slate-300">
                Bài ghi 32 nhưng bảng chỉ có 30 dòng
              </div>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3.5" delay={0.1}>
              <div className="font-mono text-[10px] font-bold uppercase text-amber-300">Nhảy cóc</div>
              <div className="mt-1 font-mono text-[22px] font-extrabold text-white">71–75</div>
              <div className="mt-1 text-[11px] leading-tight text-slate-300">
                Bỏ sót Ceiling height (5 bytes)
              </div>
            </SpotlightCard>

            <SpotlightCard accent="ember" className="p-3.5" delay={0.15}>
              <div className="font-mono text-[10px] font-bold uppercase text-orange-300">Sai Offset</div>
              <div className="mt-1 font-mono text-[22px] font-extrabold text-white">
                <AnimatedNumber value={6} /> lỗi
              </div>
              <div className="mt-1 text-[11px] leading-tight text-slate-300">
                Quên cộng 1 công thức end − start + 1
              </div>
            </SpotlightCard>
          </div>

          {/* 30 → 3 Mapper Selection Funnel */}
          <SpotlightCard accent="cyan" className="flex-1 p-4" delay={0.2}>
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                  <Filter className="h-4 w-4" />
                  <span>Phễu Dữ liệu Thực tế của Mapper</span>
                </div>
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-200">
                  30 → 3 trường
                </span>
              </div>

              <div className="my-2 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5">
                <div className="text-center">
                  <div className="font-mono text-[18px] font-extrabold text-slate-300">30</div>
                  <div className="text-[10.5px] text-slate-400">Thuộc tính bảng</div>
                </div>
                <ArrowRight className="h-5 w-5 text-cyan-400" />
                <div className="flex gap-1.5">
                  {[
                    { code: 'Attr 4', name: 'Date (16–23)' },
                    { code: 'Attr 25', name: 'Temp (88–92)' },
                    { code: 'Attr 26', name: 'Qual (93)' },
                  ].map((f) => (
                    <div key={f.code} className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2 py-1 text-center">
                      <div className="font-mono text-[10.5px] font-extrabold text-cyan-200">{f.code}</div>
                      <div className="text-[10px] text-slate-200">{f.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-[12px] text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>27 thuộc tính còn lại không được dùng trong bất kỳ pha MapReduce nào.</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Summary Strip */}
          <div className="glass-panel flex items-center justify-between px-4 py-2.5 text-[12px]">
            <span className="flex items-center gap-2 font-semibold text-slate-200">
              <Layers className="h-4 w-4 text-orange-400" />
              Kiểm chứng: Vị trí 13–17 &amp; 18–30 khớp độ dài chuẩn NCDC.
            </span>
          </div>
        </div>

        {/* Right 7 Cols: Dark Forensic Diff Table */}
        <SpotlightCard accent="slate" className="col-span-7 flex flex-col justify-between p-5" delay={0.12}>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-extrabold uppercase tracking-wider text-rose-300">
                <AlertOctagon className="h-4 w-4" />
                <span>Bảng Đối chứng 6 Lỗi Độ dài Offset (Table 1, tr. 243)</span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] font-bold text-slate-300">
                <TableProperties className="h-3.5 w-3.5 text-cyan-300" />
                end − start + 1
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#060B18]">
              <table className="w-full border-collapse text-[12.5px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.05] text-left font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    <th className="px-3.5 py-2.5">Thuộc tính</th>
                    <th className="px-3 py-2.5">Vị trí</th>
                    <th className="px-3 py-2.5 text-center">Báo ghi</th>
                    <th className="px-3 py-2.5 text-center">Thực tế</th>
                    <th className="px-3.5 py-2.5">Nguyên nhân kiểm toán</th>
                  </tr>
                </thead>
                <tbody>
                  {OFFSET_ERRORS.map((e) => (
                    <tr key={e.attr} className="border-t border-white/10 transition hover:bg-white/[0.03]">
                      <td className="px-3.5 py-2.5 font-semibold text-white">{e.attr}</td>
                      <td className="px-3 py-2.5 font-mono text-cyan-300">{e.pos}</td>
                      <td className="px-3 py-2.5 text-center font-mono font-bold text-rose-400 line-through">
                        {e.paperLen}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="inline-block rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono font-extrabold text-emerald-300 ring-1 ring-emerald-400/35">
                          {e.realLen}
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 text-[12px] text-slate-300">{e.cause}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-2.5 text-[12px] font-medium text-rose-200">
            <strong>Hệ quả lập trình:</strong> Nếu cắt substring theo độ dài sai trong bảng (vd. Attr 4 = 7 ký tự), Mapper sẽ cắt mất chữ số cuối ngày tháng (<code>1907010</code> thay vì <code>19070101</code>).
          </div>
        </SpotlightCard>
      </div>
    </SlideChrome>
  );
};
