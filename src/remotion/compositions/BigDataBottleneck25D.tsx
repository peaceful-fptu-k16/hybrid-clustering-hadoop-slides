import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const BigDataBottleneck25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 240;

  const waveProgress = interpolate(loop, [0, 120], [0, 1], { extrapolateRight: 'clamp' });
  const shake = Math.sin(loop * 0.55) * 2.5;
  const packetTravel = (loop % 60) / 60;

  const tiers = [
    { label: 'GB', sub: 'RDBMS OK', x: 52, h: 42, col: '#38BDF8' },
    { label: 'TB', sub: 'Chậm dần', x: 122, h: 86, col: '#818CF8' },
    { label: 'PB', sub: 'Nghẽn I/O', x: 192, h: 138, col: '#FBBF24' },
    { label: 'ZB', sub: 'Quá tải', x: 262, h: 192, col: '#FB7185' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 335" width="100%" height="100%">
        <defs>
          <linearGradient id="hdfsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>

        {/* Left Panel: Exponential Growth & RDBMS Crash */}
        <rect x="24" y="18" width="510" height="298" rx="18" fill="rgba(12,20,38,0.84)" stroke="rgba(251,113,133,0.32)" />
        <text x="48" y="48" fill="#FDA4AF" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          NGHẼN CỔ CHAI: RDBMS TRUYỀN THỐNG ĐƠN NÚT
        </text>

        {tiers.map((t, idx) => {
          const barH = t.h * Math.min(1, waveProgress * 1.45 - idx * 0.14 + 0.15);
          const safeH = Math.max(12, barH);
          const yTop = 258 - safeH;
          return (
            <g key={t.label}>
              <rect
                x={t.x}
                y={yTop}
                width="48"
                height={safeH}
                rx="8"
                fill={t.col}
                fillOpacity="0.22"
                stroke={t.col}
                strokeWidth="2"
              />
              <text x={t.x + 24} y="278" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {t.label}
              </text>
              <text x={t.x + 24} y="296" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontWeight="600">
                {t.sub}
              </text>
            </g>
          );
        })}

        {/* Overloaded RDBMS Node */}
        <g transform={`translate(${365 + shake}, 115)`}>
          <rect x="0" y="0" width="142" height="122" rx="16" fill="rgba(46,13,24,0.9)" stroke="#FB7185" strokeWidth="2.2" />
          <text x="71" y="36" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            RDBMS NODE
          </text>
          <text x="71" y="64" textAnchor="middle" fill="#FB7185" fontSize="22" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            99% I/O
          </text>
          <rect x="20" y="82" width="102" height="24" rx="12" fill="rgba(251,113,133,0.2)" />
          <text x="71" y="98" textAnchor="middle" fill="#FECDD3" fontSize="11" fontWeight="700">
            Timeout / Spill
          </text>
        </g>

        {/* Center Bridge */}
        <g transform="translate(550, 140)">
          <rect x="0" y="0" width="90" height="54" rx="14" fill="rgba(251,146,60,0.16)" stroke="#FB923C" strokeWidth="2" />
          <text x="45" y="24" textAnchor="middle" fill="#FDBA74" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            CHUYỂN DỊCH
          </text>
          <text x="45" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            HADOOP →
          </text>
        </g>

        {/* Right Panel: Distributed Hadoop + Hybrid Cluster */}
        <rect x="656" y="18" width="500" height="298" rx="18" fill="rgba(9,24,42,0.86)" stroke="rgba(56,189,248,0.34)" />
        <text x="680" y="48" fill="#7DD3FC" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          HỆ SINH THÁI HADOOP: HDFS + MAPREDUCE LAI HÓA
        </text>

        {/* 4 Parallel Worker Nodes */}
        {[0, 1, 2, 3].map((nodeIdx) => {
          const ny = 76 + nodeIdx * 56;
          const px = 785 + packetTravel * 195;
          return (
            <g key={nodeIdx}>
              <rect x="680" y={ny} width="102" height="42" rx="10" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.45)" />
              <text x="731" y={ny + 25} textAnchor="middle" fill="#E0F2FE" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
                Block #{nodeIdx + 1}
              </text>

              <line x1="782" y1={ny + 21} x2="990" y2={ny + 21} stroke="rgba(52,211,153,0.3)" strokeWidth="2.5" />
              <circle cx={px} cy={ny + 21} r="5.5" fill={nodeIdx % 2 === 0 ? '#38BDF8' : '#34D399'} />
            </g>
          );
        })}

        {/* Hybrid Aggregator Box */}
        <g transform="translate(992, 92)">
          <rect x="0" y="0" width="142" height="190" rx="16" fill="rgba(44,20,10,0.88)" stroke="#FB923C" strokeWidth="2" />
          <text x="71" y="34" textAnchor="middle" fill="#FDBA74" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HYBRID ENGINE
          </text>
          <rect x="16" y="50" width="110" height="34" rx="8" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.45)" />
          <text x="71" y="71" textAnchor="middle" fill="#BAE6FD" fontSize="11.5" fontWeight="700">
            k-means O(nkt)
          </text>
          <text x="71" y="102" textAnchor="middle" fill="#FB923C" fontSize="15" fontWeight="800">
            +
          </text>
          <rect x="16" y="114" width="110" height="34" rx="8" fill="rgba(52,211,153,0.16)" stroke="rgba(52,211,153,0.45)" />
          <text x="71" y="135" textAnchor="middle" fill="#A7F3D0" fontSize="11.5" fontWeight="700">
            Hierarchical
          </text>
          <text x="71" y="173" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
            F₁ = 0.90
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
