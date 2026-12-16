import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const CLUSTER_A = [
  { x: 112, y: 264 },
  { x: 146, y: 310 },
  { x: 192, y: 314 },
  { x: 132, y: 236 },
  { x: 204, y: 262 },
  { x: 174, y: 292 },
];

const CLUSTER_B = [
  { x: 428, y: 120 },
  { x: 486, y: 104 },
  { x: 516, y: 148 },
  { x: 454, y: 168 },
  { x: 498, y: 174 },
  { x: 432, y: 144 },
];

export const KMeansConvergence25D: React.FC = () => {
  const frame = useCurrentFrame();

  /* 4 explicit pedagogical phases (runs ONCE from f=0 to f=240) */
  const assignAlpha = interpolate(frame, [55, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const moveProgress = interpolate(frame, [115, 175], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const easedMove = 1 - Math.pow(1 - moveProgress, 3);
  const convergeAlpha = interpolate(frame, [175, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const c1Start = { x: 248, y: 164 };
  const c1End = { x: 162, y: 282 };
  const c2Start = { x: 374, y: 250 };
  const c2End = { x: 468, y: 138 };

  const c1x = interpolate(easedMove, [0, 1], [c1Start.x, c1End.x]);
  const c1y = interpolate(easedMove, [0, 1], [c1Start.y, c1End.y]);
  const c2x = interpolate(easedMove, [0, 1], [c2Start.x, c2End.x]);
  const c2y = interpolate(easedMove, [0, 1], [c2Start.y, c2End.y]);

  const voronoiX1 = interpolate(easedMove, [0, 1], [190, 226]);
  const voronoiX2 = interpolate(easedMove, [0, 1], [442, 404]);

  let stepBadge = 'B1: Khởi tạo k = 2 tâm';
  let stepColor = '#475569';
  let stepBg = '#F1F5F9';
  let stepFormula = 'Đặt ngẫu nhiên C₁⁰, C₂⁰ trên không gian 2D';

  if (frame >= 55 && frame < 115) {
    stepBadge = 'B2: Đo Euclid & Gán cụm';
    stepColor = '#0369A1';
    stepBg = '#E0F2FE';
    stepFormula = 'Gán điểm x vào tâm gần nhất: argminᵢ d(x, μᵢ)';
  } else if (frame >= 115 && frame < 175) {
    stepBadge = 'B3: Cập nhật Tâm (Mean)';
    stepColor = '#C2410C';
    stepBg = '#FFEDD5';
    stepFormula = 'Dịch chuyển tâm về trung bình cộng: μᵢ ← mean(Cᵢ)';
  } else if (frame >= 175) {
    stepBadge = 'B4: Hội tụ Δμ = 0 (Fig. 1)';
    stepColor = '#047857';
    stepBg = '#D1FAE5';
    stepFormula = 'Cụm ổn định tại C₁(0,0) & C₂(1,1) · Ranh giới Voronoi';
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%">
        {/* Header Row */}
        <text x="24" y="30" fill="#0F172A" fontSize="14" fontWeight="800">
          Thuật toán Lloyd k-means từng bước (Fig. 1)
        </text>
        <rect x="388" y="11" width="228" height="28" rx="14" fill={stepBg} stroke={stepColor} strokeOpacity="0.4" />
        <text x="502" y="29" textAnchor="middle" fill={stepColor} fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          {stepBadge}
        </text>

        {/* Plot Frame */}
        <rect x="24" y="48" width="592" height="302" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* Subtle Coordinate Grid */}
        {[110, 175, 240, 305].map((gy) => (
          <line key={gy} x1="44" y1={gy} x2="596" y2={gy} stroke="#E2E8F0" strokeDasharray="4 6" />
        ))}
        {[135, 255, 375, 495].map((gx) => (
          <line key={gx} x1={gx} y1="62" x2={gx} y2="338" stroke="#E2E8F0" strokeDasharray="4 6" />
        ))}

        {/* Shaded Voronoi Regions on Convergence (B4) */}
        <g opacity={convergeAlpha * 0.4}>
          <polygon points={`24,48 ${voronoiX1},48 ${voronoiX2},350 24,350`} fill="#BAE6FD" />
          <polygon points={`${voronoiX1},48 616,48 616,350 ${voronoiX2},350`} fill="#FED7AA" />
        </g>

        {/* Voronoi Decision Boundary (B2+) */}
        <line
          x1={voronoiX1}
          y1="56"
          x2={voronoiX2}
          y2="342"
          stroke="#7C3AED"
          strokeOpacity={assignAlpha * 0.85}
          strokeWidth="2.4"
          strokeDasharray="7 5"
        />

        {/* Ghost Trails of Moving Centroids (B3+) */}
        {moveProgress > 0 && (
          <g opacity={0.75}>
            <circle cx={c1Start.x} cy={c1Start.y} r="6" fill="none" stroke="#0284C7" strokeDasharray="3 3" />
            <line x1={c1Start.x} y1={c1Start.y} x2={c1x} y2={c1y} stroke="#0284C7" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx={c2Start.x} cy={c2Start.y} r="6" fill="none" stroke="#EA580C" strokeDasharray="3 3" />
            <line x1={c2Start.x} y1={c2Start.y} x2={c2x} y2={c2y} stroke="#EA580C" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        )}

        {/* Cluster A Points + Euclid Assignment Vectors */}
        {CLUSTER_A.map((p, i) => (
          <g key={`a-${i}`}>
            <line
              x1={p.x}
              y1={p.y}
              x2={c1x}
              y2={c1y}
              stroke="#0284C7"
              strokeOpacity={assignAlpha * 0.35}
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="7.5"
              fill={assignAlpha > 0.3 ? '#0284C7' : '#94A3B8'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Cluster B Points + Euclid Assignment Vectors */}
        {CLUSTER_B.map((p, i) => (
          <g key={`b-${i}`}>
            <line
              x1={p.x}
              y1={p.y}
              x2={c2x}
              y2={c2y}
              stroke="#EA580C"
              strokeOpacity={assignAlpha * 0.35}
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={p.x}
              cy={p.y}
              r="7.5"
              fill={assignAlpha > 0.3 ? '#EA580C' : '#94A3B8'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Centroid 1 */}
        <g transform={`translate(${c1x}, ${c1y})`}>
          <circle cx="0" cy="0" r="18" fill="none" stroke="#0284C7" strokeOpacity="0.35" strokeWidth="1.5" />
          <polygon points="0,-11 11,0 0,11 -11,0" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-42" y="16" width="84" height="22" rx="6" fill="#FFFFFF" stroke="#7DD3FC" />
          <text x="0" y="31" textAnchor="middle" fill="#0369A1" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            {frame >= 175 ? 'C₁ (0, 0)' : 'Tâm C₁'}
          </text>
        </g>

        {/* Centroid 2 */}
        <g transform={`translate(${c2x}, ${c2y})`}>
          <circle cx="0" cy="0" r="18" fill="none" stroke="#EA580C" strokeOpacity="0.35" strokeWidth="1.5" />
          <polygon points="0,-11 11,0 0,11 -11,0" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-42" y="-38" width="84" height="22" rx="6" fill="#FFFFFF" stroke="#FDBA74" />
          <text x="0" y="-23" textAnchor="middle" fill="#C2410C" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            {frame >= 175 ? 'C₂ (1, 1)' : 'Tâm C₂'}
          </text>
        </g>

        {/* Active Step Formula Strip */}
        <rect x="24" y="362" width="592" height="34" rx="10" fill={stepBg} stroke={stepColor} strokeOpacity="0.3" />
        <text x="320" y="384" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
          {stepFormula}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
