import { useId, useMemo, useState } from 'react';
import { getOrnamentOption } from '../constants/ornaments';
import type { PublicParticipant, RoomStatus } from '../types';
import { OrnamentIcon } from './OrnamentIcon';

interface ChristmasTreeProps {
  participants: PublicParticipant[];
  status: RoomStatus;
}

interface PositionedOrnament {
  participant: PublicParticipant;
  xPercent: number;
  yPercent: number;
  delayMs: number;
}

const FAIRY_LIGHTS = [
  { x: 194, y: 112, color: '#fef08a', r: 3.1, delay: '0s' },
  { x: 229, y: 126, color: '#fb7185', r: 2.9, delay: '0.6s' },
  { x: 175, y: 152, color: '#7dd3fc', r: 3.0, delay: '1.2s' },
  { x: 212, y: 162, color: '#fde047', r: 3.4, delay: '0.3s' },
  { x: 248, y: 156, color: '#fed7aa', r: 2.8, delay: '1.7s' },
  { x: 152, y: 204, color: '#fde047', r: 3.3, delay: '0.9s' },
  { x: 196, y: 216, color: '#fb7185', r: 3.0, delay: '1.5s' },
  { x: 238, y: 210, color: '#6ee7b7', r: 2.9, delay: '0.4s' },
  { x: 274, y: 224, color: '#fde047', r: 3.2, delay: '1.1s' },
  { x: 126, y: 272, color: '#7dd3fc', r: 3.2, delay: '0.7s' },
  { x: 168, y: 282, color: '#fef08a', r: 3.5, delay: '1.8s' },
  { x: 214, y: 270, color: '#fb7185', r: 3.1, delay: '0.2s' },
  { x: 258, y: 284, color: '#fed7aa', r: 3.0, delay: '1.3s' },
  { x: 298, y: 276, color: '#fde047', r: 3.2, delay: '0.5s' },
  { x: 102, y: 344, color: '#fde047', r: 3.4, delay: '1.0s' },
  { x: 148, y: 356, color: '#fb7185', r: 3.1, delay: '1.6s' },
  { x: 198, y: 342, color: '#7dd3fc', r: 3.2, delay: '0.8s' },
  { x: 246, y: 358, color: '#fef08a', r: 3.5, delay: '0.1s' },
  { x: 292, y: 346, color: '#6ee7b7', r: 3.0, delay: '1.4s' },
  { x: 326, y: 354, color: '#fed7aa', r: 3.2, delay: '0.6s' },
];

const SKY_STARS = [
  { x: 46, y: 48, r: 1.5, delay: '0.2s' },
  { x: 96, y: 28, r: 1.1, delay: '1.1s' },
  { x: 132, y: 66, r: 1.4, delay: '1.8s' },
  { x: 306, y: 58, r: 1.3, delay: '0.6s' },
  { x: 354, y: 36, r: 1.7, delay: '1.4s' },
  { x: 378, y: 92, r: 1.2, delay: '0.9s' },
  { x: 54, y: 122, r: 1.2, delay: '1.6s' },
];

function computeOrnamentPositions(
  participants: PublicParticipant[],
): PositionedOrnament[] {
  const total = participants.length;
  if (total === 0) return [];

  const rows: PublicParticipant[][] = [];
  let index = 0;
  let rowCapacity = 1;

  while (index < total) {
    const slice = participants.slice(index, index + rowCapacity);
    rows.push(slice);
    index += rowCapacity;
    rowCapacity += 1;
  }

  const result: PositionedOrnament[] = [];
  const rowCount = rows.length;

  rows.forEach((row, rowIdx) => {
    const progress = rowCount === 1 ? 0.42 : rowIdx / (rowCount - 1);
    // Keep ornaments cleanly inside the 4 pine tiers (above the tree base & gifts)
    const yPercent = 23 + progress * 45; // 23% -> 68%
    const halfSpan = 7.5 + progress * 24.5; // narrower near top, wider near bottom

    row.forEach((participant, colIdx) => {
      const colRatio = row.length === 1 ? 0.5 : colIdx / (row.length - 1);
      const baseX = 50 - halfSpan + colRatio * (halfSpan * 2);
      const jitterY = (rowIdx + colIdx) % 2 === 0 ? -1.2 : 1.2;
      result.push({
        participant,
        xPercent: Math.max(19, Math.min(81, baseX)),
        yPercent: Math.max(21, Math.min(70, yPercent + jitterY)),
        delayMs: ((rowIdx * 3 + colIdx) % 6) * 320,
      });
    });
  });

  return result;
}

