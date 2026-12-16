import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const MapReduceFlow25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 270;

  const p1 = (loop % 90) / 90;
  const p2 = ((loop + 30) % 90) / 90;

  const stages = [
    { x: 26, w: 206, title: '1. HDFS InputSplit', badge: 'Raw 1907', col: '#38BDF8', lines: ['06:00  -0139 (Q=1)', '13:00  -0117 (Q=1)', '20:00  -0161 (Q=1)'] },
    { x: 264, w: 222, title: '2. Mapper Node', badge: 'Parse + /10', col: '#818CF8', lines: ['(01-01-1907, -13)', '(01-01-1907, -11)', '(01-01-1907, -16)'] },
    { x: 518, w: 220, title: '3. Shuffle & Sort', badge: 'Group Key', col: '#FB923C', lines: ['Key: "01-01-1907"', 'Values:', '[-13, -11, -16]'] },
    { x: 770, w: 204, title: '4. Reducer', badge: 'Cluster & Max', col: '#34D399', lines: ['k-means / Hier.', 'HashMap Dedup', 'MAX(-13,-11,-16)'] },
    { x: 1004, w: 150, title: '5. HDFS Out', badge: 'part-0001', col: '#FBBF24', lines: ['01-01-1907', 'Max = -11°C', '12 Tháng OK'] },
  ];

  const activeIdx = Math.floor((loop / 270) * 5);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 350" width="100%" height="100%">
        <text x="26" y="34" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          Kiến trúc Thực thi Hadoop MapReduce — Mapper → Shuffle → Reducer (Fig. 3 → Fig. 4)
        </text>
        <rect x="888" y="14" width="266" height="28" rx="14" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.4)" />
        <text x="1021" y="32" textAnchor="middle" fill="#7DD3FC" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Key: Text Date · Val: IntWritable
        </text>

        {/* Conduit Lines & Traveling Telemetry Dots */}
        {[0, 1, 2, 3].map((i) => {
          const xStart = stages[i].x + stages[i].w;
          const xEnd = stages[i + 1].x;
          const dotX = xStart + (xEnd - xStart) * p1;
          const dotX2 = xStart + (xEnd - xStart) * p2;
          return (
            <g key={i}>
              <line x1={xStart} y1="184" x2={xEnd} y2="184" stroke="rgba(148,163,184,0.35)" strokeWidth="3" />
              <circle cx={dotX} cy="184" r="5" fill={stages[i].col} />
              <circle cx={dotX2} cy="184" r="3.5" fill="#FFFFFF" />
            </g>
          );
        })}

        {/* 5 Pipeline Cards */}
        {stages.map((st, idx) => {
          const active = idx === activeIdx;
          return (
            <g key={st.title} transform={`translate(${st.x}, 62)`}>
              <rect
                x="0"
                y="0"
                width={st.w}
                height="244"
                rx="18"
                fill={active ? 'rgba(15,28,56,0.95)' : 'rgba(9,16,34,0.88)'}
                stroke={st.col}
                strokeOpacity={active ? 0.95 : 0.42}
                strokeWidth={active ? 2.4 : 1.4}
              />
              <rect x="14" y="16" width={st.w - 28} height="30" rx="9" fill={st.col} fillOpacity="0.18" />
              <text x={st.w / 2} y="36" textAnchor="middle" fill={st.col} fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {st.badge}
              </text>
              <text x="16" y="72" fill="#FFFFFF" fontSize="13.5" fontWeight="800">
                {st.title}
              </text>

              <rect x="14" y="88" width={st.w - 28} height="136" rx="12" fill="rgba(3,6,12,0.75)" stroke="rgba(255,255,255,0.08)" />
              {st.lines.map((ln, lIdx) => (
                <text
                  key={lIdx}
                  x="24"
                  y={120 + lIdx * 34}
                  fill={lIdx === 0 ? '#E2E8F0' : '#94A3B8'}
                  fontSize="11.5"
                  fontFamily='"JetBrains Mono", monospace'
                  fontWeight="700"
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        <text x="590" y="336" textAnchor="middle" fill="#94A3B8" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Chú ý: Code chia nguyên /10 (-0139 ÷ 10 = -13) nhưng text ví dụ lại ghi thập phân dương 13.9
        </text>
      </svg>
    </AbsoluteFill>
  );
};
