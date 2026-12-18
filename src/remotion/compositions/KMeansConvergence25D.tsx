import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const CLUSTER_A = [
  { x: 118, y: 256 },
  { x: 152, y: 298 },
  { x: 198, y: 302 },
  { x: 136, y: 226 },
  { x: 208, y: 252 },
  { x: 176, y: 280 },
];

const CLUSTER_B = [
  { x: 428, y: 126 },
  { x: 484, y: 110 },
  { x: 514, y: 150 },
  { x: 452, y: 170 },
  { x: 496, y: 178 },
  { x: 432, y: 148 },
];

export const KMeansConvergence25D: React.FC = () => {
  const frame = useCurrentFrame();

  const loopFadeIn = interpolate(frame, [0, 12], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const loopFadeOut = interpolate(frame, [248, 260], [1, 0.25], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stageOpacity = Math.min(loopFadeIn, loopFadeOut);

  const assignAlpha = interpolate(frame, [55, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const moveProgress = interpolate(frame, [115, 175], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const easedMove = 1 - Math.pow(1 - moveProgress, 3);
  const convergeAlpha = interpolate(frame, [175, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const c1Start = { x: 252, y: 162 };
  const c1End = { x: 165, y: 270 };
  const c2Start = { x: 376, y: 246 };
  const c2End = { x: 468, y: 146 };

  const c1x = interpolate(easedMove, [0, 1], [c1Start.x, c1End.x]);
  const c1y = interpolate(easedMove, [0, 1], [c1Start.y, c1End.y]);
  const c2x = interpolate(easedMove, [0, 1], [c2Start.x, c2End.x]);
  const c2y = interpolate(easedMove, [0, 1], [c2Start.y, c2End.y]);

  const voronoiX1 = interpolate(easedMove, [0, 1], [192, 228]);
  const voronoiX2 = interpolate(easedMove, [0, 1], [440, 404]);

  let stepBadge = 'Bước 1/4: Đặt thử 2 tâm';
  let stepColor = '#334155';
  let stepBg = '#E2E8F0';
  let plainExplain = '12 điểm chưa biết thuộc nhóm nào → thả ngẫu nhiên 2 ghim tâm C₁, C₂';

  if (frame >= 55 && frame < 115) {
    stepBadge = 'Bước 2/4: Chia về tâm gần nhất';
    stepColor = '#0369A1';
    stepBg = '#E0F2FE';
    plainExplain = 'Đo khoảng cách chim bay: điểm nào gần C₁ sơn Xanh, gần C₂ sơn Cam';
  } else if (frame >= 115 && frame < 175) {
    stepBadge = 'Bước 3/4: Dời tâm ra giữa nhóm';
    stepColor = '#C2410C';
    stepBg = '#FFEDD5';
    plainExplain = 'Tính tọa độ trung bình cộng của từng nhóm rồi kéo ghim C₁, C₂ về đúng giữa';
  } else if (frame >= 175) {
    stepBadge = 'Bước 4/4: Hội tụ ổn định (Hình 1)';
    stepColor = '#047857';
    stepBg = '#D1FAE5';
    plainExplain = 'Tâm không đổi nữa → tạo thành 2 vùng lồi riêng biệt quanh (0,0) và (1,1)';
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%" style={{ opacity: stageOpacity }}>
        <defs>
          <radialGradient id="sphereBlue" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="45%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </radialGradient>
          <radialGradient id="sphereOrange" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="45%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </radialGradient>
          <radialGradient id="sphereGray" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>
        </defs>

        {/* Header */}
        <text x="22" y="29" fill="#0F172A" fontSize="13.5" fontWeight="800">
          Mô phỏng 2.5D: Gom nhóm k-means (Hình 1)
        </text>
        <rect x="386" y="10" width="232" height="28" rx="14" fill={stepBg} stroke={stepColor} strokeOpacity="0.4" />
        <text x="502" y="28" textAnchor="middle" fill={stepColor} fontSize="11" fontWeight="800">
          {stepBadge}
        </text>

        {/* 2.5D Extruded Coordinate Tabletop */}
        <rect x="22" y="53" width="596" height="296" rx="18" fill="#94A3B8" />
        <rect x="22" y="47" width="596" height="296" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

        {/* Perspective Grid */}
        {[106, 166, 226, 286].map((gy) => (
          <line key={gy} x1="42" y1={gy} x2="598" y2={gy} stroke="#E2E8F0" strokeDasharray="4 5" />
        ))}
        {[135, 255, 375, 495].map((gx) => (
          <line key={gx} x1={gx} y1="60" x2={gx} y2="332" stroke="#E2E8F0" strokeDasharray="4 5" />
        ))}

        {/* Converged 2.5D Cluster Halos & Territory Tint */}
        <g opacity={convergeAlpha}>
          <polygon points={`23,48 ${voronoiX1},48 ${voronoiX2},342 23,342`} fill="#E0F2FE" fillOpacity="0.45" />
          <polygon points={`${voronoiX1},48 617,48 617,342 ${voronoiX2},342`} fill="#FFEDD5" fillOpacity="0.45" />
          <ellipse cx={c1End.x} cy={c1End.y} rx="72" ry="54" fill="none" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="5 4" />
          <ellipse cx={c2End.x} cy={c2End.y} rx="68" ry="50" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeDasharray="5 4" />
        </g>

        {/* Boundary Divider */}
        <line
          x1={voronoiX1}
          y1="54"
          x2={voronoiX2}
          y2="336"
          stroke="#7C3AED"
          strokeOpacity={assignAlpha * 0.85}
          strokeWidth="2.5"
          strokeDasharray="7 5"
        />
        {assignAlpha > 0.6 && (
          <g opacity={assignAlpha}>
            <rect x="255" y="58" width="132" height="22" rx="7" fill="#F5F3FF" stroke="#C4B5FD" />
            <text x="321" y="73" textAnchor="middle" fill="#6D28D9" fontSize="10" fontWeight="800">
              Ranh giới chia đôi 2 cụm
            </text>
          </g>
        )}

        {/* Centroid Movement Vectors (Step 3) */}
        {moveProgress > 0 && (
          <g opacity={0.85}>
            <circle cx={c1Start.x} cy={c1Start.y} r="6" fill="#E0F2FE" stroke="#0284C7" strokeDasharray="3 2" />
            <line x1={c1Start.x} y1={c1Start.y} x2={c1x} y2={c1y} stroke="#0284C7" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle cx={c2Start.x} cy={c2Start.y} r="6" fill="#FFEDD5" stroke="#EA580C" strokeDasharray="3 2" />
            <line x1={c2Start.x} y1={c2Start.y} x2={c2x} y2={c2y} stroke="#EA580C" strokeWidth="2.5" strokeDasharray="5 4" />
          </g>
        )}

        {/* 3D Data Spheres — Cluster A */}
        {CLUSTER_A.map((p, i) => (
          <g key={`a-${i}`}>
            <line
              x1={p.x}
              y1={p.y}
              x2={c1x}
              y2={c1y}
              stroke="#0284C7"
              strokeOpacity={assignAlpha * 0.35}
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <ellipse cx={p.x + 1} cy={p.y + 8} rx="7.5" ry="3.2" fill="rgba(15,23,42,0.16)" />
            <circle cx={p.x} cy={p.y} r="8.5" fill={assignAlpha > 0.3 ? 'url(#sphereBlue)' : 'url(#sphereGray)'} />
          </g>
        ))}

        {/* 3D Data Spheres — Cluster B */}
        {CLUSTER_B.map((p, i) => (
          <g key={`b-${i}`}>
            <line
              x1={p.x}
              y1={p.y}
              x2={c2x}
              y2={c2y}
              stroke="#EA580C"
              strokeOpacity={assignAlpha * 0.35}
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
            <ellipse cx={p.x + 1} cy={p.y + 8} rx="7.5" ry="3.2" fill="rgba(15,23,42,0.16)" />
            <circle cx={p.x} cy={p.y} r="8.5" fill={assignAlpha > 0.3 ? 'url(#sphereOrange)' : 'url(#sphereGray)'} />
          </g>
        ))}

        {/* 3D Beacon Pin — Centroid 1 */}
        <g transform={`translate(${c1x}, ${c1y})`}>
          <ellipse cx="0" cy="11" rx="12" ry="5" fill="rgba(2,132,199,0.28)" />
          <line x1="0" y1="10" x2="0" y2="-8" stroke="#0369A1" strokeWidth="3" />
          <polygon points="0,-24 13,-11 0,2 -13,-11" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-48" y="15" width="96" height="23" rx="7" fill="#0284C7" />
          <text x="0" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            {frame >= 175 ? 'Tâm C₁ (0,0)' : 'Ghim Tâm C₁'}
          </text>
        </g>

        {/* 3D Beacon Pin — Centroid 2 */}
        <g transform={`translate(${c2x}, ${c2y})`}>
          <ellipse cx="0" cy="11" rx="12" ry="5" fill="rgba(234,88,12,0.28)" />
          <line x1="0" y1="10" x2="0" y2="-8" stroke="#C2410C" strokeWidth="3" />
          <polygon points="0,-24 13,-11 0,2 -13,-11" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-48" y="-48" width="96" height="23" rx="7" fill="#EA580C" />
          <text x="0" y="-33" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            {frame >= 175 ? 'Tâm C₂ (1,1)' : 'Ghim Tâm C₂'}
          </text>
        </g>

        {/* Bottom Plain-Vietnamese Explanation Strip */}
        <rect x="22" y="362" width="596" height="36" rx="11" fill={stepBg} stroke={stepColor} strokeOpacity="0.35" />
        <text x="320" y="385" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
          {plainExplain}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