export function ChristmasTree({ participants, status }: ChristmasTreeProps) {
  const uid = useId().replace(/:/g, '');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const positioned = useMemo(
    () => computeOrnamentPositions(participants),
    [participants],
  );

  const selectedParticipant =
    participants.find((p) => p.id === selectedId) ?? null;

  const isDrawn = status === 'drawn';

  return (
    <div className="flex flex-col items-center">
      {/* Winter Night Tree Stage */}
      <div className="relative w-full max-w-[440px] aspect-[420/500] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-950/90 via-[#081b26]/90 to-[#0c1d2e]/95 shadow-inner select-none">
        {/* Ambient northern-night & warm tree-light glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-10 bottom-16 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-8 h-24 w-24 -translate-x-1/2 rounded-full blur-2xl transition-opacity duration-700 ${
            isDrawn ? 'bg-amber-300/35 opacity-100' : 'bg-amber-300/20 opacity-80'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-12 bottom-4 h-24 rounded-full blur-2xl transition-all duration-700 ${
            isDrawn ? 'bg-amber-400/20' : 'bg-sky-300/10'
          }`}
        />

        {/* Illustrated SVG Christmas Tree + Gifts */}
        <svg
          viewBox="0 0 420 500"
          className="relative h-full w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.5)]"
          aria-label="聖誕樹同樹底禮物"
        >
          <defs>
            {/* Pine foliage gradients */}
            <linearGradient id={`${uid}-pine-4`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16a34a" />
              <stop offset="48%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
            <linearGradient id={`${uid}-pine-3`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="52%" stopColor="#047857" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
            <linearGradient id={`${uid}-pine-2`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="42%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id={`${uid}-pine-1`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="32%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>

            {/* Snow & tree skirt gradients */}
            <radialGradient id={`${uid}-snow`} cx="50%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#94a3b8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-trunk`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="40%" stopColor="#92400e" />
              <stop offset="70%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id={`${uid}-skirt`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>

            {/* Star topper gradients */}
            <radialGradient id={`${uid}-star-glow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-star-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="45%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Garland gold gradient */}
            <linearGradient id={`${uid}-garland`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="25%" stopColor="#fde047" />
              <stop offset="50%" stopColor="#fef9c3" />
              <stop offset="75%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            {/* Gift box gradients */}
            <linearGradient id={`${uid}-gift-red`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
            <linearGradient id={`${uid}-gift-emerald`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="60%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
            <linearGradient id={`${uid}-gift-navy`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="45%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
            <linearGradient id={`${uid}-gift-plum`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="55%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#581c87" />
            </linearGradient>
            <linearGradient id={`${uid}-gift-amber`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="60%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id={`${uid}-ribbon-gold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            <linearGradient id={`${uid}-ribbon-silver`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>

          {/* Subtle background twinkling stars */}
          {SKY_STARS.map((star, idx) => (
            <circle
              key={idx}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="#e0f2fe"
              className="animate-twinkle"
              style={{ animationDelay: star.delay }}
            />
          ))}

          {/* Snowy Winter Ground */}
          <ellipse cx="210" cy="456" rx="196" ry="38" fill={`url(#${uid}-snow)`} />
          <path
            d="M10 468 Q118 438 210 446 Q304 438 410 468 L410 500 L10 500 Z"
            fill="#e2e8f0"
            opacity="0.1"
          />

          {/* Festive Crimson Tree Skirt */}
          <ellipse cx="210" cy="436" rx="112" ry="20" fill="#020617" opacity="0.55" />
          <ellipse
            cx="210"
            cy="432"
            rx="102"
            ry="17"
            fill={`url(#${uid}-skirt)`}
            stroke="#fbbf24"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          {/* Tree Trunk */}
          <path
            d="M191 372 L229 372 L235 432 Q210 439 185 432 Z"
            fill={`url(#${uid}-trunk)`}
          />
          <path
            d="M203 382 L201 428 M217 384 L220 427"
            stroke="#451a03"
            strokeWidth="1.4"
            opacity="0.5"
          />

          {/* ===== 4-TIER LUSH PINE CANOPY ===== */}

          {/* Tier 4 (Bottom) */}
          <path
            d="M210 228
               L356 378
               Q332 396 302 384
               Q274 402 242 388
               Q210 404 178 388
               Q146 402 118 384
               Q88 396 64 378 Z"
            fill={`url(#${uid}-pine-4)`}
          />
          {/* Snow-dusted bottom tips */}
          <path
            d="M68 378 Q88 392 114 383 M352 378 Q332 392 306 383 M178 388 Q210 400 242 388"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.32"
          />

          {/* Cast shadow under Tier 3 */}
          <path
            d="M210 176 L326 318 Q210 338 94 318 Z"
            fill="#022c22"
            opacity="0.45"
          />

          {/* Tier 3 (Lower-Mid) */}
          <path
            d="M210 166
               L330 308
               Q306 324 278 313
               Q246 330 210 318
               Q174 330 142 313
               Q114 324 90 308 Z"
            fill={`url(#${uid}-pine-3)`}
          />
          <path
            d="M94 308 Q114 320 138 312 M326 308 Q306 320 282 312"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.32"
          />

          {/* Cast shadow under Tier 2 */}
          <path
            d="M210 118 L296 244 Q210 262 124 244 Z"
            fill="#022c22"
            opacity="0.42"
          />

          {/* Tier 2 (Upper-Mid) */}
          <path
            d="M210 108
               L300 236
               Q278 250 252 241
               Q210 256 168 241
               Q142 250 120 236 Z"
            fill={`url(#${uid}-pine-2)`}
          />
          <path
            d="M124 236 Q142 247 164 240 M296 236 Q278 247 256 240"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.34"
          />

          {/* Cast shadow under Tier 1 */}
          <path
            d="M210 66 L268 176 Q210 190 152 176 Z"
            fill="#022c22"
            opacity="0.38"
          />

          {/* Tier 1 (Top Crown) */}
          <path
            d="M210 58
               L268 168
               Q246 180 226 173
               Q210 183 194 173
               Q174 180 152 168 Z"
            fill={`url(#${uid}-pine-1)`}
          />
          <path
            d="M156 168 Q174 177 192 172 M264 168 Q246 177 228 172"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.38"
          />

          {/* Subtle pine needle highlights */}
          <g stroke="#a7f3d0" strokeWidth="1.2" strokeLinecap="round" opacity="0.16">
            <path d="M210 74 L184 146 M210 74 L236 146" />
            <path d="M188 156 L148 224 M232 156 L272 224" />
            <path d="M168 228 L122 296 M252 228 L298 296" />
            <path d="M150 302 L98 366 M270 302 L322 366" />
          </g>

          {/* ===== DRAPED GOLDEN GARLANDS ===== */}
          <g fill="none" strokeLinecap="round">
            <path
              d="M164 156 Q210 182 256 154"
              stroke={`url(#${uid}-garland)`}
              strokeWidth="3.2"
              opacity="0.72"
            />
            <path
              d="M164 156 Q210 182 256 154"
              stroke="#fef9c3"
              strokeWidth="1.5"
              strokeDasharray="1.5 7.5"
              opacity="0.9"
            />

            <path
              d="M132 224 Q210 258 288 220"
              stroke={`url(#${uid}-garland)`}
              strokeWidth="3.4"
              opacity="0.72"
            />
            <path
              d="M132 224 Q210 258 288 220"
              stroke="#fef9c3"
              strokeWidth="1.6"
              strokeDasharray="1.5 8.5"
              opacity="0.9"
            />

            <path
              d="M104 296 Q210 336 316 292"
              stroke={`url(#${uid}-garland)`}
              strokeWidth="3.6"
              opacity="0.72"
            />
            <path
              d="M104 296 Q210 336 316 292"
              stroke="#fef9c3"
              strokeWidth="1.6"
              strokeDasharray="1.5 9"
              opacity="0.9"
            />

            <path
              d="M80 364 Q210 404 340 362"
              stroke={`url(#${uid}-garland)`}
              strokeWidth="3.8"
              opacity="0.68"
            />
            <path
              d="M80 364 Q210 404 340 362"
              stroke="#fef9c3"
              strokeWidth="1.6"
              strokeDasharray="1.5 9.5"
              opacity="0.88"
            />
          </g>

          {/* ===== WARM BOKEH FAIRY LIGHTS ===== */}
          {FAIRY_LIGHTS.map((light, i) => (
            <g
              key={i}
              className="animate-twinkle"
              style={{ animationDelay: light.delay }}
            >
              <circle
                cx={light.x}
                cy={light.y}
                r={light.r * 2.8}
                fill={light.color}
                opacity="0.22"
              />
              <circle cx={light.x} cy={light.y} r={light.r} fill={light.color} />
              <circle
                cx={light.x - 0.8}
                cy={light.y - 0.8}
                r={light.r * 0.4}
                fill="#ffffff"
                opacity="0.9"
              />
            </g>
          ))}

          {/* ===== RADIANT STAR TOPPER ===== */}
          <g transform="translate(210, 48)">
            <circle
              r="34"
              fill={`url(#${uid}-star-glow)`}
              className="animate-star-pulse"
            />
            {/* Delicate sparkle rays */}
            <path
              d="M0 -30 L0 -20 M0 20 L0 30 M-30 0 L-20 0 M20 0 L30 0"
              stroke="#fef08a"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
            />
            {/* Outer beveled star */}
            <path
              d="M0 -22 L6.2 -7.4 L22 -6.2 L9.8 3.8 L13.4 19.2 L0 11.2 L-13.4 19.2 L-9.8 3.8 L-22 -6.2 L-6.2 -7.4 Z"
              fill={`url(#${uid}-star-gold)`}
              stroke="#fef9c3"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Inner bright star */}
            <path
              d="M0 -13 L3.6 -4.4 L12.8 -3.6 L5.6 2.2 L7.8 11.2 L0 6.4 L-7.8 11.2 L-5.6 2.2 L-12.8 -3.6 L-3.6 -4.4 Z"
              fill="#fffbeb"
              opacity="0.6"
            />
          </g>

          {/* ===== WRAPPED PRESENTS UNDER THE TREE ===== */}
          <g>
            {/* Present 1: Left-back Emerald Gift */}
            <g transform="translate(64, 398)">
              <ellipse cx="26" cy="46" rx="28" ry="6" fill="#020617" opacity="0.45" />
              {/* Bow */}
              <path d="M26 7 C20 0 12 1 13 6 C14 9 20 9 26 8 Z" fill={`url(#${uid}-ribbon-gold)`} />
              <path d="M26 7 C32 0 40 1 39 6 C38 9 32 9 26 8 Z" fill={`url(#${uid}-ribbon-gold)`} />
              {/* Box & Lid */}
              <rect x="4" y="13" width="44" height="33" rx="3" fill={`url(#${uid}-gift-emerald)`} />
              <rect x="1.5" y="7" width="49" height="8.5" rx="2.5" fill="#10b981" />
              <rect x="4" y="15.5" width="44" height="2" fill="#022c22" opacity="0.3" />
              {/* Ribbons */}
              <rect x="22.5" y="7" width="7" height="39" fill={`url(#${uid}-ribbon-gold)`} />
              <rect x="4" y="26" width="44" height="6" fill={`url(#${uid}-ribbon-gold)`} />
              <circle cx="26" cy="7.5" r="3" fill="#fef08a" />
            </g>

            {/* Present 5: Right-back Rose-Plum Tall Gift */}
            <g transform="translate(304, 392)">
              <ellipse cx="24" cy="52" rx="26" ry="6" fill="#020617" opacity="0.45" />
              <path d="M24 7 C18 0 11 1 12 6 C13 9 19 9 24 8 Z" fill={`url(#${uid}-ribbon-silver)`} />
              <path d="M24 7 C30 0 37 1 36 6 C35 9 29 9 24 8 Z" fill={`url(#${uid}-ribbon-silver)`} />
              <rect x="4" y="13" width="40" height="39" rx="3" fill={`url(#${uid}-gift-plum)`} />
              <rect x="1.5" y="7" width="45" height="8" rx="2.5" fill="#a855f7" />
              <rect x="4" y="15" width="40" height="2" fill="#3b0764" opacity="0.35" />
              <rect x="20.5" y="7" width="7" height="45" fill={`url(#${uid}-ribbon-silver)`} />
              <rect x="4" y="29" width="40" height="5.5" fill={`url(#${uid}-ribbon-silver)`} />
              <circle cx="24" cy="7.5" r="2.8" fill="#f8fafc" />
            </g>

            {/* Present 2: Left-front Hero Crimson Gift */}
            <g transform="translate(106, 408)">
              <ellipse cx="34" cy="52" rx="38" ry="7" fill="#020617" opacity="0.52" />
              {/* Fluffy golden bow */}
              <path d="M34 9 C26 -1 15 0 16 7 C17 11 26 11 34 10 Z" fill={`url(#${uid}-ribbon-gold)`} />
              <path d="M34 9 C42 -1 53 0 52 7 C51 11 42 11 34 10 Z" fill={`url(#${uid}-ribbon-gold)`} />
              {/* Box & Lid */}
              <rect x="5" y="16" width="58" height="36" rx="3.5" fill={`url(#${uid}-gift-red)`} />
              <rect x="2" y="9" width="64" height="9.5" rx="2.8" fill="#fb7185" />
              <rect x="5" y="18.5" width="58" height="2.4" fill="#4c0519" opacity="0.32" />
              {/* Gloss highlight */}
              <rect x="9" y="22" width="12" height="26" rx="2" fill="#ffffff" opacity="0.1" />
              {/* Cross ribbon */}
              <rect x="29.5" y="9" width="9" height="43" fill={`url(#${uid}-ribbon-gold)`} />
              <rect x="5" y="30" width="58" height="7" fill={`url(#${uid}-ribbon-gold)`} />
              <circle cx="34" cy="9.8" r="3.6" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.9" />
              {/* Mini white gift tag */}
              <g transform="translate(43, 18) rotate(14)">
                <rect x="0" y="0" width="11" height="14" rx="1.8" fill="#fffbeb" stroke="#fcd34d" strokeWidth="0.8" />
                <line x1="2.5" y1="5" x2="8.5" y2="5" stroke="#e11d48" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="2.5" y1="9" x2="7" y2="9" stroke="#94a3b8" strokeWidth="1" strokeLinecap="round" />
              </g>
            </g>

            {/* Present 4: Right-front Midnight Sapphire Gift */}
            <g transform="translate(244, 410)">
              <ellipse cx="32" cy="50" rx="35" ry="7" fill="#020617" opacity="0.52" />
              <path d="M32 8 C24 -1 14 0 15 6.5 C16 10 24 10 32 9 Z" fill={`url(#${uid}-ribbon-silver)`} />
              <path d="M32 8 C40 -1 50 0 49 6.5 C48 10 40 10 32 9 Z" fill={`url(#${uid}-ribbon-silver)`} />
              <rect x="4" y="15" width="56" height="35" rx="3.5" fill={`url(#${uid}-gift-navy)`} />
              <rect x="1.5" y="8.5" width="61" height="9" rx="2.8" fill="#38bdf8" />
              <rect x="4" y="17.5" width="56" height="2.4" fill="#0c1938" opacity="0.35" />
              {/* Subtle festive dots */}
              <circle cx="14" cy="26" r="1.5" fill="#e0f2fe" opacity="0.45" />
              <circle cx="50" cy="24" r="1.5" fill="#e0f2fe" opacity="0.45" />
              <circle cx="16" cy="41" r="1.5" fill="#e0f2fe" opacity="0.45" />
              <circle cx="48" cy="42" r="1.5" fill="#e0f2fe" opacity="0.45" />
              {/* Ribbons */}
              <rect x="27.5" y="8.5" width="9" height="41.5" fill={`url(#${uid}-ribbon-silver)`} />
              <rect x="4" y="29" width="56" height="6.5" fill={`url(#${uid}-ribbon-silver)`} />
              <circle cx="32" cy="9" r="3.4" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
            </g>

            {/* Present 3: Center-front Cozy Gold-Amber Gift */}
            <g transform="translate(182, 424)">
              <ellipse cx="28" cy="40" rx="31" ry="6" fill="#020617" opacity="0.55" />
              <path d="M28 7 C22 0 14 1 15 6 C16 9 22 9 28 8 Z" fill="#f43f5e" />
              <path d="M28 7 C34 0 42 1 41 6 C40 9 34 9 28 8 Z" fill="#f43f5e" />
              <rect x="4" y="13" width="48" height="27" rx="3" fill={`url(#${uid}-gift-amber)`} />
              <rect x="1.5" y="7" width="53" height="8" rx="2.4" fill="#fcd34d" />
              <rect x="4" y="15" width="48" height="2" fill="#78350f" opacity="0.3" />
              <rect x="24" y="7" width="8" height="33" fill="#e11d48" />
              <rect x="4" y="23" width="48" height="5.5" fill="#e11d48" />
              <circle cx="28" cy="7.5" r="3" fill="#fb7185" />
            </g>
          </g>
        </svg>

        {/* Hung Participant Ornaments */}
        {positioned.map(({ participant, xPercent, yPercent, delayMs }) => {
          const ornament = getOrnamentOption(participant.ornament);
          const isSelected = selectedId === participant.id;
          return (
            <div
              key={participant.id}
              style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                isSelected ? 'z-20' : 'z-10 hover:z-20'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedId(isSelected ? null : participant.id)
                }
                style={{ animationDelay: `${delayMs}ms` }}
                className="animate-sway-ornament group flex flex-col items-center focus:outline-none"
                title={`${participant.name} (${ornament.label})`}
              >
                <span
                  style={
                    isSelected
                      ? {
                          boxShadow: `0 0 22px ${ornament.accentColor}88`,
                        }
                      : undefined
                  }
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-[1.15] ${
                    isSelected
                      ? 'scale-[1.15] bg-amber-300/15 ring-2 ring-amber-300/85'
                      : 'bg-slate-950/20 group-hover:bg-white/10'
                  }`}
                >
                  <OrnamentIcon
                    id={participant.ornament}
                    showHook
                    className="h-10 w-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
                  />
                </span>
                <span
                  className={`-mt-0.5 max-w-[88px] truncate rounded-full border px-2 py-0.5 text-[11px] font-medium shadow-md backdrop-blur-sm transition ${
                    isSelected
                      ? 'border-amber-300/70 bg-amber-950/90 text-amber-100'
                      : 'border-white/15 bg-slate-950/85 text-slate-100 group-hover:border-amber-300/40'
                  }`}
                >
                  {participant.name}
                </span>
              </button>
            </div>
          );
        })}

        {/* Empty state overlay */}
        {participants.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-8">
            <div className="rounded-2xl border border-amber-300/20 bg-slate-950/75 px-5 py-3.5 text-center shadow-xl backdrop-blur-md">
              <p className="text-sm font-semibold text-amber-200">
                棵樹仲等緊第一個裝飾 ✨
              </p>
              <p className="mt-1 text-xs text-slate-300">
                喺右邊揀個聖誕掛飾，掛上你嘅秘密願望！
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Selected Ornament Info Bar */}
      {selectedParticipant && (
        <div className="mt-3 w-full max-w-[440px] rounded-xl border border-amber-400/35 bg-gradient-to-r from-slate-900/95 via-slate-900/90 to-emerald-950/60 px-4 py-3 text-sm shadow-lg backdrop-blur">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-300/30 bg-slate-950/80 shadow-inner">
                <OrnamentIcon
                  id={selectedParticipant.ornament}
                  className="h-8 w-8"
                />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-amber-200">
                    {selectedParticipant.name}
                  </p>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-300">
                    {getOrnamentOption(selectedParticipant.ornament).label}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300">
                  {status === 'collecting'
                    ? '已掛上秘密願望（抽籤後抽中佢嘅人先睇到內容）'
                    : '願望已鎖定 🔒（請用自己嘅 4 位 PIN 拆開抽籤結果）'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-slate-200"
            >
              關閉
            </button>
          </div>
        </div>
      )}

      {/* Participant Count & Chips */}
      <div className="mt-4 w-full max-w-[440px]">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>樹上參加者 ({participants.length} 人)</span>
          {participants.length > 0 && <span>撳裝飾品可查看狀態</span>}
        </div>
        {participants.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {participants.map((p) => {
              const isSelected = selectedId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(isSelected ? null : p.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition ${
                    isSelected
                      ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-sm'
                      : 'border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10'
                  }`}
                >
                  <OrnamentIcon id={p.ornament} className="h-4 w-4 shrink-0" />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
