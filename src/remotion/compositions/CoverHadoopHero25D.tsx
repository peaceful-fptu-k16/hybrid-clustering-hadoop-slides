import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

/* Helper to draw an isometric 3D cube centered at (cx, cy) */
const IsoCube: React.FC<{
  cx: number;
  cy: number;
  w: number;
  h: number;
  depth: number;
  topCol: string;
  leftCol: string;
  rightCol: string;
  label?: string;
  sub?: string;
}> = ({ cx, cy, w, h, depth, topCol, leftCol, rightCol, label, sub }) => {
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Floor Shadow */}
      <ellipse cx="0" cy={hh + depth + 8} rx={hw * 0.92} ry={hh * 0.7} fill="rgba(15,23,42,0.11)" />
      {/* Top Diamond */}
      <polygon points={`0,${-hh} ${hw},0 0,${hh} ${-hw},0`} fill={topCol} stroke="#FFFFFF" strokeWidth="1.2" />
      {/* Left Wall */}
      <polygon
        points={`${-hw},0 0,${hh} 0,${hh + depth} ${-hw},${depth}`}
        fill={leftCol}
        stroke="#FFFFFF"
        strokeWidth="1"
      />
      {/* Right Wall */}
      <polygon
        points={`${hw},0 0,${hh} 0,${hh + depth} ${hw},${depth}`}
        fill={rightCol}
        stroke="#FFFFFF"
        strokeWidth="1"
      />
      {label && (
        <text
          x="0"
          y="-2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontFamily='"JetBrains Mono", monospace'
          fontWeight="800"
        >
          {label}
        </text>
      )}
      {sub && (
        <g transform={`translate(0, ${hh + depth * 0.44})`}>
          <rect
            x={-54}
            y={-10}
            width={108}
            height={18}
            rx={6}
            fill="rgba(15, 23, 42, 0.82)"
            stroke="rgba(255, 255, 255, 0.55)"
            strokeWidth="0.9"
          />
          <text x="0" y="2.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
            {sub}
          </text>
        </g>
      )}
    </g>
  );
};

