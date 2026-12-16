import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const STAGES = [
  { x: 24, w: 206, startF: 0, title: '1. HDFS InputSplit', badge: 'Raw 1907', col: '#0284C7', bg: '#F0F9FF', lines: ['06:00  -0139 (Q=1)', '13:00  -0117 (Q=1)', '20:00  -0161 (Q=1)'] },
  { x: 262, w: 222, startF: 50, title: '2. Mapper Node', badge: 'Parse + /10', col: '#4F46E5', bg: '#EEF2FF', lines: ['(01-01-1907, -13)', '(01-01-1907, -11)', '(01-01-1907, -16)'] },
  { x: 516, w: 220, startF: 105, title: '3. Shuffle & Sort', badge: 'Group Key', col: '#EA580C', bg: '#FFF7ED', lines: ['Key: "01-01-1907"', 'Values:', '[-13, -11, -16]'] },
  { x: 768, w: 204, startF: 160, title: '4. Reducer', badge: 'Cluster & Max', col: '#059669', bg: '#ECFDF5', lines: ['k-means / Hier.', 'HashMap Dedup', 'MAX(-13,-11,-16)'] },
  { x: 1004, w: 152, startF: 210, title: '5. HDFS Out', badge: 'part-0001', col: '#D97706', bg: '#FFFBEB', lines: ['01-01-1907', 'Max = -11°C', '12 Tháng OK'] },
];

export const MapReduceFlow25D: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 350" width="100%" height="100%">
        <text x="24" y="32" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Luồng Xử lý Phân tán Hadoop MapReduce từng Pha (Fig. 3 → Fig. 4)
        </text>
        <rect x="888" y="13" width="268" height="28" rx="14" fill="#F0F9FF" stroke="#BAE6FD" />
        <text x="1022" y="31" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Key: Text Date · Val: IntWritable
        </text>

        {/* Single-shot Progressive Stage Conduits */}
        {[0, 1, 2, 3].map((i) => {
          const xStart = STAGES[i].x + STAGES[i].w;
          const xEnd = STAGES[i + 1].x;
          const segProgress = interpolate(frame, [STAGES[i + 1].startF - 25, STAGES[i + 1].startF], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <g key={i}>
              <line x1={xStart} y1="184" x2={xEnd} y2="184" stroke="#E2E8F0" strokeWidth="3" />
              {segProgress > 0 && (
                <line
                  x1={xStart}
                  y1="184"
                  x2={xStart + (xEnd - xStart) * segProgress}
                  y2="184"
                  stroke={STAGES[i + 1].col}
                  strokeWidth="3"
                />
              )}
              {segProgress > 0 && segProgress < 1 && (
                <circle cx={xStart + (xEnd - xStart) * segProgress} cy="184" r="5" fill={STAGES[i + 1].col} />
              )}
            </g>
          );
        })}

        {/* 5 Light Cards */}
        {STAGES.map((st) => {
          const active = frame >= st.startF;
          const opacity = active ? 1 : 0.35;
          return (
            <g key={st.title} transform={`translate(${st.x}, 60)`} opacity={opacity}>
              <rect
                x="0"
                y="0"
                width={st.w}
                height="244"
                rx="18"
                fill={active ? st.bg : '#F8FAFC'}
                stroke={st.col}
                strokeOpacity={active ? 0.85 : 0.3}
                strokeWidth={active ? 2 : 1.2}
              />
              <rect x="14" y="16" width={st.w - 28} height="30" rx="9" fill="#FFFFFF" stroke={st.col} strokeOpacity="0.3" />
              <text x={st.w / 2} y="36" textAnchor="middle" fill={st.col} fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {st.badge}
              </text>
              <text x="16" y="72" fill="#0F172A" fontSize="13.5" fontWeight="800">
                {st.title}
              </text>

              <rect x="14" y="88" width={st.w - 28} height="136" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
              {st.lines.map((ln, lIdx) => (
                <text
                  key={lIdx}
                  x="24"
                  y={120 + lIdx * 34}
                  fill={lIdx === 0 ? '#0F172A' : '#475569'}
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

        <text x="590" y="334" textAnchor="middle" fill="#475569" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Lưu ý kiểm toán: Code chia nguyên /10 (-0139 ÷ 10 = -13) nhưng text ví dụ lại ghi 13.9 dương
        </text>
      </svg>
    </AbsoluteFill>
  );
};
