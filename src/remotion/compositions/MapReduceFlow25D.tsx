import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const STAGES = [
  {
    x: 20,
    w: 208,
    startF: 0,
    step: 'PHA 1',
    title: 'Đọc Tệp HDFS',
    role: '3 lần đo của ngày 01/01',
    col: '#0284C7',
    bg: '#F0F9FF',
    lines: ['06h sáng:  -0139', '13h chiều: -0117', '20h tối:   -0161'],
  },
  {
    x: 260,
    w: 222,
    startF: 50,
    step: 'PHA 2',
    title: 'Bộ Cắt Mapper',
    role: 'Lấy Ngày & Chia /10',
    col: '#4F46E5',
    bg: '#EEF2FF',
    lines: ['(01-01-1907, -13°)', '(01-01-1907, -11°)', '(01-01-1907, -16°)'],
  },
  {
    x: 514,
    w: 222,
    startF: 105,
    step: 'PHA 3',
    title: 'Phễu Gom Shuffle',
    role: 'Gom chung cùng 1 ngày',
    col: '#EA580C',
    bg: '#FFF7ED',
    lines: ['Khóa: 01-01-1907', 'Danh sách nhiệt độ:', '[-13°, -11°, -16°]'],
  },
  {
    x: 768,
    w: 204,
    startF: 160,
    step: 'PHA 4',
    title: 'Bộ Gộp Reducer',
    role: 'Phân cụm & Tìm Max',
    col: '#059669',
    bg: '#ECFDF5',
    lines: ['Gom cụm theo tháng', 'Khử trùng HashMap', 'MAX(-13, -11, -16)'],
  },
  {
    x: 1004,
    w: 156,
    startF: 210,
    step: 'PHA 5',
    title: 'Kết quả Xuất',
    role: 'Tệp part-0001',
    col: '#D97706',
    bg: '#FFFBEB',
    lines: ['01-01-1907', 'Cao nhất: -11°C', 'Đủ 12 cụm tháng'],
  },
];

export const MapReduceFlow25D: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 282" width="100%" height="100%">
        <text x="18" y="24" fill="#0F172A" fontSize="14.5" fontWeight="800">
          Dây chuyền 2.5D Hadoop MapReduce: Biến Dữ liệu Thô Thành Cụm &amp; Nhiệt Độ Cao Nhất
        </text>
        <rect x="854" y="6" width="308" height="26" rx="13" fill="#EEF2FF" stroke="#C7D2FE" />
        <text x="1008" y="23" textAnchor="middle" fill="#3730A3" fontSize="11.5" fontWeight="800">
          Khóa (Key) = Ngày · Giá trị (Value) = Nhiệt độ
        </text>

        {/* Conveyor Belt Rail */}
        <rect x="60" y="142" width="1040" height="16" rx="8" fill="#E2E8F0" stroke="#CBD5E1" />

        {/* Progressive Colored Flow Pipes */}
        {[0, 1, 2, 3].map((i) => {
          const xStart = STAGES[i].x + STAGES[i].w;
          const xEnd = STAGES[i + 1].x;
          const segProgress = interpolate(frame, [STAGES[i + 1].startF - 25, STAGES[i + 1].startF], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <g key={i}>
              {segProgress > 0 && (
                <line
                  x1={xStart}
                  y1="150"
                  x2={xStart + (xEnd - xStart) * segProgress}
                  y2="150"
                  stroke={STAGES[i + 1].col}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              )}
              <polygon
                points={`${xEnd - 9},143 ${xEnd - 1},150 ${xEnd - 9},157`}
                fill={segProgress >= 1 ? STAGES[i + 1].col : '#94A3B8'}
              />
            </g>
          );
        })}

        {/* 5 Compact Crisp Stage Modules */}
        {STAGES.map((st) => {
          const active = frame >= st.startF;
          return (
            <g key={st.title} transform={`translate(${st.x}, 42)`} opacity={active ? 1 : 0.38}>
              <rect x="0" y="4" width={st.w} height="206" rx="16" fill={active ? st.col : '#CBD5E1'} />
              <rect
                x="0"
                y="0"
                width={st.w}
                height="206"
                rx="16"
                fill={active ? st.bg : '#FFFFFF'}
                stroke={st.col}
                strokeWidth={active ? 2 : 1.3}
              />

              <rect x="14" y="12" width="64" height="22" rx="7" fill={st.col} />
              <text x="46" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {st.step}
              </text>

              <text x="14" y="54" fill="#0F172A" fontSize="15" fontWeight="800">
                {st.title}
              </text>
              <text x="14" y="72" fill={st.col} fontSize="11" fontWeight="700">
                {st.role}
              </text>

              <rect x="12" y="84" width={st.w - 24} height="108" rx="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
              {st.lines.map((ln, lIdx) => (
                <g key={lIdx}>
                  <text
                    x="20"
                    y={109 + lIdx * 30}
                    fill={lIdx === 0 ? '#0F172A' : '#334155'}
                    fontSize="11.5"
                    fontFamily='"JetBrains Mono", monospace'
                    fontWeight="700"
                  >
                    {ln}
                  </text>
                  {lIdx < 2 && <line x1="18" y1={119 + lIdx * 30} x2={st.w - 18} y2={119 + lIdx * 30} stroke="#F1F5F9" />}
                </g>
              ))}
            </g>
          );
        })}

        <text x="590" y="272" textAnchor="middle" fill="#475569" fontSize="11.5" fontWeight="700">
          Điểm mấu chốt: Code thật chia nguyên cho 10 (-0139 → -13°C), trái ngược ví dụ thập phân dương 13.9 trong bài viết
        </text>
      </svg>
    </AbsoluteFill>
  );
};
