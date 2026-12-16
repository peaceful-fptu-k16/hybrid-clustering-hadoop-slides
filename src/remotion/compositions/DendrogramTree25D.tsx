import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const LEAVES = [
  { label: 'A', x: 108 },
  { label: 'B', x: 186 },
  { label: 'C', x: 274 },
  { label: 'D', x: 362 },
  { label: 'E', x: 458 },
  { label: 'F', x: 536 },
];

export const DendrogramTree25D: React.FC = () => {
  const frame = useCurrentFrame();

  /* 4 explicit Agglomerative Dendrogram steps (runs ONCE from f=0 to f=240) */
  const leafReveal = interpolate(frame, [0, 35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeNear = interpolate(frame, [55, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeRoot = interpolate(frame, [115, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cutThreshold = interpolate(frame, [175, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  let stepBadge = 'B1: k = 6 cụm lá (h = 0)';
  let stepBg = '#F1F5F9';
  let stepColor = '#475569';
  let caption = 'Khởi tạo mỗi điểm dữ liệu là 1 cụm độc lập ở đáy trục khoảng cách';

  if (frame >= 55 && frame < 115) {
    stepBadge = 'B2: Gộp cặp gần nhất';
    stepBg = '#D1FAE5';
    stepColor = '#047857';
    caption = 'Liên kết Complete-link gộp dần (A,B), (E,F) và nối D + (E,F)';
  } else if (frame >= 115 && frame < 175) {
    stepBadge = 'B3: Dựng toàn cây gốc';
    stepBg = '#E0F2FE';
    stepColor = '#0369A1';
    caption = 'Hợp nhất nhánh (C,D,E,F) và gốc toàn bộ dữ liệu ở độ cao h = 5.0';
  } else if (frame >= 175) {
    stepBadge = 'B4: Cắt ngưỡng h* (k = 2)';
    stepBg = '#FFEDD5';
    stepColor = '#C2410C';
    caption = 'Cắt ngang ở h* cho 2 cụm {A,B} & {C,D,E,F} — không cần định k trước';
  }

  const cutActive = frame >= 175;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%">
        {/* Header Bar with generous non-overlapping gap */}
        <text x="24" y="30" fill="#0F172A" fontSize="14" fontWeight="800">
          Phân cấp Agglomerative từng bước (Fig. 2)
        </text>
        <rect x="394" y="11" width="222" height="28" rx="14" fill={stepBg} stroke={stepColor} strokeOpacity="0.4" />
        <text x="505" y="29" textAnchor="middle" fill={stepColor} fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          {stepBadge}
        </text>

        {/* Light Plot Canvas */}
        <rect x="24" y="48" width="592" height="302" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* Left Distance Vertical Axis */}
        <line x1="62" y1="74" x2="62" y2="306" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="44" y="84" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          h=5
        </text>
        <text x="44" y="190" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          h=2.5
        </text>
        <text x="44" y="304" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          h=0
        </text>

        {/* B2: First Nearest Merges (A+B, E+F, D+(E,F)) */}
        <g opacity={mergeNear} stroke="#059669" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d={`M 108 292 L 108 ${292 - 60 * mergeNear} L 186 ${292 - 60 * mergeNear} L 186 292`} />
          <path d={`M 458 292 L 458 ${292 - 72 * mergeNear} L 536 ${292 - 72 * mergeNear} L 536 292`} />
          <path d={`M 362 292 L 362 ${292 - 116 * mergeNear} L 497 ${292 - 116 * mergeNear} L 497 220`} stroke="#0284C7" />
        </g>

        {/* Distance Labels for B2 */}
        {mergeNear > 0.7 && (
          <g opacity={(mergeNear - 0.7) / 0.3}>
            <text x="147" y="224" textAnchor="middle" fill="#047857" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              d=1.2
            </text>
            <text x="497" y="212" textAnchor="middle" fill="#047857" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              d=1.5
            </text>
            <text x="430" y="168" textAnchor="middle" fill="#0369A1" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              d=2.4
            </text>
          </g>
        )}

        {/* B3: Upper Tree + Root */}
        <g opacity={mergeRoot} fill="none" strokeLinecap="round">
          <path
            d={`M 274 292 L 274 ${292 - 164 * mergeRoot} L 430 ${292 - 164 * mergeRoot} L 430 176`}
            stroke="#4F46E5"
            strokeWidth="3"
          />
          <path
            d={`M 147 232 L 147 ${232 - 144 * mergeRoot} L 352 ${232 - 144 * mergeRoot} L 352 128`}
            stroke="#EA580C"
            strokeWidth="3.5"
          />
          <line x1="250" y1="88" x2="250" y2="68" stroke="#EA580C" strokeWidth="3.5" />
        </g>

        {/* B4: Horizontal Cut Line h* & Fig. 2 Typo Audit Note */}
        {cutThreshold > 0 && (
          <g opacity={cutThreshold}>
            <line
              x1="68"
              y1="146"
              x2={68 + 516 * cutThreshold}
              y2="146"
              stroke="#EA580C"
              strokeWidth="2.4"
              strokeDasharray="8 5"
            />
            <rect x="74" y="122" width="160" height="22" rx="6" fill="#FFEDD5" stroke="#FB923C" />
            <text x="154" y="137" textAnchor="middle" fill="#C2410C" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              Ngưỡng cắt h* → k = 2
            </text>

            {/* Audit Note Box (No Overlap) */}
            <rect x="410" y="62" width="192" height="44" rx="10" fill="#FFFBEB" stroke="#FCD34D" />
            <text x="506" y="80" textAnchor="middle" fill="#B45309" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              AUDIT FIG. 2
            </text>
            <text x="506" y="96" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">
              Bản gốc viết sai "DENDOGRAM"
            </text>
          </g>
        )}

        {/* Leaf Cluster Nodes */}
        {LEAVES.map((lf, idx) => {
          const isLeftCluster = idx < 2;
          const fillCol = cutActive ? (isLeftCluster ? '#0284C7' : '#059669') : '#0F172A';
          return (
            <g key={lf.label} transform={`translate(${lf.x}, 308)`} opacity={leafReveal}>
              <circle cx="0" cy="-14" r="16" fill={fillCol} stroke="#FFFFFF" strokeWidth="2" />
              <text x="0" y="-9" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {lf.label}
              </text>
            </g>
          );
        })}

        {/* Active Step Summary Strip */}
        <rect x="24" y="362" width="592" height="34" rx="10" fill={stepBg} stroke={stepColor} strokeOpacity="0.3" />
        <text x="320" y="384" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
          {caption}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
