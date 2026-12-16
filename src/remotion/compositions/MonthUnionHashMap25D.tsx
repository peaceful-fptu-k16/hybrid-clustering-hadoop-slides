import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { MONTH_DATA_1907 } from '../../data/deckData';

export const MonthUnionHashMap25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 300;

  const mergeProg = interpolate(loop, [25, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ease = 1 - Math.pow(1 - mergeProg, 3);
  const pulseFeb = 0.5 + 0.5 * Math.sin((frame / 14) * Math.PI * 2);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 335" width="100%" height="100%">
        <text x="26" y="30" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          GIẢI MÃ FIGS 9, 10 &amp; 11: HYBRID = PHÉP HỢP 12 THÁNG − KHỬ TRÙNG THÁNG 02-1907
        </text>

        {/* Left Card: k-means (Fig. 9) */}
        <rect x="26" y="48" width="286" height="270" rx="18" fill="rgba(10,30,52,0.88)" stroke="rgba(56,189,248,0.45)" strokeWidth="1.8" />
        <rect x="26" y="48" width="286" height="36" rx="18" fill="rgba(56,189,248,0.22)" />
        <text x="169" y="71" textAnchor="middle" fill="#BAE6FD" fontSize="12.5" fontWeight="800">
          Fig. 9 · k-means (5 tháng &lt; 31 ngày)
        </text>
        <text x="169" y="108" textAnchor="middle" fill="#38BDF8" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          444 bản ghi
        </text>
        {['02-1907 (84)', '04-1907 (90)', '06-1907 (90)', '09-1907 (90)', '11-1907 (90)'].map((m, idx) => {
          const isFeb = idx === 0;
          return (
            <g key={m} transform={`translate(46, ${124 + idx * 36})`}>
              <rect
                x="0"
                y="0"
                width="246"
                height="28"
                rx="8"
                fill={isFeb ? 'rgba(251,191,36,0.22)' : 'rgba(15,23,42,0.85)'}
                stroke={isFeb ? '#FBBF24' : 'rgba(56,189,248,0.35)'}
                strokeWidth={isFeb ? 1.8 : 1}
              />
              <text
                x="123"
                y="18"
                textAnchor="middle"
                fill={isFeb ? '#FDE68A' : '#E0F2FE'}
                fontSize="11.5"
                fontFamily='"JetBrains Mono", monospace'
                fontWeight="800"
              >
                {m}
              </text>
            </g>
          );
        })}

        {/* Middle Card: Hierarchical (Fig. 10) */}
        <rect x="332" y="48" width="296" height="270" rx="18" fill="rgba(8,34,30,0.88)" stroke="rgba(52,211,153,0.45)" strokeWidth="1.8" />
        <rect x="332" y="48" width="296" height="36" rx="18" fill="rgba(52,211,153,0.22)" />
        <text x="480" y="71" textAnchor="middle" fill="#A7F3D0" fontSize="12.5" fontWeight="800">
          Fig. 10 · Hierarchical (8 tháng)
        </text>
        <text x="480" y="108" textAnchor="middle" fill="#34D399" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          735 bản ghi
        </text>
        {['01-1907 (93)', '02-1907 (84)', '03-1907 (93)', '05-1907 (93)', '07-1907 (93)', '08-1907 (93)', '10-1907 (93)', '12-1907 (93)'].map(
          (m, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const isFeb = idx === 1;
            return (
              <g key={m} transform={`translate(${350 + col * 134}, ${126 + row * 44})`}>
                <rect
                  x="0"
                  y="0"
                  width="126"
                  height="34"
                  rx="8"
                  fill={isFeb ? 'rgba(251,191,36,0.22)' : 'rgba(15,23,42,0.85)'}
                  stroke={isFeb ? '#FBBF24' : 'rgba(52,211,153,0.35)'}
                  strokeWidth={isFeb ? 1.8 : 1}
                />
                <text
                  x="63"
                  y="21"
                  textAnchor="middle"
                  fill={isFeb ? '#FDE68A' : '#D1FAE5'}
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

        {/* HashMap Merge Connector */}
        <g transform="translate(644, 134)">
          <rect x="0" y="0" width="96" height="92" rx="16" fill="rgba(44,20,10,0.92)" stroke="#FB923C" strokeWidth="2" />
          <text x="48" y="34" textAnchor="middle" fill="#FDBA74" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HashMap
          </text>
          <text x="48" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            A ∪ B
          </text>
          <text x="48" y="74" textAnchor="middle" fill="#FB923C" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            −84 (T02)
          </text>
        </g>

        {/* Right Box: Hybrid 12 Months Calendar (Fig. 11) */}
        <rect x="756" y="48" width="398" height="270" rx="18" fill="rgba(26,16,24,0.9)" stroke="rgba(251,146,60,0.55)" strokeWidth="2" />
        <rect x="756" y="48" width="398" height="36" rx="18" fill="rgba(251,146,60,0.24)" />
        <text x="955" y="71" textAnchor="middle" fill="#FED7AA" fontSize="13" fontWeight="800">
          Fig. 11 · Hybrid = Đủ 12 Tháng (1.095 bản ghi)
        </text>
        <text x="955" y="106" textAnchor="middle" fill="#FDBA74" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          444 + 735 − 84 = 1.095 bản ghi (~100 KB)
        </text>

        <g transform="translate(774, 122)">
          {MONTH_DATA_1907.map((item, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const both = item.inKmeans && item.inHier;
            const fillCol = both
              ? 'rgba(251,191,36,0.2)'
              : item.inKmeans
              ? 'rgba(56,189,248,0.16)'
              : 'rgba(52,211,153,0.16)';
            const strokeCol = both ? '#FBBF24' : item.inKmeans ? '#38BDF8' : '#34D399';
            const textCol = both ? '#FDE68A' : item.inKmeans ? '#BAE6FD' : '#A7F3D0';

            /* Vertical-only popY guarantees zero horizontal pair overlap on all frames */
            const popY = (1 - ease) * 6;

            return (
              <g
                key={item.month}
                transform={`translate(${col * 92}, ${row * 58 + popY})`}
                opacity={0.4 + 0.6 * ease}
              >
                <rect
                  x="0"
                  y="0"
                  width="84"
                  height="48"
                  rx="10"
                  fill={fillCol}
                  stroke={strokeCol}
                  strokeWidth={both ? 1.8 + pulseFeb * 1.4 : 1.3}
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
                <text x="42" y="38" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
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
