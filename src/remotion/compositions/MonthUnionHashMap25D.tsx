import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { MONTH_DATA_1907 } from '../../data/deckData';

export const MonthUnionHashMap25D: React.FC = () => {
  const frame = useCurrentFrame();

  const loopFadeIn = interpolate(frame, [0, 12], [0.3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const loopFadeOut = interpolate(frame, [248, 260], [1, 0.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stageOpacity = Math.min(loopFadeIn, loopFadeOut);

  const kmAlpha = interpolate(frame, [0, 35], [0.4, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hierAlpha = interpolate(frame, [55, 90], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dedupAlpha = interpolate(frame, [115, 145], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeProg = interpolate(frame, [155, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ease = 1 - Math.pow(1 - mergeProg, 3);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 335" width="100%" height="100%" style={{ opacity: stageOpacity }}>
        <text x="22" y="28" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Giải Mã Trực Quan 2.5D (Hình 9, 10, 11): Vì Sao Hybrid Ra Đúng 1.095 Dòng Của 12 Tháng?
        </text>

        {/* Left 2.5D Tray: k-means (Fig. 9) */}
        <g opacity={kmAlpha}>
          <rect x="22" y="51" width="286" height="268" rx="18" fill="#0284C7" />
          <rect x="22" y="45" width="286" height="268" rx="18" fill="#F0F9FF" stroke="#38BDF8" strokeWidth="1.8" />
          <rect x="22" y="45" width="286" height="36" rx="18" fill="#0284C7" />
          <text x="165" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800">
            Khay A · k-means (5 tháng ngắn)
          </text>
          <text x="165" y="105" textAnchor="middle" fill="#0369A1" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            444 dòng
          </text>
          {[
            { m: 'Tháng 02 (84 dòng) ★ Trùng', feb: true },
            { m: 'Tháng 04 (90 dòng)', feb: false },
            { m: 'Tháng 06 (90 dòng)', feb: false },
            { m: 'Tháng 09 (90 dòng)', feb: false },
            { m: 'Tháng 11 (90 dòng)', feb: false },
          ].map((item, idx) => (
            <g key={item.m} transform={`translate(40, ${120 + idx * 36})`}>
              <rect x="0" y="2.5" width="250" height="28" rx="8" fill={item.feb ? '#D97706' : '#7DD3FC'} />
              <rect
                x="0"
                y="0"
                width="250"
                height="28"
                rx="8"
                fill={item.feb ? '#FEF3C7' : '#FFFFFF'}
                stroke={item.feb ? '#D97706' : '#BAE6FD'}
                strokeWidth="1.4"
              />
              <text
                x="125"
                y="18"
                textAnchor="middle"
                fill={item.feb ? '#92400E' : '#0369A1'}
                fontSize="11.5"
                fontWeight="800"
              >
                {item.m}
              </text>
            </g>
          ))}
        </g>

        {/* Middle 2.5D Tray: Hierarchical (Fig. 10) */}
        <g opacity={hierAlpha}>
          <rect x="326" y="51" width="296" height="268" rx="18" fill="#059669" />
          <rect x="326" y="45" width="296" height="268" rx="18" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.8" />
          <rect x="326" y="45" width="296" height="36" rx="18" fill="#059669" />
          <text x="474" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="800">
            Khay B · Hierarchical (7 tháng dài + T02)
          </text>
          <text x="474" y="105" textAnchor="middle" fill="#047857" fontSize="19" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            735 dòng
          </text>
          {['T01 (93)', 'T02 (84) ★', 'T03 (93)', 'T05 (93)', 'T07 (93)', 'T08 (93)', 'T10 (93)', 'T12 (93)'].map(
            (m, idx) => {
              const col = idx % 2;
              const row = Math.floor(idx / 2);
              const isFeb = idx === 1;
              return (
                <g key={m} transform={`translate(${344 + col * 134}, ${122 + row * 44})`}>
                  <rect x="0" y="3" width="126" height="34" rx="8" fill={isFeb ? '#D97706' : '#6EE7B7'} />
                  <rect
                    x="0"
                    y="0"
                    width="126"
                    height="34"
                    rx="8"
                    fill={isFeb ? '#FEF3C7' : '#FFFFFF'}
                    stroke={isFeb ? '#D97706' : '#A7F3D0'}
                    strokeWidth="1.4"
                  />
                  <text
                    x="63"
                    y="21"
                    textAnchor="middle"
                    fill={isFeb ? '#92400E' : '#047857'}
                    fontSize="11.5"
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

        {/* 3D Extruded HashMap Funnel Filter */}
        <g transform="translate(638, 126)" opacity={dedupAlpha}>
          <rect x="0" y="6" width="100" height="104" rx="16" fill="#9A3412" />
          <rect x="0" y="0" width="100" height="104" rx="16" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.6" />
          <text x="50" y="28" textAnchor="middle" fill="#FFEDD5" fontSize="11" fontWeight="800">
            GỘP 2 KHAY
          </text>
          <text x="50" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HashMap
          </text>
          <rect x="10" y="64" width="80" height="26" rx="7" fill="#FEF3C7" />
          <text x="50" y="81" textAnchor="middle" fill="#92400E" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            −84 (T02)
          </text>
        </g>

        {/* Right 2.5D Calendar Tray: Hybrid 12 Months (Fig. 11) */}
        <rect x="754" y="51" width="404" height="268" rx="18" fill="#C2410C" />
        <rect x="754" y="45" width="404" height="268" rx="18" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
        <rect x="754" y="45" width="404" height="36" rx="18" fill="#EA580C" />
        <text x="956" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
          Hình 11 · Hybrid = Đủ Trọn 12 Tháng (1.095 dòng)
        </text>
        <text x="956" y="103" textAnchor="middle" fill="#9A3412" fontSize="12.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          444 + 735 − 84 (Tháng 02 lặp) = 1.095 dòng
        </text>

        <g transform="translate(774, 118)">
          {MONTH_DATA_1907.map((item, idx) => {
            const col = idx % 4;
            const row = Math.floor(idx / 4);
            const both = item.inKmeans && item.inHier;
            const fillCol = both ? '#FEF3C7' : item.inKmeans ? '#E0F2FE' : '#D1FAE5';
            const lipCol = both ? '#D97706' : item.inKmeans ? '#0284C7' : '#059669';
            const textCol = both ? '#92400E' : item.inKmeans ? '#0369A1' : '#047857';

            /* Vertical-only popY guarantees 0 horizontal overlap */
            const popY = (1 - ease) * 6;

            return (
              <g
                key={item.month}
                transform={`translate(${col * 92}, ${row * 58 + popY})`}
                opacity={0.35 + 0.65 * ease}
              >
                <rect x="0" y="3.5" width="84" height="46" rx="10" fill={lipCol} />
                <rect
                  x="0"
                  y="0"
                  width="84"
                  height="46"
                  rx="10"
                  fill={fillCol}
                  stroke={lipCol}
                  strokeWidth={both ? 2 : 1.3}
                />
                <text
                  x="42"
                  y="19"
                  textAnchor="middle"
                  fill={textCol}
                  fontSize="11.5"
                  fontFamily='"JetBrains Mono", monospace'
                  fontWeight="800"
                >
                  Tháng {item.month.slice(0, 2)}
                </text>
                <text x="42" y="36" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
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
