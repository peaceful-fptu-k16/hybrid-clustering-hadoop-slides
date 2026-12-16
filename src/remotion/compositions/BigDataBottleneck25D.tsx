import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const BigDataBottleneck25D: React.FC = () => {
  const frame = useCurrentFrame();

  const barGrowth = interpolate(frame, [0, 85], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rdbmsReveal = interpolate(frame, [15, 95], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hdfsProgress = interpolate(frame, [25, 145], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const tiers = [
    { label: 'GB', sub: 'RDBMS OK', x: 52, h: 42, col: '#0284C7', bg: '#E0F2FE' },
    { label: 'TB', sub: 'Chậm dần', x: 122, h: 86, col: '#4F46E5', bg: '#E0E7FF' },
    { label: 'PB', sub: 'Nghẽn I/O', x: 192, h: 138, col: '#D97706', bg: '#FEF3C7' },
    { label: 'ZB', sub: 'Quá tải', x: 262, h: 192, col: '#E11D48', bg: '#FFE4E6' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 335" width="100%" height="100%">
        {/* Left Panel: Exponential Scale & RDBMS Bottleneck */}
        <rect x="20" y="16" width="514" height="302" rx="18" fill="#FFF8F8" stroke="#FECDD3" strokeWidth="1.5" />
        <text x="44" y="46" fill="#BE123C" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          NGHẼN CỔ CHAI: RDBMS ĐƠN NÚT KHI DỮ LIỆU TĂNG BẬC MŨ
        </text>

        {tiers.map((t, idx) => {
          const factor = interpolate(barGrowth, [idx * 0.14, Math.min(1, idx * 0.14 + 0.52)], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const safeH = Math.max(12, t.h * factor);
          const yTop = 258 - safeH;
          return (
            <g key={t.label}>
              <rect x={t.x} y={yTop} width="48" height={safeH} rx="8" fill={t.bg} stroke={t.col} strokeWidth="2" />
              <text x={t.x + 24} y="279" textAnchor="middle" fill="#0F172A" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {t.label}
              </text>
              <text x={t.x + 24} y="297" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
                {t.sub}
              </text>
            </g>
          );
        })}

        {/* RDBMS Alert Card (Settled, no shake) */}
        <g transform="translate(366, 114)" opacity={rdbmsReveal}>
          <rect x="0" y="0" width="144" height="126" rx="16" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2" />
          <text x="72" y="36" textAnchor="middle" fill="#BE123C" fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            RDBMS NODE
          </text>
          <text x="72" y="66" textAnchor="middle" fill="#E11D48" fontSize="22" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            99% I/O
          </text>
          <rect x="18" y="84" width="108" height="24" rx="12" fill="#FFE4E6" />
          <text x="72" y="100" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">
            Timeout / Spill
          </text>
        </g>

        {/* Center Bridge */}
        <g transform="translate(548, 140)" opacity={rdbmsReveal}>
          <rect x="0" y="0" width="92" height="54" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
          <text x="46" y="23" textAnchor="middle" fill="#C2410C" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            CHUYỂN DỊCH
          </text>
          <text x="46" y="42" textAnchor="middle" fill="#EA580C" fontSize="12.5" fontWeight="800">
            HADOOP →
          </text>
        </g>

        {/* Right Panel: Hadoop Distributed Flow */}
        <rect x="654" y="16" width="504" height="302" rx="18" fill="#F8FBFF" stroke="#BAE6FD" strokeWidth="1.5" />
        <text x="678" y="46" fill="#0369A1" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          GIẢI PHÁP HADOOP: CHIA BLOCK HDFS + PHÂN CỤM LAI
        </text>

        {[0, 1, 2, 3].map((nodeIdx) => {
          const ny = 76 + nodeIdx * 56;
          const lineLen = 205 * hdfsProgress;
          const dotX = 784 + 198 * hdfsProgress;
          return (
            <g key={nodeIdx} opacity={Math.min(1, hdfsProgress * 2.2)}>
              <rect x="678" y={ny} width="106" height="42" rx="10" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.5" />
              <text x="731" y={ny + 25} textAnchor="middle" fill="#0369A1" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
                Block #{nodeIdx + 1}
              </text>
              <line x1="784" y1={ny + 21} x2={784 + lineLen} y2={ny + 21} stroke={nodeIdx % 2 === 0 ? '#0284C7' : '#059669'} strokeWidth="2.5" />
              <circle cx={dotX} cy={ny + 21} r="5" fill={nodeIdx % 2 === 0 ? '#0284C7' : '#059669'} />
            </g>
          );
        })}

        {/* Settled Hybrid Box */}
        <g transform="translate(994, 90)" opacity={Math.max(0.25, hdfsProgress)}>
          <rect x="0" y="0" width="144" height="192" rx="16" fill="#FFFFFF" stroke="#FB923C" strokeWidth="2" />
          <text x="72" y="34" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HYBRID ENGINE
          </text>
          <rect x="16" y="50" width="112" height="34" rx="8" fill="#F0F9FF" stroke="#BAE6FD" />
          <text x="72" y="71" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="700">
            k-means O(nkt)
          </text>
          <text x="72" y="102" textAnchor="middle" fill="#EA580C" fontSize="15" fontWeight="800">
            +
          </text>
          <rect x="16" y="114" width="112" height="34" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="72" y="135" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="700">
            Hierarchical
          </text>
          <text x="72" y="174" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            F₁ = 0.90
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