export const CoverHadoopHero25D: React.FC = () => {
  const frame = useCurrentFrame();

  /* Single-shot 3-tier assembly */
  const tier1 = interpolate(frame, [0, 38], [0.4, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tier2 = interpolate(frame, [20, 85], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pipeDraw = interpolate(frame, [45, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tier3 = interpolate(frame, [75, 145], [0.35, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const drop1 = interpolate(tier1, [0.4, 1], [-10, 0]);
  const drop2 = interpolate(tier2, [0.35, 1], [10, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 640" width="100%" height="100%">
        <defs>
          <radialGradient id="studioAura" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#FFEDD5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F8FAFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="320" cy="295" r="275" fill="url(#studioAura)" />

        {/* Subtle Isometric Floor Grid */}
        <g stroke="rgba(15,23,42,0.05)" strokeWidth="1">
          <line x1="80" y1="290" x2="320" y2="170" />
          <line x1="140" y1="330" x2="380" y2="210" />
          <line x1="200" y1="370" x2="440" y2="250" />
          <line x1="260" y1="410" x2="500" y2="290" />
          <line x1="560" y1="290" x2="320" y2="170" />
          <line x1="500" y1="330" x2="260" y2="210" />
          <line x1="440" y1="370" x2="200" y2="250" />
          <line x1="380" y1="410" x2="140" y2="290" />
        </g>

        {/* TIER 1 (TOP): 2.5D Input Weather Dataset Card */}
        <g transform={`translate(148, ${24 + drop1})`} opacity={tier1}>
          <rect x="0" y="6" width="344" height="72" rx="16" fill="#94A3B8" />
          <rect x="0" y="0" width="344" height="72" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
          <rect x="16" y="14" width="44" height="44" rx="12" fill="#E0F2FE" stroke="#7DD3FC" />
          <text x="38" y="34" textAnchor="middle" fill="#0284C7" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            NCDC
          </text>
          <text x="38" y="48" textAnchor="middle" fill="#0369A1" fontSize="10" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            1907
          </text>
          <text x="74" y="31" fill="#0F172A" fontSize="13.5" fontWeight="800">
            1. Đầu vào: Khí tượng NCDC
          </text>
          <text x="74" y="51" fill="#475569" fontSize="11.5" fontWeight="600">
            1.095 bản ghi · Tách cặp (Ngày, Nhiệt độ)
          </text>
        </g>

        {/* Downward Flow Arrows from Input to Hadoop Platform */}
        <g opacity={pipeDraw} strokeWidth="2.8" fill="none" strokeLinecap="round">
          <path d="M 270 102 C 250 132, 195 145, 175 182" stroke="#0284C7" strokeDasharray="6 5" />
          <path d="M 370 102 C 390 132, 445 145, 465 182" stroke="#059669" strokeDasharray="6 5" />
        </g>

        {/* TIER 2 (CENTER): 3D Isometric Hadoop MapReduce Platform */}
        <g transform={`translate(0, ${drop2})`} opacity={tier2}>
          {/* 3D Isometric Base Slab */}
          <polygon points="320,164 584,284 320,404 56,284" fill="rgba(15,23,42,0.09)" transform="translate(0, 18)" />
          <polygon points="56,284 320,404 320,420 56,300" fill="#CBD5E1" />
          <polygon points="584,284 320,404 320,420 584,300" fill="#94A3B8" />
          <polygon
            points="320,164 584,284 320,404 56,284"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="1.8"
          />
          <polygon
            points="320,178 556,284 320,390 84,284"
            fill="#F1F5F9"
            stroke="#CBD5E1"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />

          <text x="320" y="206" textAnchor="middle" fill="#475569" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            2. NỀN TẢNG HADOOP MAPREDUCE
          </text>

          {/* Left 3D Cube: k-means */}
          <IsoCube
            cx={176}
            cy={256}
            w={124}
            h={60}
            depth={42}
            topCol="#38BDF8"
            leftCol="#0284C7"
            rightCol="#0369A1"
            label="k-means"
            sub="Nhanh · 5 tháng"
          />

          {/* Right 3D Cube: Hierarchical */}
          <IsoCube
            cx={464}
            cy={256}
            w={124}
            h={60}
            depth={42}
            topCol="#34D399"
            leftCol="#059669"
            rightCol="#047857"
            label="Hierarchical"
            sub="Linh hoạt · 8 tháng"
          />

          {/* Converging Isometric Pipes into HashMap Core */}
          <g opacity={pipeDraw}>
            <line x1="218" y1="286" x2="274" y2="314" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="422" y1="286" x2="366" y2="314" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Center Front 3D Prism: Hybrid + HashMap Dedup */}
          <IsoCube
            cx={320}
            cy={312}
            w={146}
            h={70}
            depth={50}
            topCol="#FB923C"
            leftCol="#EA580C"
            rightCol="#C2410C"
            label="LÕI LAI HÓA"
            sub="HashMap khử trùng"
          />
        </g>

        {/* Downward Pipe to Output */}
        <line
          x1="320"
          y1="422"
          x2="320"
          y2="454"
          stroke="#EA580C"
          strokeWidth="3.5"
          opacity={tier3}
          strokeLinecap="round"
        />

        {/* TIER 3 (BOTTOM): 2.5D Extruded Output & KPI Tray */}
        <g transform="translate(38, 456)" opacity={tier3}>
          <rect x="0" y="7" width="564" height="150" rx="20" fill="#94A3B8" />
          <rect x="0" y="0" width="564" height="150" rx="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

          <text x="24" y="28" fill="#0F172A" fontSize="13" fontWeight="800">
            3. Kết quả Đầu ra: Phủ Đủ 12 Cụm Tháng &amp; Trích Nhiệt độ Cực đại
          </text>

          {/* 12 Mini 2.5D Month Blocks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const mx = 24 + i * 43.5;
            const isFeb = i === 1;
            const topBg = isFeb ? '#FEF3C7' : i % 2 === 0 ? '#E0F2FE' : '#ECFDF5';
            const lipBg = isFeb ? '#D97706' : i % 2 === 0 ? '#0284C7' : '#059669';
            return (
              <g key={i} transform={`translate(${mx}, 40)`}>
                <rect x="0" y="3" width="37" height="28" rx="6" fill={lipBg} />
                <rect x="0" y="0" width="37" height="28" rx="6" fill={topBg} stroke={lipBg} strokeWidth="1.2" />
                <text
                  x="18.5"
                  y="18"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10"
                  fontFamily='"JetBrains Mono", monospace'
                  fontWeight="800"
                >
                  T{String(i + 1).padStart(2, '0')}
                </text>
              </g>
            );
          })}

          {/* 3 Bottom 2.5D KPI Chips */}
          <g transform="translate(24, 84)">
            <rect x="0" y="3" width="162" height="50" rx="12" fill="#EA580C" />
            <rect x="0" y="0" width="162" height="50" rx="12" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.4" />
            <text x="81" y="19" textAnchor="middle" fill="#9A3412" fontSize="10" fontWeight="700">
              ĐỘ PHỦ CỤM
            </text>
            <text x="81" y="39" textAnchor="middle" fill="#EA580C" fontSize="18" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              12 / 12 tháng
            </text>
          </g>

          <g transform="translate(201, 84)">
            <rect x="0" y="3" width="162" height="50" rx="12" fill="#059669" />
            <rect x="0" y="0" width="162" height="50" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.4" />
            <text x="81" y="19" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">
              ĐIỂM F-MEASURE
            </text>
            <text x="81" y="39" textAnchor="middle" fill="#059669" fontSize="18" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              F₁ = 0.90
            </text>
          </g>

          <g transform="translate(378, 84)">
            <rect x="0" y="3" width="162" height="50" rx="12" fill="#0284C7" />
            <rect x="0" y="0" width="162" height="50" rx="12" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.4" />
            <text x="81" y="19" textAnchor="middle" fill="#075985" fontSize="10" fontWeight="700">
              THỜI GIAN CHẠY
            </text>
            <text x="81" y="39" textAnchor="middle" fill="#0284C7" fontSize="18" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              11 giây
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
