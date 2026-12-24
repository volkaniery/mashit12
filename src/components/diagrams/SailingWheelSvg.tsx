import React from 'react';
import { BoatLetter } from '../../types';

interface BoatPos {
  letter: BoatLetter;
  angleDeg: number; // 0 = top (North), clockwise
  outward: boolean; // E and I point outward from center
}

const BOATS: BoatPos[] = [
  { letter: 'A', angleDeg: 0, outward: false },
  { letter: 'B', angleDeg: 22.5, outward: false },
  { letter: 'C', angleDeg: 45, outward: false },
  { letter: 'D', angleDeg: 67.5, outward: false },
  { letter: 'E', angleDeg: 90, outward: true },
  { letter: 'F', angleDeg: 112.5, outward: false },
  { letter: 'G', angleDeg: 135, outward: false },
  { letter: 'H', angleDeg: 157.5, outward: false },
  { letter: 'I', angleDeg: 180, outward: true },
  { letter: 'J', angleDeg: 202.5, outward: false },
  { letter: 'K', angleDeg: 225, outward: false },
  { letter: 'L', angleDeg: 247.5, outward: false },
  { letter: 'M', angleDeg: 270, outward: false },
  { letter: 'N', angleDeg: 292.5, outward: false },
  { letter: 'O', angleDeg: 315, outward: false },
  { letter: 'P', angleDeg: 337.5, outward: false },
];

interface SailingWheelSvgProps {
  mode: 'exam' | 'explanation';
  highlightedBoats?: BoatLetter[];
  giveWayBoat?: BoatLetter | 'both' | 'none';
  size?: 'sm' | 'md' | 'lg';
}

export const SailingWheelSvg: React.FC<SailingWheelSvgProps> = ({
  mode,
  highlightedBoats = [],
  giveWayBoat,
  size = 'md',
}) => {
  const cx = 180;
  const cy = 180;
  const lineRadius = 112;
  const boatCenterRadius = 112;
  const labelRadius = 152;

  const sizeClass =
    size === 'sm' ? 'w-56 h-56' : size === 'lg' ? 'w-80 h-80 sm:w-96 sm:h-96' : 'w-64 h-64 sm:w-72 sm:h-72';

  const isHighlighted = (letter: BoatLetter) => mode === 'explanation' && highlightedBoats.includes(letter);

  return (
    <figure className="inline-flex flex-col items-center gap-2 avoid-break">
      <svg
        viewBox="0 0 360 360"
        className={`${sizeClass} rounded-xl border border-[var(--border-subtle)] bg-[#0F172A] shadow-sm`}
        role="img"
        aria-label="דף עזר מצבי שיט A עד P"
      >
        {/* Subtle compass ring */}
        <circle cx={cx} cy={cy} r={lineRadius} fill="none" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx={cx} cy={cy} r={5} fill="#38BDF8" opacity="0.6" />

        {/* Center radial lines */}
        {BOATS.map((b) => {
          const rad = ((b.angleDeg - 90) * Math.PI) / 180;
          const x2 = cx + Math.cos(rad) * (lineRadius - 18);
          const y2 = cy + Math.sin(rad) * (lineRadius - 18);
          const active = isHighlighted(b.letter);
          return (
            <line
              key={`line-${b.letter}`}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke={active ? '#38BDF8' : '#334155'}
              strokeWidth={active ? 2.4 : 1.1}
              strokeDasharray={active && b.outward ? '4 3' : undefined}
            />
          );
        })}

        {/* Boats */}
        {BOATS.map((b) => {
          const rad = ((b.angleDeg - 90) * Math.PI) / 180;
          const bx = cx + Math.cos(rad) * boatCenterRadius;
          const by = cy + Math.sin(rad) * boatCenterRadius;
          const lx = cx + Math.cos(rad) * labelRadius;
          const ly = cy + Math.sin(rad) * labelRadius;

          const active = isHighlighted(b.letter);
          const isGiveWay =
            mode === 'explanation' &&
            active &&
            (giveWayBoat === 'both' || giveWayBoat === b.letter);
          const isStandOn =
            mode === 'explanation' &&
            active &&
            giveWayBoat &&
            giveWayBoat !== 'both' &&
            giveWayBoat !== 'none' &&
            giveWayBoat !== b.letter;

          // Boat hull pointing UP in local coords: bow at (0,-18), stern at (0,+14)
          // To point INWARD toward center: angleDeg + 180
          // To point OUTWARD from center: angleDeg
          const rotation = b.outward ? b.angleDeg : b.angleDeg + 180;

          let hullFill = '#475569';
          let hullStroke = '#94A3B8';
          if (mode === 'exam') {
            hullFill = b.outward ? '#0E7490' : '#334155';
            hullStroke = b.outward ? '#38BDF8' : '#94A3B8';
          } else if (isGiveWay) {
            hullFill = '#F59E0B';
            hullStroke = '#FEF08A';
          } else if (isStandOn) {
            hullFill = '#22C55E';
            hullStroke = '#BBF7D0';
          } else if (active) {
            hullFill = '#38BDF8';
            hullStroke = '#BAE6FD';
          } else {
            hullFill = '#1E293B';
            hullStroke = '#475569';
          }

          return (
            <g key={b.letter}>
              <g transform={`translate(${bx}, ${by}) rotate(${rotation})`}>
                <path
                  d="M 0 -17 L 7 -6 L 6 14 L -6 14 L -7 -6 Z"
                  fill={hullFill}
                  stroke={hullStroke}
                  strokeWidth={active ? 1.8 : 1.1}
                />
              </g>
              {/* Letter badge */}
              <g transform={`translate(${lx}, ${ly})`}>
                <rect
                  x="-11"
                  y="-10"
                  width="22"
                  height="20"
                  rx="4"
                  fill={active ? hullFill : '#0B1120'}
                  stroke={active ? hullStroke : '#475569'}
                  strokeWidth={active ? 1.6 : 1}
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={active ? '#090D16' : '#E2E8F0'}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {b.letter}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      <figcaption className="text-xs text-[var(--text-muted)] text-center">
        {mode === 'exam' ? (
          <span>דף עזר מצבי שיט (A–P) · שים לב: E ו-I מפליגות החוצה מהמרכז</span>
        ) : (
          <span className="inline-flex flex-wrap items-center justify-center gap-3">
            <span>הדגשת הפתרון בגלגל:</span>
            {giveWayBoat && giveWayBoat !== 'none' && (
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400" />
                מפנה דרך
              </span>
            )}
            {giveWayBoat && giveWayBoat !== 'both' && giveWayBoat !== 'none' && (
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400" />
                שומר קורס ומהירות
              </span>
            )}
          </span>
        )}
      </figcaption>
    </figure>
  );
};
