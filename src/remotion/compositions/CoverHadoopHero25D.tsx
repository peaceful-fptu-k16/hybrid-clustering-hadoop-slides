import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const CoverHadoopHero25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 240;

  const orbitDeg = (loop / 240) * 360;
  const pulse = 0.5 + 0.5 * Math.sin((loop / 40) * Math.PI * 2);
  const floatY = Math.sin((loop / 60) * Math.PI * 2) * 7;
  const beamDash = -(loop * 2.4);

  const outerPoints = [
    { x: 132, y: 170, col: '#38BDF8', r: 9 },
    { x: 162, y: 245, col: '#38BDF8', r: 7 },
    { x: 118, y: 365, col: '#38BDF8', r: 8 },
    { x: 506, y: 176, col: '#34D399', r: 9 },
    { x: 482, y: 258, col: '#34D399', r: 7 },
    { x: 522, y: 372, col: '#34D399', r: 8 },
  ];

  const mergeStreams = [
    { d: 'M 140 175 Q 230 220 320 310', col: '#38BDF8' },
    { d: 'M 128 365 Q 225 340 320 315', col: '#38BDF8' },
    { d: 'M 500 180 Q 410 225 320 310', col: '#34D399' },
    { d: 'M 512 372 Q 415 342 320 315', col: '#34D399' },
  ];

  const badgeAlpha = interpolate(loop, [0, 20], [0.7, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 640" width="100%" height="100%">
        <defs>
          <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.45" />
            <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="prismTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Orbital Rings */}
        <circle cx="320" cy="316" r="245" fill="url(#coreHalo)" />
        <ellipse
          cx="320"
          cy="318"
          rx="235"
          ry="112"
          fill="none"
          stroke="rgba(56,189,248,0.28)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          transform={`rotate(${orbitDeg * 0.25} 320 318)`}
        />
        <ellipse
          cx="320"
          cy="318"
          rx="180"
          ry="210"
          fill="none"
          stroke="rgba(52,211,153,0.22)"
          strokeWidth="1.5"
          strokeDasharray="4 10"
          transform={`rotate(${-orbitDeg * 0.35} 320 318)`}
        />

        {/* Animated Data Streams to Core */}
        {mergeStreams.map((st, i) => (
          <path
            key={i}
            d={st.d}
            fill="none"
            stroke={st.col}
            strokeWidth="2.5"
            strokeOpacity="0.55"
            strokeDasharray="8 8"
            strokeDashoffset={beamDash}
          />
        ))}

        {/* Floating Satellite Nodes */}
        {outerPoints.map((pt, idx) => (
          <g key={idx} transform={`translate(${pt.x}, ${pt.y + Math.sin((loop + idx * 35) / 25) * 5})`}>
            <circle cx="0" cy="0" r={pt.r * 2.1} fill={pt.col} fillOpacity="0.16" />
            <circle cx="0" cy="0" r={pt.r} fill={pt.col} filter="url(#neonGlow)" />
            <circle cx="0" cy="0" r={pt.r * 0.42} fill="#FFFFFF" />
          </g>
        ))}

        {/* Isometric Central Hybrid Cube */}
        <g transform={`translate(320, ${314 + floatY})`}>
          {/* Outer Pulsing Shield */}
          <circle
            cx="0"
            cy="0"
            r={78 + pulse * 10}
            fill="none"
            stroke="#FB923C"
            strokeOpacity={0.22 + pulse * 0.25}
            strokeWidth="2"
          />

          {/* 3D Isometric Prism */}
          <polygon points="0,-68 62,-34 0,0 -62,-34" fill="url(#prismTop)" stroke="#FDBA74" strokeWidth="1.5" />
          <polygon points="-62,-34 0,0 0,68 -62,34" fill="#0F294A" stroke="#38BDF8" strokeWidth="1.4" />
          <polygon points="62,-34 0,0 0,68 62,34" fill="#0B3B35" stroke="#34D399" strokeWidth="1.4" />

          {/* Cube Surface Glyphs */}
          <text x="-31" y="24" textAnchor="middle" fill="#BAE6FD" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            k-M
          </text>
          <text x="31" y="24" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            H-C
          </text>
          <text x="0" y="-29" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HYBRID
          </text>
        </g>

        {/* Top Header Telemetry Pill */}
        <g transform="translate(185, 36)" opacity={badgeAlpha}>
          <rect x="0" y="0" width="270" height="36" rx="18" fill="rgba(11,18,36,0.85)" stroke="rgba(56,189,248,0.35)" />
          <circle cx="22" cy="18" r="5" fill="#38BDF8" />
          <text x="144" y="22" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
            HADOOP MAPREDUCE TELEMETRY
          </text>
        </g>

        {/* Left Algo Badge */}
        <g transform="translate(34, 86)">
          <rect x="0" y="0" width="166" height="46" rx="12" fill="rgba(10,30,52,0.86)" stroke="rgba(56,189,248,0.4)" />
          <text x="14" y="20" fill="#38BDF8" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            PHASE 01 • K-MEANS
          </text>
          <text x="14" y="36" fill="#CBD5E1" fontSize="11" fontWeight="600">
            O(nkt) · 5 tháng (444)
          </text>
        </g>

        {/* Right Algo Badge */}
        <g transform="translate(440, 86)">
          <rect x="0" y="0" width="166" height="46" rx="12" fill="rgba(8,34,30,0.86)" stroke="rgba(52,211,153,0.4)" />
          <text x="14" y="20" fill="#34D399" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            PHASE 02 • HIERARCHICAL
          </text>
          <text x="14" y="36" fill="#CBD5E1" fontSize="11" fontWeight="600">
            O(n²) · 8 tháng (735)
          </text>
        </g>

        {/* Bottom Hybrid Telemetry Dock (3 metrics) */}
        <g transform="translate(48, 536)">
          <rect x="0" y="0" width="544" height="72" rx="18" fill="rgba(11,18,36,0.9)" stroke="rgba(251,146,60,0.4)" />

          <g transform="translate(18, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              CLUSTERS COVERED
            </text>
            <text x="72" y="40" textAnchor="middle" fill="#FB923C" fontSize="20" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              12 / 12
            </text>
          </g>

          <line x1="184" y1="14" x2="184" y2="58" stroke="rgba(255,255,255,0.1)" />

          <g transform="translate(200, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              HYBRID F-MEASURE
            </text>
            <text x="72" y="40" textAnchor="middle" fill="#34D399" fontSize="20" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              0.90
            </text>
          </g>

          <line x1="364" y1="14" x2="364" y2="58" stroke="rgba(255,255,255,0.1)" />

          <g transform="translate(380, 12)">
            <text x="72" y="18" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
              NCDC 1907 TOTAL
            </text>
            <text x="72" y="40" textAnchor="middle" fill="#38BDF8" fontSize="20" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              1.095
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
