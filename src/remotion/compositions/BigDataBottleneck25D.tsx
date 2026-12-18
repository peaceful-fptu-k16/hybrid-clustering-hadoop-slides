import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

/* Cubic Bezier evaluation so dots stay 100% locked onto curved paths at every frame */
function evalCubic(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

/* Draw an extruded 3D Isometric Column Bar */
const IsoBar3D: React.FC<{
  x: number;
  baseY: number;
  w: number;
  h: number;
  topCol: string;
  frontCol: string;
  sideCol: string;
  label: string;
  sub: string;
}> = ({ x, baseY, w, h, topCol, frontCol, sideCol, label, sub }) => {
  const dx = 12;
  const dy = -8;
  const topY = baseY - h;
  return (
    <g>
      <polygon
        points={`${x + 4},${baseY + 4} ${x + w + 4},${baseY + 4} ${x + w + dx + 6},${baseY + dy + 4} ${x + dx + 6},${baseY + dy + 4}`}
        fill="rgba(15,23,42,0.11)"
      />
      <rect x={x} y={topY} width={w} height={h} fill={frontCol} stroke="#FFFFFF" strokeWidth="1" />
      <polygon
        points={`${x + w},${topY} ${x + w + dx},${topY + dy} ${x + w + dx},${baseY + dy} ${x + w},${baseY}`}
        fill={sideCol}
        stroke="#FFFFFF"
        strokeWidth="1"
      />
      <polygon
        points={`${x},${topY} ${x + dx},${topY + dy} ${x + w + dx},${topY + dy} ${x + w},${topY}`}
        fill={topCol}
        stroke="#FFFFFF"
        strokeWidth="1"
      />
      <text
        x={x + w / 2}
        y={baseY + 20}
        textAnchor="middle"
        fill="#0F172A"
        fontSize="13.5"
        fontFamily='"JetBrains Mono", monospace'
        fontWeight="800"
      >
        {label}
      </text>
      <text x={x + w / 2} y={baseY + 36} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
        {sub}
      </text>
    </g>
  );
};

/* 3D Cylinder Database Node */
const CylinderServer3D: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  h: number;
  topCol: string;
  bodyCol: string;
  strokeCol: string;
  title: string;
  status: string;
}> = ({ cx, cy, rx, h, topCol, bodyCol, strokeCol, title, status }) => {
  const ry = 14;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <ellipse cx="0" cy={h + 8} rx={rx * 0.95} ry={ry} fill="rgba(15,23,42,0.12)" />
      <path
        d={`M ${-rx},0 L ${-rx},${h} A ${rx},${ry} 0 0,0 ${rx},${h} L ${rx},0 Z`}
        fill={bodyCol}
        stroke={strokeCol}
        strokeWidth="1.8"
      />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={topCol} stroke={strokeCol} strokeWidth="1.8" />
      <ellipse cx="0" cy={h * 0.34} rx={rx} ry={ry} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      <text x="0" y={h * 0.52} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
        {title}
      </text>
      <text x="0" y={h * 0.78} textAnchor="middle" fill="#FFF1F2" fontSize="11" fontWeight="700">
        {status}
      </text>
    </g>
  );
};

