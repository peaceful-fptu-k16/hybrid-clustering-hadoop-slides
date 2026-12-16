import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const DendrogramTree25D: React.FC = () => {
  const frame = useCurrentFrame();
  const loop = frame % 240;

  const step1 = interpolate(loop, [15, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step2 = interpolate(loop, [60, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step3 = interpolate(loop, [105, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step4 = interpolate(loop, [150, 195], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const leaves = [
    { label: 'A', x: 105 },
    { label: 'B', x: 185 },
    { label: 'C', x: 275 },
    { label: 'D', x: 365 },
    { label: 'E', x: 465 },
    { label: 'F', x: 545 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'transparent',
        fontFamily: '"Be Vietnam Pro", system-ui, sans-serif',
      }}
    >
      <svg viewBox="0 0 640 410" width="100%" height="100%">
        {/* Clean non-colliding header */}
        <text x="26" y="33" fill="#F8FAFC" fontSize="14.5" fontWeight="800">
          Cây Dendrogram — Gộp từ dưới lên (Agglomerative)
        </text>
        <rect x="476" y="14" width="138" height="28" rx="14" fill="rgba(52,211,153,0.16)" stroke="rgba(52,211,153,0.45)" />
        <text x="545" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
          Bottom-Up O(n²)
        </text>

        {/* Dark Plot Surface */}
        <rect x="26" y="54" width="588" height="292" rx="16" fill="rgba(7,13,29,0.88)" stroke="rgba(255,255,255,0.12)" />

        {/* Merge 1: A+B and E+F */}
        <g opacity={step1} stroke="#34D399" strokeWidth="3.2" fill="none" strokeLinecap="round">
          <path d={`M 105 292 L 105 ${292 - 62 * step1} L 185 ${292 - 62 * step1} L 185 292`} />
          <path d={`M 465 292 L 465 ${292 - 74 * step1} L 545 ${292 - 74 * step1} L 545 292`} />
        </g>

        {/* Merge 2: D + (E,F) */}
        <g opacity={step2} stroke="#38BDF8" strokeWidth="3.2" fill="none" strokeLinecap="round">
          <path d={`M 365 292 L 365 ${292 - 118 * step2} L 505 ${292 - 118 * step2} L 505 218`} />
        </g>

        {/* Merge 3: C + (D,E,F) */}
        <g opacity={step3} stroke="#818CF8" strokeWidth="3.2" fill="none" strokeLinecap="round">
          <path d={`M 275 292 L 275 ${292 - 165 * step3} L 435 ${292 - 165 * step3} L 435 174`} />
        </g>

        {/* Merge 4: Root (A,B) + (C,D,E,F) */}
        <g opacity={step4} stroke="#FB923C" strokeWidth="3.8" fill="none" strokeLinecap="round">
          <path d={`M 145 230 L 145 ${230 - 144 * step4} L 355 ${230 - 144 * step4} L 355 127`} />
          <line x1="250" y1="86" x2="250" y2="66" />
        </g>

        {/* Critique Badge */}
        {step4 > 0.65 && (
          <g opacity={Math.min(1, (step4 - 0.65) / 0.35)}>
            <rect x="404" y="70" width="194" height="46" rx="10" fill="rgba(44,28,10,0.92)" stroke="rgba(251,191,36,0.5)" />
            <text x="501" y="89" textAnchor="middle" fill="#FDE68A" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              AUDIT FIG. 2
            </text>
            <text x="501" y="106" textAnchor="middle" fill="#FCD34D" fontSize="10.5" fontWeight="600">
              Bản gốc viết sai "DENDOGRAM"
            </text>
          </g>
        )}

        {/* Leaf Nodes */}
        {leaves.map((lf) => (
          <g key={lf.label} transform={`translate(${lf.x}, 306)`}>
            <circle cx="0" cy="-14" r="17" fill="#0F294A" stroke="#38BDF8" strokeWidth="2" />
            <text x="0" y="-9" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontFamily='"JetBrains Mono", monospace' fontWeight="800">
              {lf.label}
            </text>
          </g>
        ))}

        {/* Bottom Telemetry Notes */}
        <text x="320" y="374" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="700">
          Cắt cây ở độ cao bất kỳ → không cần cố định k trước khi chạy
        </text>
        <text x="320" y="394" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontFamily='"JetBrains Mono", monospace' fontWeight="700">
          Nghẽn bộ nhớ: Ma trận khoảng cách O(n²) → Tràn RAM khi n lên hàng triệu
        </text>
      </svg>
    </AbsoluteFill>
  );
};
