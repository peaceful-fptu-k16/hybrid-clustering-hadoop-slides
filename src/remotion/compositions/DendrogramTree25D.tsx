import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

const LEAVES = [
  { label: 'A', x: 112 },
  { label: 'B', x: 184 },
  { label: 'C', x: 276 },
  { label: 'D', x: 364 },
  { label: 'E', x: 454 },
  { label: 'F', x: 526 },
];

export const DendrogramTree25D: React.FC = () => {
  const frame = useCurrentFrame();

  const loopFadeIn = interpolate(frame, [0, 12], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const loopFadeOut = interpolate(frame, [248, 260], [1, 0.25], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stageOpacity = Math.min(loopFadeIn, loopFadeOut);

  const leafReveal = interpolate(frame, [0, 32], [0.3, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeNear = interpolate(frame, [55, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const mergeRoot = interpolate(frame, [115, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cutThreshold = interpolate(frame, [175, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  let stepBadge = 'Bước 1/4: 6 điểm riêng lẻ';
  let stepBg = '#E2E8F0';
  let stepColor = '#334155';
  let caption = 'Ban đầu coi mỗi điểm dữ liệu (A..F) là 1 nhóm độc lập nằm trên mặt sàn';

  if (frame >= 55 && frame < 115) {
    stepBadge = 'Bước 2/4: Gộp cặp gần nhất';
    stepBg = '#D1FAE5';
    stepColor = '#047857';
    caption = 'Tìm các cặp gần nhau nhất để gộp trước: (A+B), (E+F), rồi gộp thêm D vào (E,F)';
  } else if (frame >= 115 && frame < 175) {
    stepBadge = 'Bước 3/4: Dựng thành cây lớn';
    stepBg = '#E0F2FE';
    stepColor = '#0369A1';
    caption = 'Tiếp tục gộp C vào (D,E,F) và nối nhánh gốc trên cùng tạo thành cây phân cấp';
  } else if (frame >= 175) {
    stepBadge = 'Bước 4/4: Đặt lát cắt ngang h*';
    stepBg = '#FFEDD5';
    stepColor = '#C2410C';
    caption = 'Đưa mặt phẳng cắt ngang cây ở độ cao tùy chọn → thu ngay 2 cụm {A,B} và {C,D,E,F}';
  }

  const cutActive = frame >= 175;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F8FAFF',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%" style={{ opacity: stageOpacity }}>
        <defs>
          <radialGradient id="nodeBlue3D" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </radialGradient>
          <radialGradient id="nodeGreen3D" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#A7F3D0" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </radialGradient>
          <radialGradient id="nodeDark3D" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="55%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </radialGradient>
        </defs>

        {/* Header */}
        <text x="22" y="29" fill="#0F172A" fontSize="13.5" fontWeight="800">
          Mô phỏng 2.5D: Cây Phân cấp (Hình 2)
        </text>
        <rect x="392" y="10" width="226" height="28" rx="14" fill={stepBg} stroke={stepColor} strokeOpacity="0.4" />
        <text x="505" y="28" textAnchor="middle" fill={stepColor} fontSize="11" fontWeight="800">
          {stepBadge}
        </text>

        {/* 2.5D Extruded Stage Box */}
        <rect x="22" y="53" width="596" height="296" rx="18" fill="#94A3B8" />
        <rect x="22" y="47" width="596" height="296" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />

        {/* 2.5D Perspective Floor Plane at Bottom */}
        <polygon points="56,282 584,282 604,332 36,332" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />

        {/* Nested 2.5D Cluster Rings on the Floor! */}
        {mergeNear > 0.2 && (
          <g opacity={mergeNear}>
            <ellipse cx="148" cy="306" rx="58" ry="19" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
            <ellipse cx="490" cy="306" rx="56" ry="18" fill="#D1FAE5" stroke="#059669" strokeWidth="1.6" />
          </g>
        )}
        {mergeRoot > 0.3 && (
          <ellipse
            cx="405"
            cy="306"
            rx="154"
            ry="23"
            fill="#ECFDF5"
            fillOpacity="0.55"
            stroke="#059669"
            strokeWidth="1.8"
            strokeDasharray="5 3"
            opacity={mergeRoot}
          />
        )}

        {/* Vertical Height Ruler */}
        <line x1="58" y1="74" x2="58" y2="282" stroke="#94A3B8" strokeWidth="1.6" />
        <text x="41" y="82" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Cao
        </text>
        <text x="41" y="280" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Đáy
        </text>

        {/* Step 2: 3D Extruded Tree Arches (A+B, E+F, D+(E,F)) */}
        <g opacity={mergeNear} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 112 292 L 112 ${292 - 64 * mergeNear} L 184 ${292 - 64 * mergeNear} L 184 292`} stroke="#0284C7" strokeWidth="4" />
          <path d={`M 454 292 L 454 ${292 - 74 * mergeNear} L 526 ${292 - 74 * mergeNear} L 526 292`} stroke="#059669" strokeWidth="4" />
          <path d={`M 364 292 L 364 ${292 - 118 * mergeNear} L 490 ${292 - 118 * mergeNear} L 490 218`} stroke="#0D9488" strokeWidth="4" />
        </g>

        {/* Step 3: Upper Tree + Root */}
        <g opacity={mergeRoot} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M 276 292 L 276 ${292 - 160 * mergeRoot} L 427 ${292 - 160 * mergeRoot} L 427 174`} stroke="#4F46E5" strokeWidth="4" />
          <path d={`M 148 228 L 148 ${228 - 140 * mergeRoot} L 352 ${228 - 140 * mergeRoot} L 352 132`} stroke="#EA580C" strokeWidth="4.5" />
          <circle cx="250" cy="88" r="6" fill="#EA580C" />
        </g>

        {/* Step 4: 2.5D Translucent Horizontal Cut Plane (h*) */}
        {cutThreshold > 0 && (
          <g opacity={cutThreshold}>
            <polygon
              points="74,142 566,142 584,160 56,160"
              fill="rgba(251,146,60,0.22)"
              stroke="#EA580C"
              strokeWidth="2"
              strokeDasharray="7 4"
            />
            <rect x="74" y="114" width="174" height="23" rx="7" fill="#EA580C" />
            <text x="161" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
              Lát cắt h* → Chia làm 2 cụm
            </text>

            {/* Critique Callout Card */}
            <rect x="404" y="60" width="198" height="46" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="503" y="78" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="800">
              PHÁT HIỆN Ở HÌNH 2 GỐC
            </text>
            <text x="503" y="95" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">
              Viết sai chính tả "DENDOGRAM"
            </text>
          </g>
        )}

        {/* 6 3D Spheres on the Isometric Floor */}
        {LEAVES.map((lf, idx) => {
          const isLeft = idx < 2;
          const sphereFill = cutActive ? (isLeft ? 'url(#nodeBlue3D)' : 'url(#nodeGreen3D)') : 'url(#nodeDark3D)';
          return (
            <g key={lf.label} transform={`translate(${lf.x}, 304)`} opacity={leafReveal}>
              <ellipse cx="0" cy="14" rx="14" ry="5" fill="rgba(15,23,42,0.18)" />
              <circle cx="0" cy="0" r="15.5" fill={sphereFill} stroke="#FFFFFF" strokeWidth="1.8" />
              <text x="0" y="5" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
                {lf.label}
              </text>
            </g>
          );
        })}

        {/* Bottom Plain-Vietnamese Summary */}
        <rect x="22" y="362" width="596" height="36" rx="11" fill={stepBg} stroke={stepColor} strokeOpacity="0.35" />
        <text x="320" y="385" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">
          {caption}
        </text>
      </svg>
    </AbsoluteFill>
  );
};
