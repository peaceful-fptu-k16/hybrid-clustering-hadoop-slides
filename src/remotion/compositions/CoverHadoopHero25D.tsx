import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

/**
 * Evaluate point on a Cubic Bezier curve at parameter t in [0, 1]
 */
function cubicPt(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  const x =
    u * u * u * p0[0] +
    3 * u * u * t * p1[0] +
    3 * u * t * t * p2[0] +
    t * t * t * p3[0];
  const y =
    u * u * u * p0[1] +
    3 * u * u * t * p1[1] +
    3 * u * t * t * p2[1] +
    t * t * t * p3[1];
  return [x, y];
}

/**
 * Realistic 3D Isometric Server Tower (metallic chassis, stacked drive blades,
 * ventilation louvers, specular edge lighting, status LEDs, and soft floor shadow).
 */
const IsoServerTower3D: React.FC<{
  cx: number;
  cy: number;
  accent: string;
  accentLight: string;
  title: string;
  sub: string;
  pulse: number;
}> = ({ cx, cy, accent, accentLight, title, sub, pulse }) => {
  const hw = 54;
  const hh = 26;
  const depth = 68;
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Ambient Occlusion Floor Shadow */}
      <polygon
        points={`0,${hh + depth + 16} ${hw + 14},${depth + 10} 0,${depth - hh + 6} ${-hw - 10},${depth + 12}`}
        fill="rgba(15, 23, 42, 0.14)"
      />

      {/* Base Metallic Pedestal */}
      <polygon
        points={`${-hw},${depth - 6} 0,${hh + depth - 6} 0,${hh + depth + 4} ${-hw},${depth + 4}`}
        fill="#334155"
      />
      <polygon
        points={`${hw},${depth - 6} 0,${hh + depth - 6} 0,${hh + depth + 4} ${hw},${depth + 4}`}
        fill="#1E293B"
      />

      {/* Left Chassis Wall (Lit Metallic Slate) */}
      <polygon
        points={`${-hw},0 0,${hh} 0,${hh + depth - 6} ${-hw},${depth - 6}`}
        fill="url(#chassisLeft)"
        stroke="#475569"
        strokeWidth="0.9"
      />

      {/* Right Chassis Wall (Deep Shaded Slate) */}
      <polygon
        points={`${hw},0 0,${hh} 0,${hh + depth - 6} ${hw},${depth - 6}`}
        fill="url(#chassisRight)"
        stroke="#1E293B"
        strokeWidth="0.9"
      />

      {/* Top Anodized Cap with Specular Highlight */}
      <polygon
        points={`0,${-hh} ${hw},0 0,${hh} ${-hw},0`}
        fill="url(#chassisTop)"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />
      {/* Top Glowing Accent Strip */}
      <polygon
        points={`0,${-hh + 7} ${hw - 14},0 0,${hh - 7} ${-hw + 14},0`}
        fill={accentLight}
        fillOpacity="0.22"
        stroke={accent}
        strokeWidth="1.3"
      />

      {/* 3 Stacked Server Drive Blades on Left Face */}
      {[12, 29, 46].map((dy, idx) => (
        <g key={dy}>
          <line
            x1={-hw + 7}
            y1={dy}
            x2={-7}
            y2={dy + hh - 3}
            stroke="#0F172A"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <line
            x1={-hw + 10}
            y1={dy + 1}
            x2={-16}
            y2={dy + hh - 7}
            stroke="#334155"
            strokeWidth="1.4"
          />
          {/* Live Glowing Status LED */}
          <circle
            cx={-11}
            cy={dy + hh - 5}
            r="2.6"
            fill={idx === 0 ? '#22C55E' : accentLight}
            opacity={0.65 + 0.35 * Math.sin(pulse + idx * 1.4)}
          />
        </g>
      ))}

      {/* Ventilation Louver Slits on Right Face */}
      {[14, 24, 34, 44, 54].map((dy) => (
        <line
          key={dy}
          x1={9}
          y1={dy + hh - 4}
          x2={hw - 9}
          y2={dy + 2}
          stroke="rgba(148, 163, 184, 0.35)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {/* Crisp Top Label */}
      <text
        x="0"
        y="3"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="10.5"
        fontFamily='"JetBrains Mono", monospace'
        fontWeight="800"
      >
        {title}
      </text>

      {/* Clean Floating Tag Underneath */}
      <g transform={`translate(0, ${hh + depth + 16})`}>
        <rect
          x="-48"
          y="-9"
          width="96"
          height="19"
          rx="6"
          fill="#FFFFFF"
          stroke={accent}
          strokeWidth="1.2"
        />
        <text x="0" y="3.5" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">
          {sub}
        </text>
      </g>
    </g>
  );
};

export const CoverHadoopHero25D: React.FC = () => {
  const frame = useCurrentFrame();
  // Smooth continuous 180-frame cycle (6 seconds @ 30fps)
  const loopT = (frame % 180) / 180;
  const pulse = loopT * Math.PI * 2;
  const packet1 = (loopT * 1.5) % 1;
  const packet2 = ((loopT * 1.5) + 0.33) % 1;
  const packet3 = ((loopT * 1.5) + 0.66) % 1;

  const coreFloat = Math.sin(pulse) * 2.5;

  // Optical fiber paths from 3 DataNodes cleanly into Hybrid Core (starting cleanly below floating pills)
  const pLeft: [[number, number], [number, number], [number, number], [number, number]] = [
    [164, 324],
    [164, 362],
    [252, 358],
    [278, 374],
  ];
  const pMid: [[number, number], [number, number], [number, number], [number, number]] = [
    [320, 278],
    [320, 312],
    [320, 326],
    [320, 344],
  ];
  const pRight: [[number, number], [number, number], [number, number], [number, number]] = [
    [476, 324],
    [476, 362],
    [388, 358],
    [362, 374],
  ];

  const dotL = cubicPt(...pLeft, packet1);
  const dotM = cubicPt(...pMid, packet2);
  const dotR = cubicPt(...pRight, packet3);

  const outT = (loopT * 1.5 + 0.2) % 1;
  const outY = interpolate(outT, [0, 1], [456, 514]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFD',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 640" width="100%" height="100%">
        <defs>
          <radialGradient id="studioLight" cx="50%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#F1F5F9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F8FAFD" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="slabTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          <linearGradient id="chassisTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="chassisLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="chassisRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="coreTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="coreLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#9A3412" />
          </linearGradient>
          <linearGradient id="coreRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C2410C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>

          <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft Studio Lighting Backdrop */}
        <circle cx="320" cy="295" r="295" fill="url(#studioLight)" />

        {/* Architectural Isometric Platform Slab */}
        <g>
          {/* Platform Drop Shadow */}
          <polygon points="320,164 600,300 320,442 40,300" fill="rgba(15, 23, 42, 0.08)" transform="translate(0, 22)" />
          {/* Left & Right Extruded Slab Walls */}
          <polygon points="40,300 320,442 320,458 40,316" fill="#CBD5E1" />
          <polygon points="600,300 320,442 320,458 600,316" fill="#94A3B8" />
          {/* Top Brushed Deck */}
          <polygon points="320,164 600,300 320,442 40,300" fill="url(#slabTop)" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Subtle Technical Grid Lines on Deck */}
          <g stroke="rgba(15, 23, 42, 0.07)" strokeWidth="1">
            <line x1="110" y1="266" x2="390" y2="406" />
            <line x1="180" y1="232" x2="460" y2="372" />
            <line x1="250" y1="198" x2="530" y2="338" />
            <line x1="530" y1="266" x2="250" y2="406" />
            <line x1="460" y1="232" x2="180" y2="372" />
            <line x1="390" y1="198" x2="110" y2="338" />
          </g>
        </g>

        {/* TIER 1: Top NCDC 1907 Data Source Module */}
        <g transform="translate(132, 22)">
          <rect x="0" y="5" width="376" height="68" rx="14" fill="rgba(15, 23, 42, 0.1)" />
          <rect x="0" y="0" width="376" height="68" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="14" y="13" width="54" height="42" rx="10" fill="#0F172A" />
          <text x="41" y="31" textAnchor="middle" fill="#38BDF8" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            NCDC
          </text>
          <text x="41" y="45" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            1907
          </text>
          <text x="82" y="29" fill="#0F172A" fontSize="13.5" fontWeight="800">
            Tập dữ liệu Khí tượng Bề mặt NCDC
          </text>
          <text x="82" y="49" fill="#475569" fontSize="11.5" fontWeight="600">
            1.095 bản ghi ASCII cố định · Phân mảnh qua HDFS
          </text>
        </g>

        {/* Optical Downlinks from NCDC Source to 3 Server Towers */}
        <g fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4">
          <path d="M 245 90 C 220 120, 175 130, 164 168" />
          <path d="M 320 90 L 320 132" />
          <path d="M 395 90 C 420 120, 465 130, 476 168" />
        </g>

        {/* TIER 2: 3 Realistic Isometric 3D Hadoop DataNode Server Towers */}
        <IsoServerTower3D
          cx={320}
          cy={158}
          accent="#7C3AED"
          accentLight="#A78BFA"
          title="NAMENODE"
          sub="Điều phối HDFS"
          pulse={pulse}
        />
        <IsoServerTower3D
          cx={164}
          cy={206}
          accent="#0284C7"
          accentLight="#38BDF8"
          title="k-means"
          sub="Gom 5 tháng"
          pulse={pulse + 1}
        />
        <IsoServerTower3D
          cx={476}
          cy={206}
          accent="#059669"
          accentLight="#34D399"
          title="Hierarchical"
          sub="Gom 8 tháng"
          pulse={pulse + 2}
        />

        {/* Illuminated Optical Pipelines on Platform Slab */}
        <g fill="none" strokeLinecap="round">
          <path
            d={`M ${pLeft[0][0]},${pLeft[0][1]} C ${pLeft[1][0]},${pLeft[1][1]} ${pLeft[2][0]},${pLeft[2][1]} ${pLeft[3][0]},${pLeft[3][1]}`}
            stroke="#0284C7"
            strokeWidth="3"
            strokeOpacity="0.45"
          />
          <path
            d={`M ${pMid[0][0]},${pMid[0][1]} C ${pMid[1][0]},${pMid[1][1]} ${pMid[2][0]},${pMid[2][1]} ${pMid[3][0]},${pMid[3][1]}`}
            stroke="#7C3AED"
            strokeWidth="3"
            strokeOpacity="0.45"
          />
          <path
            d={`M ${pRight[0][0]},${pRight[0][1]} C ${pRight[1][0]},${pRight[1][1]} ${pRight[2][0]},${pRight[2][1]} ${pRight[3][0]},${pRight[3][1]}`}
            stroke="#059669"
            strokeWidth="3"
            strokeOpacity="0.45"
          />
        </g>

        {/* Luminous Data Packets Riding Exactly Along the 3 Bezier Curves */}
        <g filter="url(#glowSoft)">
          <circle cx={dotL[0]} cy={dotL[1]} r="5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx={dotM[0]} cy={dotM[1]} r="5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx={dotR[0]} cy={dotR[1]} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>

        {/* TIER 3: Sculptural 3D Hybrid Engine Core Prism (Floating Gently) */}
        <g transform={`translate(320, ${362 + coreFloat})`}>
          {/* Soft Core Shadow on Deck */}
          <ellipse cx="0" cy={72 - coreFloat} rx="64" ry="26" fill="rgba(234, 88, 12, 0.22)" />
          {/* Left Wall */}
          <polygon points="-66,0 0,32 0,76 -66,44" fill="url(#coreLeft)" stroke="#FDBA74" strokeWidth="0.9" />
          {/* Right Wall */}
          <polygon points="66,0 0,32 0,76 66,44" fill="url(#coreRight)" stroke="#C2410C" strokeWidth="0.9" />
          {/* Top Glossy Diamond */}
          <polygon points="0,-32 66,0 0,32 -66,0" fill="url(#coreTop)" stroke="#FFF7ED" strokeWidth="1.4" />
          {/* Inner Chip Pattern */}
          <polygon points="0,-18 38,0 0,18 -38,0" fill="rgba(255,255,255,0.18)" stroke="#FFFFFF" strokeWidth="1" />
          <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
            HYBRID CORE
          </text>
          {/* Crisp Front Badge */}
          <rect x="-56" y="44" width="112" height="21" rx="7" fill="#0F172A" fillOpacity="0.88" stroke="#FDBA74" strokeWidth="1" />
          <text x="0" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            HashMap Khử Trùng
          </text>
        </g>

        {/* Vertical Optical Output Trunk */}
        <line x1="320" y1="454" x2="320" y2="516" stroke="#EA580C" strokeWidth="3" strokeOpacity="0.45" />
        <circle cx="320" cy={outY} r="4.8" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" filter="url(#glowSoft)" />

        {/* TIER 4: Sleek Output Telemetry Bar (12 Months + Key Metrics) */}
        <g transform="translate(36, 518)">
          <rect x="0" y="5" width="568" height="104" rx="16" fill="rgba(15, 23, 42, 0.08)" />
          <rect x="0" y="0" width="568" height="104" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

          <text x="20" y="24" fill="#0F172A" fontSize="12" fontWeight="800">
            Đầu ra Phân cụm: Phủ trọn 12 Cụm Tháng (1.095 dòng · F₁ = 0.90 · 11 giây)
          </text>

          {/* 12 Crisp Month Tiles */}
          {Array.from({ length: 12 }).map((_, i) => {
            const mx = 20 + i * 44.5;
            const isFeb = i === 1;
            const isKm = [1, 3, 5, 8, 10].includes(i);
            const fillBg = isFeb ? '#FEF3C7' : isKm ? '#E0F2FE' : '#ECFDF5';
            const borderCol = isFeb ? '#D97706' : isKm ? '#0284C7' : '#059669';
            return (
              <g key={i} transform={`translate(${mx}, 36)`}>
                <rect x="0" y="0" width="38" height="28" rx="6" fill={fillBg} stroke={borderCol} strokeWidth="1.2" />
                <text
                  x="19"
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

          {/* Legend Strip */}
          <g transform="translate(20, 76)" fontSize="10.5" fontWeight="700">
            <rect x="0" y="2" width="10" height="10" rx="3" fill="#0284C7" />
            <text x="15" y="11" fill="#334155">k-means (5 tháng)</text>

            <rect x="148" y="2" width="10" height="10" rx="3" fill="#059669" />
            <text x="163" y="11" fill="#334155">Hierarchical (8 tháng)</text>

            <rect x="318" y="2" width="10" height="10" rx="3" fill="#D97706" />
            <text x="333" y="11" fill="#92400E">Trùng T02 (Khử −84 dòng)</text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
