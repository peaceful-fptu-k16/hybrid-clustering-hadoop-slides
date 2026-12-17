import React from 'react';
import { AlertOctagon, ArrowRight, CheckCircle2, Ruler, TableProperties } from 'lucide-react';
import { SlideMeta } from '../data/deckData';
import { SlideChrome } from '../components/SlideChrome';
import { AnimatedNumber } from '../components/MotionPrimitives';
import { SpotlightCard } from '../components/SpotlightCard';

interface Props {
  slide: SlideMeta;
  totalSlides: number;
}

const DATE_CELLS = [
  { pos: 16, ch: '1' },
  { pos: 17, ch: '9' },
  { pos: 18, ch: '0' },
  { pos: 19, ch: '7' },
  { pos: 20, ch: '0' },
  { pos: 21, ch: '1' },
  { pos: 22, ch: '0' },
  { pos: 23, ch: '1', lost: true },
];

const OFFSET_ERRORS = [
  { attr: 'Attr 2 · Mã trạm USAF', pos: '5–10', paperLen: '5', realLen: '6', cause: 'Lấy 10 − 5 = 5 (quên + 1)' },
  { attr: 'Attr 3 · Mã trạm WBAN', pos: '11–15', paperLen: '4', realLen: '5', cause: 'Lấy 15 − 11 = 4 (quên + 1)' },
  { attr: 'Attr 4 · Ngày đo ★', pos: '16–23', paperLen: '7', realLen: '8', cause: 'YYYYMMDD phải đủ 8 chữ số' },
  { attr: 'Attr 7 · Vĩ độ (Lat)', pos: '29–34', paperLen: '5', realLen: '6', cause: '+62900 gồm dấu + 5 chữ số' },
  { attr: 'Attr 8 · Kinh độ (Lon)', pos: '35–41', paperLen: '6', realLen: '7', cause: '+027667 gồm dấu + 6 chữ số' },
  { attr: 'Attr 9 · Loại báo cáo', pos: '42–46', paperLen: '6', realLen: '5', cause: '46 − 42 + 1 = 5 ("FM-12")' },
];

