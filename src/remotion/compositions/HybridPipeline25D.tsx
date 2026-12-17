import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const NODES = [
  { step: 'B1', title: 'Đọc tệp NCDC', desc: 'Nạp qua Java Buffer', metric: '1.095 dòng', col: '#0284C7', bg: '#F0F9FF', x: 20, startF: 0 },
  { step: 'B2', title: 'Chạy k-means', desc: 'Gom nhanh đợt đầu', metric: 'Được 5 tháng', col: '#0284C7', bg: '#F0F9FF', x: 212, startF: 45 },
  { step: 'B3', title: 'Đủ cụm chưa?', desc: 'Kiểm tra độ bao phủ', metric: 'Thiếu 7 tháng!', col: '#7C3AED', bg: '#F5F3FF', x: 404, startF: 90, isGate: true },
  { step: 'B4', title: 'Hierarchical', desc: 'Gom tiếp phần còn lại', metric: 'Được 8 tháng', col: '#059669', bg: '#ECFDF5', x: 596, startF: 135 },
  { step: 'B5', title: 'Lọc HashMap', desc: 'Xóa Tháng 02 bị lặp', metric: 'Trừ −84 dòng', col: '#EA580C', bg: '#FFF7ED', x: 788, startF: 180, warn: true },
  { step: 'B6', title: 'Kết quả Lai', desc: 'Gộp đủ cả năm 1907', metric: '12 tháng · 11s', col: '#059669', bg: '#ECFDF5', x: 980, startF: 220 },
];

export const HybridPipeline25D: React.FC = () => {
  const frame = useCurrentFrame();

  const skipBridge = interpolate(frame, [105, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 355" width="100%" height="100%">
        <text x="22" y="30" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Sơ đồ 2.5D Thuật Toán Lai 6 Bước: Cách Kết Hợp k-means + Hierarchical + HashMap
        </text>
        <rect x="852" y="11" width="306" height="28" rx="14" fill="#FFFBEB" stroke="#FCD34D" />
        <text x="1005" y="29" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="800">
          Chạy nối tiếp 2 thuật toán → Tổng thời gian 11 giây
        </text>

        {/* Overhead 2.5D Skip-Pass Bridge (from B2 over B3 to B4) */}
        <g opacity={skipBridge}>
          <path
            d="M 300 84 C 360 36, 620 36, 684 84"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.8"
            strokeDasharray="7 5"
          />
          <rect x="390" y="38" width="212" height="24" rx="12" fill="#7C3AED" />
          <text x="496" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
            Bỏ qua các lượt k-means đã gom
          </text>
        </g>

        {/* Extruded 2.5D Pipe Rail */}
        <rect x="90" y="170" width="990" height="14" rx="7" fill="#E2E8F0" />

        {NODES.slice(0, 5).map((n, i) => {
          const next = NODES[i + 1];
          const prog = interpolate(frame, [next.startF - 25, next.startF], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (prog <= 0) return null;
          return (
            <line
              key={n.step}
              x1={n.x + 178}
              y1="177"
              x2={n.x + 178 + (next.x - (n.x + 178)) * prog}
              y2="177"
              stroke={next.col}
              strokeWidth="5"
              strokeLinecap="round"
            />
          );
        })}

        {/* 6 Extruded 2.5D Step Modules */}
        {NODES.map((n) => {
          const unlocked = frame >= n.startF;
          return (
            <g key={n.step} transform={`translate(${n.x}, 82)`} opacity={unlocked ? 1 : 0.36}>
              <rect x="0" y="10" width="178" height="196" rx="18" fill="rgba(15,23,42,0.08)" />
              <rect x="0" y="5" width="178" height="196" rx="18" fill={unlocked ? n.col : '#CBD5E1'} />
              <rect
                x="0"
                y="0"
                width="178"
                height="196"
                rx="18"
                fill={unlocked ? n.bg : '#FFFFFF'}
                stroke={n.col}
                strokeWidth={unlocked ? 2 : 1.3}
              />

              {/* Step Keycap */}
              <rect x="14" y="14" width="46" height="25" rx="8" fill={n.col} />
              <text x="37" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {n.step}
              </text>

              {n.isGate && (
                <rect x="68" y="14" width="96" height="25" rx="8" fill="#EDE9FE" stroke="#C4B5FD" />
              )}
              {n.isGate && (
                <text x="116" y="30" textAnchor="middle" fill="#6D28D9" fontSize="9.5" fontWeight="800">
                  CỔNG RẼ NHÁNH
                </text>
              )}

              {n.warn && (
                <rect x="68" y="14" width="96" height="25" rx="8" fill="#FFE4E6" stroke="#FDA4AF" />
              )}
              {n.warn && (
                <text x="116" y="30" textAnchor="middle" fill="#BE123C" fontSize="9.5" fontWeight="800">
                  RAM CỤC BỘ
                </text>
              )}

              <text x="14" y="70" fill="#0F172A" fontSize="15" fontWeight="800">
                {n.title}
              </text>
              <text x="14" y="92" fill="#475569" fontSize="11.5" fontWeight="600">
                {n.desc}
              </text>

              <rect x="14" y="118" width="150" height="54" rx="12" fill="#FFFFFF" stroke={n.col} strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="89" y="150" textAnchor="middle" fill={n.col} fontSize="13.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {n.metric}
              </text>
            </g>
          );
        })}

        <text x="590" y="336" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Bản chất thực tế: Ghép kết quả của 2 thuật toán rồi dùng bảng băm HashMap trong Java để xóa bản ghi trùng
        </text>
      </svg>
    </AbsoluteFill>
  );
};
