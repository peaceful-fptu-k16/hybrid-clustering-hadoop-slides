import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const KMeansConvergence25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 240;

  const progress = interpolate(loop, [18, 175], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - progress, 3);
  const pulse = 0.5 + 0.5 * Math.sin((loop / 28) * Math.PI * 2);

  const c1x = interpolate(eased, [0, 1], [235, 168]);
  const c1y = interpolate(eased, [0, 1], [156, 286]);

  const c2x = interpolate(eased, [0, 1], [378, 466]);
  const c2y = interpolate(eased, [0, 1], [248, 134]);

  const clusterA = [
    { x: 112, y: 266 },
    { x: 146, y: 312 },
    { x: 192, y: 318 },
    { x: 132, y: 238 },
    { x: 204, y: 262 },
    { x: 175, y: 294 },
  ];

  const clusterB = [
    { x: 428, y: 122 },
    { x: 486, y: 106 },
    { x: 516, y: 148 },
    { x: 454, y: 168 },
    { x: 498, y: 174 },
    { x: 432, y: 144 },
  ];

  const iterLabel = progress < 0.25 ? 'Iter 1: Khởi tạo' : progress < 0.7 ? 'Iter 2–3: Gán cụm' : 'Iter 4: Hội tụ (Fig. 1)';

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%">
        {/* Header Bar with generous non-overlapping spacing */}
        <text x="26" y="32" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          Mô phỏng Hội tụ k-means (Fig. 1)
        </text>
        <rect x="406" y="13" width="208" height="28" rx="14" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.45)" />
        <text x="510" y="31" textAnchor="middle" fill="#7DD3FC" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          {iterLabel}
        </text>

        {/* Coordinate Plot Box */}
        <rect x="26" y="52" width="588" height="302" rx="16" fill="rgba(7,13,29,0.88)" stroke="rgba(255,255,255,0.12)" />

        {/* Subtle Grid Lines */}
        {[120, 190, 260, 310].map((gy) => (
          <line key={gy} x1="48" y1={gy} x2="592" y2={gy} stroke="rgba(148,163,184,0.1)" strokeDasharray="4 6" />
        ))}
        {[140, 260, 380, 500].map((gx) => (
          <line key={gx} x1={gx} y1="68" x2={gx} y2="338" stroke="rgba(148,163,184,0.1)" strokeDasharray="4 6" />
        ))}

        {/* Voronoi Decision Boundary */}
        <line
          x1={interpolate(eased, [0, 1], [190, 232])}
          y1="68"
          x2={interpolate(eased, [0, 1], [440, 398])}
          y2="338"
          stroke="#A78BFA"
          strokeOpacity="0.6"
          strokeWidth="2.2"
          strokeDasharray="7 6"
        />

        {/* Cluster A Points */}
        {clusterA.map((p, i) => (
          <g key={`a-${i}`}>
            <line x1={p.x} y1={p.y} x2={c1x} y2={c1y} stroke="rgba(56,189,248,0.32)" strokeWidth="1.4" />
            <circle cx={p.x} cy={p.y} r="7.5" fill="#38BDF8" fillOpacity="0.88" stroke="#0C4A6E" strokeWidth="1.5" />
          </g>
        ))}

        {/* Cluster B Points */}
        {clusterB.map((p, i) => (
          <g key={`b-${i}`}>
            <line x1={p.x} y1={p.y} x2={c2x} y2={c2y} stroke="rgba(251,146,60,0.34)" strokeWidth="1.4" />
            <circle cx={p.x} cy={p.y} r="7.5" fill="#FB923C" fillOpacity="0.9" stroke="#7C2D12" strokeWidth="1.5" />
          </g>
        ))}

        {/* Centroid 1: (0,0) */}
        <g transform={`translate(${c1x}, ${c1y})`}>
          <circle cx="0" cy="0" r={16 + pulse * 6} fill="none" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="2" />
          <polygon points="0,-12 12,0 0,12 -12,0" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-42" y="16" width="84" height="22" rx="6" fill="rgba(10,30,52,0.92)" stroke="rgba(56,189,248,0.5)" />
          <text x="0" y="31" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            C₁ (0, 0)
          </text>
        </g>

        {/* Centroid 2: (1,1) */}
        <g transform={`translate(${c2x}, ${c2y})`}>
          <circle cx="0" cy="0" r={16 + pulse * 6} fill="none" stroke="#FB923C" strokeOpacity="0.4" strokeWidth="2" />
          <polygon points="0,-12 12,0 0,12 -12,0" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="-42" y="-38" width="84" height="22" rx="6" fill="rgba(44,20,10,0.92)" stroke="rgba(251,146,60,0.5)" />
          <text x="0" y="-23" textAnchor="middle" fill="#FED7AA" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            C₂ (1, 1)
          </text>
        </g>

        {/* Bottom Status Caption */}
        <text x="320" y="378" textAnchor="middle" fill="#CBD5E1" fontSize="12" fontWeight="700">
          Gán điểm theo tâm gần nhất → Cập nhật tâm trung bình → Phân vùng lồi Voronoi
        </text>
        <text x="320" y="397" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Lloyd k-means · Thời gian chạy O(nkt) · Tuyến tính theo số bản ghi n
        </text>
      </svg>
    </AbsoluteFill>
  );
};
