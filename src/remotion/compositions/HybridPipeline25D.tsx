import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

const NODES = [
  { step: '01', title: 'Nạp NCDC 1907', sub: '1.095 bản ghi', col: '#38BDF8', x: 24 },
  { step: '02', title: 'Chạy k-means', sub: '5 tháng (444)', col: '#38BDF8', x: 214 },
  { step: '03', title: 'Cổng Kiểm tra', sub: 'Thiếu 7 tháng?', col: '#A78BFA', x: 404 },
  { step: '04', title: 'Hierarchical', sub: '8 tháng (735)', col: '#34D399', x: 594 },
  { step: '05', title: 'HashMap Dedup', sub: 'Khử T02 (-84)', col: '#FB923C', x: 784, warn: true },
  { step: '06', title: 'Đủ 12 Cụm', sub: 'F₁ = 0.90 · 11s', col: '#34D399', x: 974 },
];

export const HybridPipeline25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 270;

  const activeNode = Math.floor((loop / 270) * 6);
  const pulsePct = (loop % 45) / 45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 355" width="100%" height="100%">
        <text x="26" y="34" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          Quy trình Thuật toán Lai 6 Bước — Tuần tự + Khử trùng HashMap (Mục 4.2)
        </text>
        <rect x="866" y="14" width="288" height="28" rx="14" fill="rgba(251,191,36,0.14)" stroke="rgba(251,191,36,0.45)" />
        <text x="1010" y="32" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Chạy tuần tự 5s + 9s → 11s
        </text>

        {/* Horizontal Bus Line */}
        <line x1="110" y1="168" x2="1065" y2="168" stroke="rgba(148,163,184,0.22)" strokeWidth="4" />

        {/* Feedback Skip Loop from Node 3 to Node 4 */}
        <path
          d="M 490 250 Q 590 315 690 250"
          fill="none"
          stroke="#A78BFA"
          strokeOpacity="0.65"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <rect x="502" y="282" width="176" height="26" rx="13" fill="rgba(28,18,54,0.92)" stroke="rgba(167,139,250,0.45)" />
        <text x="590" y="299" textAnchor="middle" fill="#DDD6FE" fontSize="11" fontWeight="700">
          Bỏ qua pass k-means cũ
        </text>

        {/* Packet traveling between active nodes */}
        {activeNode < 5 && (
          <circle
            cx={NODES[activeNode].x + 165 + pulsePct * 25}
            cy="168"
            r="6"
            fill="#FB923C"
          />
        )}

        {/* 6 Pipeline Nodes */}
        {NODES.map((n, idx) => {
          const isCurrent = idx === activeNode;
          return (
            <g key={n.step} transform={`translate(${n.x}, 72)`}>
              <rect
                x="0"
                y="0"
                width="176"
                height="176"
                rx="18"
                fill={isCurrent ? 'rgba(15,29,56,0.96)' : 'rgba(9,16,34,0.9)'}
                stroke={n.col}
                strokeOpacity={isCurrent ? 1 : 0.42}
                strokeWidth={isCurrent ? 2.6 : 1.4}
              />
              <rect x="16" y="16" width="52" height="26" rx="8" fill={n.col} fillOpacity="0.2" />
              <text x="42" y="33" textAnchor="middle" fill={n.col} fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                B{n.step}
              </text>

              {n.warn && (
                <rect x="78" y="16" width="84" height="26" rx="8" fill="rgba(251,113,133,0.18)" stroke="rgba(251,113,133,0.45)" />
              )}
              {n.warn && (
                <text x="120" y="33" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                  LOCAL RAM
                </text>
              )}

              <text x="16" y="82" fill="#FFFFFF" fontSize="14" fontWeight="800">
                {n.title}
              </text>
              <rect x="16" y="106" width="144" height="44" rx="10" fill="rgba(3,6,12,0.75)" stroke="rgba(255,255,255,0.08)" />
              <text x="88" y="133" textAnchor="middle" fill={n.col} fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
                {n.sub}
              </text>
            </g>
          );
        })}

        <text x="590" y="340" textAnchor="middle" fill="#94A3B8" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Thực chất là kết hợp đầu ra 2 thuật toán bằng Java HashMap — chưa phải phân cụm lặp phân tán trên HDFS
        </text>
      </svg>
    </AbsoluteFill>
  );
};