export const Slide07DataTable1Audit: React.FC<Props> = ({ slide, totalSlides }) => {
  return (
    <SlideChrome slide={slide} totalSlides={totalSlides}>
      <div className="grid h-full grid-cols-12 gap-5">
        {/* Left 5 Cols: Visual 8-Box Character Ruler + 3 Forensic KPIs + 30→3 Funnel */}
        <div className="col-span-5 flex h-full flex-col justify-between gap-3">
          {/* Visual Proof Ruler explaining "Why end - start + 1?" in 2 seconds */}
          <SpotlightCard accent="ember" className="p-3.5" delay={0.04}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-extrabold uppercase text-orange-800">
                <Ruler className="h-3.5 w-3.5 text-orange-600" />
                Minh họa trực quan lỗi đếm ô (Attr 4: Ngày)
              </span>
              <span className="font-mono text-[10px] font-bold text-rose-700">23 − 16 = 7 (Thiếu!)</span>
            </div>

            <div className="mt-2 grid grid-cols-8 gap-1">
              {DATE_CELLS.map((c) => (
                <div
                  key={c.pos}
                  className={`keycap-3d flex flex-col items-center rounded-lg border py-1 ${
                    c.lost
                      ? 'border-rose-400 border-b-rose-600 bg-rose-50 text-rose-700'
                      : 'border-sky-300 border-b-sky-500 bg-white text-slate-900'
                  }`}
                >
                  <span className="font-mono text-[9px] font-bold text-slate-400">ô {c.pos}</span>
                  <span className="font-mono text-[14px] font-extrabold">{c.ch}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11.5px] leading-snug text-slate-700">
              Từ ô 16 đến 23 có <strong>8 chữ số</strong> (<code>19070101</code>). Bài báo ghi độ dài = <strong>7</strong> sẽ làm cắt mất chữ số <strong className="text-rose-700">1</strong> cuối cùng!
            </p>
          </SpotlightCard>

          {/* 3 Compact 2.5D KPI Blocks */}
          <div className="grid grid-cols-3 gap-2.5">
            <SpotlightCard accent="crimson" className="p-3" delay={0.09}>
              <div className="font-mono text-[10px] font-extrabold uppercase text-rose-700">Lệch số lượng</div>
              <div className="mt-1 font-mono text-[20px] font-extrabold text-slate-900">32 ↔ 30</div>
              <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                Lời viết 32 nhưng bảng chỉ in 30 dòng
              </div>
            </SpotlightCard>

            <SpotlightCard accent="amber" className="p-3" delay={0.13}>
              <div className="font-mono text-[10px] font-extrabold uppercase text-amber-800">Bỏ quên 5 ô</div>
              <div className="mt-1 font-mono text-[20px] font-extrabold text-slate-900">71–75</div>
              <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                Nhảy từ ô 70 sang 76 (sót trần mây)
              </div>
            </SpotlightCard>

            <SpotlightCard accent="slate" className="p-3" delay={0.17}>
              <div className="font-mono text-[10px] font-extrabold uppercase text-slate-700">Sai độ dài</div>
              <div className="mt-1 font-mono text-[20px] font-extrabold text-orange-600">
                <AnimatedNumber value={6} /> dòng
              </div>
              <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                Tính nhầm công thức cuối − đầu + 1
              </div>
            </SpotlightCard>
          </div>

          {/* 30 → 3 Funnel */}
          <SpotlightCard accent="cyan" className="flex-1 p-3.5" delay={0.21}>
            <div className="flex h-full flex-col justify-center">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-extrabold uppercase text-sky-800">
                  Thực tế Code chỉ dùng 3 / 30 trường
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2">
                <span className="font-mono text-xs font-extrabold text-slate-600">30 cột</span>
                <ArrowRight className="h-4 w-4 text-sky-600" />
                <div className="flex gap-1.5 font-mono text-[10.5px] font-extrabold">
                  <span className="rounded-md bg-violet-100 px-2 py-0.5 text-violet-800">Ngày (#4)</span>
                  <span className="rounded-md bg-orange-100 px-2 py-0.5 text-orange-800">Nhiệt độ (#25)</span>
                  <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-800">Mã lọc (#26)</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Right 7 Cols: 2.5D Forensic Diff Table */}
        <SpotlightCard accent="slate" className="col-span-7 flex flex-col justify-between p-5" delay={0.1}>
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11.5px] font-extrabold uppercase tracking-wider text-rose-700">
                <AlertOctagon className="h-4 w-4" />
                <span>6 Dòng Sai Độ Dài Ký Tự Trong Table 1 (Trang 243)</span>
              </div>
              <span className="keycap-3d inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 border-b-slate-400 bg-white px-2.5 py-1 font-mono text-[11px] font-extrabold text-slate-800">
                <TableProperties className="h-3.5 w-3.5 text-sky-600" />
                Đúng = Cuối − Đầu + 1
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm">
              <table className="w-full border-collapse text-[12.5px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100 text-left font-mono text-[11px] uppercase tracking-wider text-slate-700">
                    <th className="px-3.5 py-2.5">Thuộc tính</th>
                    <th className="px-3 py-2.5">Vị trí ô</th>
                    <th className="px-3 py-2.5 text-center">Báo in sai</th>
                    <th className="px-3 py-2.5 text-center">Độ dài đúng</th>
                    <th className="px-3.5 py-2.5">Giải thích dễ hiểu</th>
                  </tr>
                </thead>
                <tbody>
                  {OFFSET_ERRORS.map((e) => (
                    <tr key={e.attr} className="border-t border-slate-100 transition hover:bg-slate-50">
                      <td className="px-3.5 py-2.5 font-bold text-slate-900">{e.attr}</td>
                      <td className="px-3 py-2.5 font-mono font-bold text-sky-700">{e.pos}</td>
                      <td className="px-3 py-2.5 text-center font-mono font-extrabold text-rose-600 line-through">
                        {e.paperLen}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="inline-block rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono font-extrabold text-emerald-800">
                          {e.realLen}
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 text-[12px] text-slate-700">{e.cause}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[12px] font-medium text-emerald-950">
            <strong>Điểm công tâm:</strong> Các trường từ số 13–30 (trong đó có Nhiệt độ <code>88–92 = 5 ô</code> và Quality <code>93 = 1 ô</code>) đều được bài báo tính đúng độ dài.
          </div>
        </SpotlightCard>
      </div>
    </SlideChrome>
  );
};
