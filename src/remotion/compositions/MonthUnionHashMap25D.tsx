import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { MONTH_DATA_1907 } from '../../data/deckData';

export const MonthUnionHashMap25D: React.FC = () => {
  const frame = useCurrentFrame();

  /* 4 explicit Single-Shot Set-Union Steps (runs ONCE f=0..240) */
  const kmAlpha = interpolate(frame, [0, 35], [0.4, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hierAlpha = interpolate(frame, [55, 90], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dedupAlpha = interpolate(frame, [115, 145], [0.3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeProg = interpolate(frame, [155, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ease = 1 - Math.pow(1 - mergeProg, 3);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 335" width="100%" height="100%">
        <text x="24" y="30" fill="#0F172A" fontSize="14.5" fontWeight="800">
          GIẢI MÃ FIGS 9, 10 &amp; 11: HYBRID = PHÉP HỢP 12 THÁNG − KHỬ TRÙNG THÁNG 02-1907
        </text>

        {/* Left Card: k-means (Fig. 9) */}
        <g opacity={kmAlpha}>
          <rect x="24" y="48" width="286" height="270" rx="18" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.6" />
          <rect x="24" y="48" width="286" height="36" rx="18" fill="#0284C7" />
          <text x="167" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800">
            Fig. 9 · k-means (5 tháng &lt; 31 ngày)
          </text>
          <text x="167" y="108" textAnchor="middle" fill="#0369A1" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            444 bản ghi
          </text>
          {['02-1907 (84)', '04-1907 (90)', '06-1907 (90)', '09-1907 (90)', '11-1907 (90)'].map((m, idx) => {
            const isFeb = idx === 0;
            return (
              <g key={m} transform={`translate(44, ${124 + idx * 36})`}>
                <rect
                  x="0"
                  y="0"
                  width="246"
                  height="28"
                  rx="8"
                  fill={isFeb ? '#FEF3C7' : '#FFFFFF'}
                  stroke={isFeb ? '#D97706' : '#BAE6FD'}
                  strokeWidth={isFeb ? 1.6 : 1}
                />
                <text
                  x="123"
                  y="18"
                  textAnchor="middle"
                  fill={isFeb ? '#92400E' : '#0369A1'}
                  fontSize="11.5"
                  fontFamily='"JetBrains Mono", monospace'
                  fontWeight="800"
                >
                  {m}
                </text>
              </g>
            );
          })}
        </g>

        {/* Middle Card: Hierarchical (Fig. 10) */}
        <g opacity={hierAlpha}>
          <rect x="330" y="48" width="296" height="270" rx="18" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
          <rect x="330" y="48" width="296" height="36" rx="18" fill="#059669" />
          <text x="478" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800">
            Fig. 10 · Hierarchical (8 tháng)
          </text>
          <text x="478" y="108" textAnchor="middle" fill="#047857" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            735 bản ghi
          </text>
          {['01-1907 (93)', '02-1907 (84)', '03-1907 (93)', '05-1907 (93)', '07-1907 (93)', '08-1907 (93)', '10-1907 (93)', '12-1907 (93)'].map(
            (m, idx) => {
              const col = idx % 2;
              const row = Math.floor(idx / 2);
              const isFeb = idx === 1;
              return (
                <g key={m} transform={`translate(${348 + col * 134}, ${126 + row * 44})`}>
                  <rect
                    x="0"
                    y="0"
                    width="126"
                    height="34"
                    rx="8"
                    fill={isFeb ? '#FEF3C7' : '#FFFFFF'}
                    stroke={isFeb ? '#D97706' : '#A7F3D0'}
                    strokeWidth={isFeb ? 1.6 : 1}
                  />
                  <text
                    x="63"
                    y="21"
                    textAnchor="middle"
                    fill={isFeb ? '#92400E' : '#047857'}
                    fontSize="11"
                    fontFamily='"JetBrains Mono", monospace'
                    fontWeight="800"
                  >
                    {m}
                  </text>
                </g>
              );
            }
          )}
        </g>

        {/* HashMap Merge Connector */}
        <g transform="translate(642, 134)" opacity={dedupAlpha}>
          <rect x="0" y="0" width="96" height="92" rx="16" fill="#EA580C" />
          <text x="48" y="34" textAnchor="middle" fill="#FFEDD5" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HashMap
          </text>
          <text x="48" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            A ∪ B
          </text>
          <text x="48" y="74" textAnchor="middle" fill="#FEF3C7" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            −84 (T02)
          </text>
        </g>

        {/* Right Box: Hybrid 12 Months Calendar (Fig. 11) */}
        <rect x="754" y="48" width="400" height="270" rx="18" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
        <rect x="754" y="48" width="400" height="36" rx="18" fill="#EA580C" />
        <text x="954" y="71" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          Fig. 11 · Hybrid = Đủ 12 Tháng (1.095 bản ghi)
        </text>
        <text x="954" y="106" textAnchor="middle" fill="#C2410C" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          444 + 735 − 84 = 1.095 bản ghi (~100 KB)
        </text>

        <g transform="translate(772, 122)">
          {MONTH_DATA_1907.map((item, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const both = item.inKmeans && item.inHier;
            const fillCol = both ? '#FEF3C7' : item.inKmeans ? '#E0F2FE' : '#D1FAE5';
            const strokeCol = both ? '#D97706' : item.inKmeans ? '#0284C7' : '#059669';
            const textCol = both ? '#92400E' : item.inKmeans ? '#0369A1' : '#047857';

            /* Vertical-only popY ensures 0 horizontal overlap on all frames */
            const popY = (1 - ease) * 6;

            return (
              <g
                key={item.month}
                transform={`translate(${col * 92}, ${row * 58 + popY})`}
                opacity={0.35 + 0.65 * ease}
              >
                <rect
                  x="0"
                  y="0"
                  width="84"
                  height="48"
                  rx="10"
                  fill={fillCol}
                  stroke={strokeCol}
                  strokeWidth={both ? 2 : 1.3}
                />
                <text
                  x="42"
                  y="20"
                  textAnchor="middle"
                  fill={textCol}
                  fontSize="11.5"
                  fontFamily='"JetBrains Mono", monospace'
                  fontWeight="800"
                >
                  T{item.month.slice(0, 2)}
                </text>
                <text x="42" y="38" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                  {item.count} dòng
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