export const BigDataBottleneck25D: React.FC = () => {
  const frame = useCurrentFrame();

  const barGrowth = interpolate(frame, [0, 70], [0.3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rdbmsReveal = interpolate(frame, [15, 75], [0.45, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const hdfsProgress = interpolate(frame, [25, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const easedFlow = 1 - Math.pow(1 - hdfsProgress, 2.2);

  const tiers = [
    { label: 'GB', sub: 'Ổn định', x: 48, h: 38, top: '#7DD3FC', front: '#0284C7', side: '#0369A1' },
    { label: 'TB', sub: 'Chậm dần', x: 118, h: 76, top: '#A5B4FC', front: '#4F46E5', side: '#3730A3' },
    { label: 'PB', sub: 'Nghẽn đĩa', x: 188, h: 120, top: '#FCD34D', front: '#D97706', side: '#B45309' },
    { label: 'ZB', sub: 'Tê liệt', x: 258, h: 164, top: '#FDA4AF', front: '#E11D48', side: '#9F1239' },
  ];

  const hdfsNodes = [
    { y: 60, title: 'Máy nút #1 (HDFS)', sub: 'Đọc phân mảnh 1', col: '#0284C7' },
    { y: 132, title: 'Máy nút #2 (HDFS)', sub: 'Đọc phân mảnh 2', col: '#059669' },
    { y: 204, title: 'Máy nút #3 (HDFS)', sub: 'Đọc phân mảnh 3', col: '#0284C7' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFD',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 1180 296" width="100%" height="100%">
        {/* Left Panel: RDBMS Bottleneck */}
        <rect x="14" y="8" width="520" height="280" rx="16" fill="#FFF8F9" stroke="#FDA4AF" strokeWidth="1.6" />
        <text x="36" y="34" fill="#BE123C" fontSize="13.5" fontWeight="800">
          1. MÔ HÌNH CŨ: 1 MÁY CHỦ RDBMS ĐƠN LẺ BỊ NGHẼN CỔ CHAI
        </text>

        {tiers.map((t, idx) => {
          const factor = interpolate(barGrowth, [idx * 0.12, Math.min(1, idx * 0.12 + 0.55)], [0.25, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <IsoBar3D
              key={t.label}
              x={t.x}
              baseY={232}
              w={40}
              h={Math.max(16, t.h * factor)}
              topCol={t.top}
              frontCol={t.front}
              sideCol={t.side}
              label={t.label}
              sub={t.sub}
            />
          );
        })}

        {/* Funnel Arrow into Single Overloaded Cylinder */}
        <path d="M 314 142 L 352 142" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" opacity={rdbmsReveal} />
        <polygon points="350,135 362,142 350,149" fill="#E11D48" opacity={rdbmsReveal} />

        <g opacity={rdbmsReveal}>
          <CylinderServer3D
            cx={436}
            cy={94}
            rx={64}
            h={112}
            topCol="#FB7185"
            bodyCol="#E11D48"
            strokeCol="#9F1239"
            title="1 MÁY RDBMS"
            status="Quá tải 99% I/O"
          />
          <rect x="364" y="230" width="144" height="38" rx="10" fill="#FFE4E6" stroke="#FDA4AF" />
          <text x="436" y="246" textAnchor="middle" fill="#9F1239" fontSize="10.5" fontWeight="800">
            1 đầu đọc/ghi duy nhất
          </text>
          <text x="436" y="261" textAnchor="middle" fill="#BE123C" fontSize="10" fontWeight="600">
            Không kịp khung thời gian
          </text>
        </g>

        {/* Center Bridge Badge */}
        <g transform="translate(546, 118)" opacity={rdbmsReveal}>
          <rect x="0" y="4" width="90" height="62" rx="14" fill="rgba(194, 65, 12, 0.2)" />
          <rect x="0" y="0" width="90" height="62" rx="14" fill="#FFF7ED" stroke="#FB923C" strokeWidth="1.8" />
          <text x="45" y="25" textAnchor="middle" fill="#9A3412" fontSize="10.5" fontWeight="800">
            GIẢI PHÁP
          </text>
          <text x="45" y="45" textAnchor="middle" fill="#EA580C" fontSize="13" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HADOOP →
          </text>
        </g>

        {/* Right Panel: Hadoop Distributed + Hybrid */}
        <rect x="648" y="8" width="518" height="280" rx="16" fill="#F4FAFF" stroke="#7DD3FC" strokeWidth="1.6" />
        <text x="670" y="34" fill="#0369A1" fontSize="13.5" fontWeight="800">
          2. HƯỚNG ĐỀ XUẤT: CHIA TẢI SONG SONG HDFS + PHÂN CỤM LAI
        </text>

        {/* 3 Parallel Worker Nodes with EXACTLY Synced Cubic Bezier Connectors */}
        {hdfsNodes.map((node, i) => {
          const sy = node.y + 27;
          const p0: [number, number] = [830, sy];
          const p1: [number, number] = [900, sy];
          const p2: [number, number] = [900, 159];
          const p3: [number, number] = [966, 159];
          const pathD = `M ${p0[0]},${p0[1]} C ${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`;
          const [dotX, dotY] = evalCubic(p0, p1, p2, p3, easedFlow);

          return (
            <g key={i}>
              <rect x="672" y={node.y + 3} width="158" height="54" rx="12" fill="rgba(15, 23, 42, 0.08)" />
              <rect x="672" y={node.y} width="158" height="54" rx="12" fill="#FFFFFF" stroke={node.col} strokeWidth="1.6" />
              <rect x="672" y={node.y} width="6" height="54" rx="3" fill={node.col} />
              <text x="754" y={node.y + 23} textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
                {node.title}
              </text>
              <text x="754" y={node.y + 41} textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="600">
                {node.sub}
              </text>

              <circle cx={p0[0]} cy={p0[1]} r="3.5" fill={node.col} />
              <path d={pathD} fill="none" stroke={node.col} strokeOpacity="0.18" strokeWidth="2.5" strokeDasharray="4 4" />
              <path
                d={pathD}
                pathLength={100}
                fill="none"
                stroke={node.col}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={100 * (1 - easedFlow)}
              />
              <circle cx={dotX} cy={dotY} r="5.2" fill={node.col} stroke="#FFFFFF" strokeWidth="1.8" />
            </g>
          );
        })}

        {/* Intake Hub Socket on Hybrid Box */}
        <circle cx="966" cy="159" r="5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.8" opacity={Math.max(0.4, easedFlow)} />

        {/* Right Hybrid Core Box */}
        <g transform="translate(970, 56)" opacity={Math.max(0.78, easedFlow)}>
          <rect x="0" y="5" width="174" height="206" rx="16" fill="rgba(194, 65, 12, 0.14)" />
          <rect x="0" y="0" width="174" height="206" rx="16" fill="#FFFFFF" stroke="#FB923C" strokeWidth="1.8" />
          <rect x="14" y="13" width="146" height="26" rx="8" fill="#FFEDD5" />
          <text x="87" y="30" textAnchor="middle" fill="#C2410C" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            BỘ PHÂN CỤM LAI
          </text>

          <rect x="16" y="50" width="142" height="44" rx="10" fill="#F0F9FF" stroke="#7DD3FC" />
          <text x="87" y="68" textAnchor="middle" fill="#0369A1" fontSize="11.5" fontWeight="800">
            B1: k-means
          </text>
          <text x="87" y="85" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
            Tạo cụm nhanh ban đầu
          </text>

          <text x="87" y="111" textAnchor="middle" fill="#EA580C" fontSize="16" fontWeight="800">
            +
          </text>

          <rect x="16" y="118" width="142" height="44" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="87" y="136" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="800">
            B2: Hierarchical
          </text>
          <text x="87" y="153" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="600">
            Gom tiếp phần còn thiếu
          </text>

          <text x="87" y="187" textAnchor="middle" fill="#EA580C" fontSize="12" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            Đạt F₁ = 0.90 (12 cụm)
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
