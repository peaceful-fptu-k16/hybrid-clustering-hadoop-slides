import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const CoverHadoopHero25D: React.FC = () => {
  const frame = useCurrentFrame();

  const p1 = interpolate(frame, [0, 35], [0.45, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p2 = interpolate(frame, [10, 75], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p3 = interpolate(frame, [20, 105], [0.45, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const settle = interpolate(frame, [45, 130], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const lift = interpolate(p3, [0, 1], [16, 0]);
  const dashLen = 190 * p2;

  const nodes = [
    { x: 128, y: 174, col: '#0284C7', r: 9 },
    { x: 158, y: 248, col: '#0284C7', r: 7 },
    { x: 120, y: 368, col: '#0284C7', r: 8 },
    { x: 512, y: 176, col: '#059669', r: 9 },
    { x: 484, y: 256, col: '#059669', r: 7 },
    { x: 520, y: 370, col: '#059669', r: 8 },
  ];

  const mergePaths = [
    { d: 'M 136 178 Q 225 224 320 308', col: '#0284C7' },
    { d: 'M 128 366 Q 220 342 320 314', col: '#0284C7' },
    { d: 'M 504 180 Q 415 224 320 308', col: '#059669' },
    { d: 'M 512 368 Q 420 342 320 314', col: '#059669' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 640" width="100%" height="100%">
        <defs>
          <radialGradient id="lightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FED7AA" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="terracottaFace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        <circle cx="320" cy="316" r="245" fill="url(#lightGlow)" opacity={p1} />
        <ellipse
          cx="320"
          cy="318"
          rx="232"
          ry="110"
          fill="none"
          stroke="rgba(2,132,199,0.2)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity={p1}
        />
        <ellipse
          cx="320"
          cy="318"
          rx="176"
          ry="205"
          fill="none"
          stroke="rgba(5,150,105,0.2)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          opacity={p1}
        />

        {/* Single-shot Drawn Merge Paths */}
        {mergePaths.map((st, idx) => (
          <path
            key={idx}
            d={st.d}
            fill="none"
            stroke={st.col}
            strokeWidth="2.5"
            strokeOpacity="0.7"
            strokeDasharray="220"
            strokeDashoffset={Math.max(0, 220 - dashLen)}
          />
        ))}

        {/* Cluster Satellite Points */}
        {nodes.map((pt, idx) => (
          <g key={idx} transform={`translate(${pt.x}, ${pt.y})`} opacity={p1}>
            <circle cx="0" cy="0" r={pt.r * 2} fill={pt.col} fillOpacity="0.14" />
            <circle cx="0" cy="0" r={pt.r} fill={pt.col} stroke="#FFFFFF" strokeWidth="2" />
          </g>
        ))}

        {/* Isometric Central Hybrid Prism */}
        <g transform={`translate(320, ${312 + lift})`} opacity={p3}>
          <circle cx="0" cy="0" r="84" fill="none" stroke="rgba(234,88,12,0.24)" strokeWidth="2" />
          <polygon points="0,-68 62,-34 0,0 -62,-34" fill="url(#terracottaFace)" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="-62,-34 0,0 0,68 -62,34" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="62,-34 0,0 0,68 62,34" fill="#047857" stroke="#FFFFFF" strokeWidth="1.5" />

          <text x="-31" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            k-M
          </text>
          <text x="31" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            H-C
          </text>
          <text x="0" y="-28" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HYBRID
          </text>
        </g>

        {/* Top Header Badge */}
        <g transform="translate(175, 32)" opacity={p1}>
          <rect x="0" y="0" width="290" height="36" rx="18" fill="#F8FAFC" stroke="#E2E8F0" />
          <circle cx="22" cy="18" r="5" fill="#0284C7" />
          <text x="155" y="22" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HADOOP HYBRID ARCHITECTURE
          </text>
        </g>

        {/* Left Algo Badge */}
        <g transform="translate(32, 84)" opacity={p2}>
          <rect x="0" y="0" width="168" height="48" rx="12" fill="#F0F9FF" stroke="#BAE6FD" />
          <text x="14" y="20" fill="#0369A1" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            PHASE 01 · K-MEANS
          </text>
          <text x="14" y="37" fill="#334155" fontSize="11" fontWeight="700">
            O(nkt) · 5 tháng (444)
          </text>
        </g>

        {/* Right Algo Badge */}
        <g transform="translate(440, 84)" opacity={p2}>
          <rect x="0" y="0" width="168" height="48" rx="12" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="14" y="20" fill="#047857" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            PHASE 02 · HIERARCHICAL
          </text>
          <text x="14" y="37" fill="#334155" fontSize="11" fontWeight="700">
            O(n²) · 8 tháng (735)
          </text>
        </g>

        {/* Bottom 3-Metric Settled Dock */}
        <g transform="translate(48, 534)" opacity={settle}>
          <rect x="0" y="0" width="544" height="74" rx="18" fill="#F8FAFC" stroke="#CBD5E1" />

          <g transform="translate(18, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              CLUSTERS COVERED
            </text>
            <text x="72" y="42" textAnchor="middle" fill="#EA580C" fontSize="21" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              12 / 12
            </text>
          </g>

          <line x1="184" y1="14" x2="184" y2="60" stroke="#E2E8F0" />

          <g transform="translate(200, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              HYBRID F-MEASURE
            </text>
            <text x="72" y="42" textAnchor="middle" fill="#059669" fontSize="21" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              0.90
            </text>
          </g>

          <line x1="364" y1="14" x2="364" y2="60" stroke="#E2E8F0" />

          <g transform="translate(380, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#64748B" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              NCDC 1907 TOTAL
            </text>
            <text x="72" y="42" textAnchor="middle" fill="#0284C7" fontSize="21" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              1.095
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
