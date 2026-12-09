import { useId } from 'react';
import type { OrnamentId } from '../types';

interface OrnamentIconProps {
  id: OrnamentId | string;
  className?: string;
  showHook?: boolean;
}

export function OrnamentIcon({
  id,
  className = 'h-8 w-8',
  showHook = false,
}: OrnamentIconProps) {
  const uid = useId().replace(/:/g, '');

  const renderHook = () =>
    showHook ? (
      <g>
        <path
          d="M24 1 C24 1 27.5 1.2 27.5 4.2 C27.5 6.4 25.6 7.4 24 7.4 C22.4 7.4 20.8 6.4 20.8 4.4"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    ) : null;

  switch (id) {
    case 'bauble-red':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-red`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="28%" stopColor="#ef4444" />
              <stop offset="72%" stopColor="#b91c1c" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </radialGradient>
            <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
          </defs>
          {renderHook()}
          <circle cx="24" cy="7.5" r="2.6" fill="none" stroke="#facc15" strokeWidth="1.8" />
          <rect x="19" y="9.5" width="10" height="4.5" rx="1.6" fill={`url(#${uid}-cap)`} />
          <circle cx="24" cy="28" r="15.5" fill={`url(#${uid}-red)`} />
          {/* Decorative gold band */}
          <path
            d="M9.6 25.5 Q16.5 31 24 26 Q31.5 31 38.4 25.5"
            fill="none"
            stroke="#fde047"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx="16.5" cy="30.5" r="1.3" fill="#fef08a" opacity="0.9" />
          <circle cx="24" cy="31.5" r="1.5" fill="#fef08a" opacity="0.9" />
          <circle cx="31.5" cy="30.5" r="1.3" fill="#fef08a" opacity="0.9" />
          {/* Gloss highlight */}
          <ellipse
            cx="17.5"
            cy="21"
            rx="4.2"
            ry="6.8"
            transform="rotate(-24 17.5 21)"
            fill="#ffffff"
            opacity="0.32"
          />
          <circle cx="15" cy="18.5" r="1.5" fill="#ffffff" opacity="0.65" />
        </svg>
      );

    case 'bauble-gold':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-gold`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="30%" stopColor="#facc15" />
              <stop offset="72%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </radialGradient>
            <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          {renderHook()}
          <circle cx="24" cy="7.5" r="2.6" fill="none" stroke="#fde68a" strokeWidth="1.8" />
          <rect x="19" y="9.5" width="10" height="4.5" rx="1.6" fill={`url(#${uid}-cap)`} />
          <circle cx="24" cy="28" r="15.5" fill={`url(#${uid}-gold)`} />
          {/* Starburst pattern */}
          <path
            d="M24 21 L25.5 25.5 L30 27 L25.5 28.5 L24 33 L22.5 28.5 L18 27 L22.5 25.5 Z"
            fill="#fffbeb"
            opacity="0.75"
          />
          <path
            d="M11 33.5 Q24 39.5 37 33.5"
            fill="none"
            stroke="#fef3c7"
            strokeWidth="1.3"
            strokeDasharray="2 2.5"
            opacity="0.75"
          />
          {/* Gloss highlight */}
          <ellipse
            cx="17.5"
            cy="21"
            rx="4.2"
            ry="6.5"
            transform="rotate(-24 17.5 21)"
            fill="#ffffff"
            opacity="0.38"
          />
          <circle cx="15" cy="18.5" r="1.6" fill="#ffffff" opacity="0.75" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-star`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="45%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id={`${uid}-star-inner`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
          </defs>
          {renderHook()}
          <circle cx="24" cy="25" r="16" fill="#fbbf24" opacity="0.16" />
          <path
            d="M24 6 L29.2 17.4 L41.6 18.8 L32.2 27.1 L34.8 39.4 L24 33.2 L13.2 39.4 L15.8 27.1 L6.4 18.8 L18.8 17.4 Z"
            fill={`url(#${uid}-star)`}
            stroke="#fef08a"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Faceted inner highlight */}
          <path
            d="M24 11.5 L27.3 19.2 L35.5 20.1 L29.2 25.6 L31 33.6 L24 29.4 L17 33.6 L18.8 25.6 L12.5 20.1 L20.7 19.2 Z"
            fill={`url(#${uid}-star-inner)`}
            opacity="0.6"
          />
          <circle cx="24" cy="24" r="3" fill="#fffbeb" opacity="0.85" />
        </svg>
      );

    case 'gingerbread':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-cookie`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="55%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          {renderHook()}
          {/* Head */}
          <circle cx="24" cy="14.5" r="7.8" fill={`url(#${uid}-cookie)`} stroke="#78350f" strokeWidth="1" />
          {/* Arms + Body + Legs */}
          <path
            d="M19 21 L10.5 22.8 C8.2 23.3 7.5 26 8.8 27.8 C9.8 29 11.5 29.2 13 28.8 L18.2 27.5 L16 39.5 C15.6 41.6 17.2 43.2 19.2 43.2 C20.8 43.2 22 42.1 22.4 40.6 L24 34.5 L25.6 40.6 C26 42.1 27.2 43.2 28.8 43.2 C30.8 43.2 32.4 41.6 32 39.5 L29.8 27.5 L35 28.8 C36.5 29.2 38.2 29 39.2 27.8 C40.5 26 39.8 23.3 37.5 22.8 L29 21 Z"
            fill={`url(#${uid}-cookie)`}
            stroke="#78350f"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* Icing trim on wrists & ankles */}
          <path d="M11 23.6 Q12.8 26 11.5 28.3" fill="none" stroke="#fff7ed" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M37 23.6 Q35.2 26 36.5 28.3" fill="none" stroke="#fff7ed" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M16.8 39 Q19.2 37.8 21.8 39.6" fill="none" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26.2 39.6 Q28.8 37.8 31.2 39" fill="none" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" />
          {/* Face */}
          <circle cx="21.3" cy="13.2" r="1.2" fill="#1e1b4b" />
          <circle cx="26.7" cy="13.2" r="1.2" fill="#1e1b4b" />
          <circle cx="19.5" cy="15.3" r="1.2" fill="#fb7185" opacity="0.65" />
          <circle cx="28.5" cy="15.3" r="1.2" fill="#fb7185" opacity="0.65" />
          <path d="M21.2 16.8 Q24 19.3 26.8 16.8" fill="none" stroke="#fff7ed" strokeWidth="1.5" strokeLinecap="round" />
          {/* Red bow tie */}
          <path d="M24 22.5 L20.2 20.5 L20.2 24.5 Z M24 22.5 L27.8 20.5 L27.8 24.5 Z" fill="#ef4444" />
          <circle cx="24" cy="22.5" r="1.3" fill="#fca5a5" />
          {/* Buttons */}
          <circle cx="24" cy="27.2" r="1.7" fill="#34d399" />
          <circle cx="24" cy="31.5" r="1.7" fill="#fb7185" />
        </svg>
      );

    case 'candy-cane':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-cane`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <clipPath id={`${uid}-cane-clip`}>
              <path
                d="M15.5 21 V16 C15.5 10.5 19.6 7 24.5 7 C29.5 7 33 10.8 33 16.2 V38 C33 40.2 31.2 42 29 42 C26.8 42 25 40.2 25 38 V16.2 C25 14.8 24.3 14 23.6 14 C22.8 14 22.2 14.8 22.2 16 V21 C22.2 22.9 20.7 24.4 18.8 24.4 C17 24.4 15.5 22.9 15.5 21 Z"
              />
            </clipPath>
          </defs>
          {renderHook()}
          <path
            d="M15.5 21 V16 C15.5 10.5 19.6 7 24.5 7 C29.5 7 33 10.8 33 16.2 V38 C33 40.2 31.2 42 29 42 C26.8 42 25 40.2 25 38 V16.2 C25 14.8 24.3 14 23.6 14 C22.8 14 22.2 14.8 22.2 16 V21 C22.2 22.9 20.7 24.4 18.8 24.4 C17 24.4 15.5 22.9 15.5 21 Z"
            fill={`url(#${uid}-cane)`}
          />
          <g clipPath={`url(#${uid}-cane-clip)`}>
            <path d="M10 14 L26 4 M10 23 L38 7 M16 29 L39 16 M20 36 L39 25 M21 44 L39 34" stroke="#e11d48" strokeWidth="4.2" />
            <path d="M18 11 L24 7.5" stroke="#10b981" strokeWidth="1.5" opacity="0.85" />
          </g>
          {/* Specular outline */}
          <path
            d="M15.5 21 V16 C15.5 10.5 19.6 7 24.5 7 C29.5 7 33 10.8 33 16.2 V38 C33 40.2 31.2 42 29 42 C26.8 42 25 40.2 25 38 V16.2 C25 14.8 24.3 14 23.6 14 C22.8 14 22.2 14.8 22.2 16 V21 C22.2 22.9 20.7 24.4 18.8 24.4 C17 24.4 15.5 22.9 15.5 21 Z"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1"
            opacity="0.65"
          />
          {/* Festive green bow */}
          <path d="M29 24 L23 20.8 L24 26.8 Z M29 24 L35.5 21.2 L34.2 27.2 Z" fill="#10b981" />
          <path d="M28.6 25.2 L25.5 31.5 M29.4 25.2 L32.2 31.5" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="29" cy="24.2" r="2" fill="#34d399" />
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="40%" stopColor="#facc15" />
              <stop offset="85%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          {renderHook()}
          {/* Holly leaves */}
          <path d="M24 13 C18 9 12 10 10 15 C14 16 19 16 24 14 Z" fill="#10b981" />
          <path d="M24 13 C30 9 36 10 38 15 C34 16 29 16 24 14 Z" fill="#059669" />
          {/* Left bell */}
          <g transform="rotate(-14 21 20)">
            <path
              d="M17 16 C12.5 16 10 20 10 26 L7.8 31.5 C7.3 32.8 8.3 34 9.7 34 H24.3 C25.7 34 26.7 32.8 26.2 31.5 L24 26 C24 20 21.5 16 17 16 Z"
              fill={`url(#${uid}-bell)`}
            />
            <circle cx="17" cy="35.2" r="2.6" fill="#b45309" />
            <path d="M13 21 C12.5 24 12.2 26.5 11.4 29" stroke="#fffbeb" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          </g>
          {/* Right bell */}
          <g transform="rotate(14 27 20)">
            <path
              d="M31 16 C26.5 16 24 20 24 26 L21.8 31.5 C21.3 32.8 22.3 34 23.7 34 H38.3 C39.7 34 40.7 32.8 40.2 31.5 L38 26 C38 20 35.5 16 31 16 Z"
              fill={`url(#${uid}-bell)`}
            />
            <circle cx="31" cy="35.2" r="2.6" fill="#b45309" />
            <path d="M27.2 21 C26.7 24 26.4 26.5 25.6 29" stroke="#fffbeb" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          </g>
          {/* Crimson ribbon bow */}
          <path d="M24 15.5 L16 11 L17.5 18.5 Z M24 15.5 L32 11 L30.5 18.5 Z" fill="#e11d48" />
          <circle cx="24" cy="15.5" r="2.6" fill="#fb7185" />
          <circle cx="21.5" cy="13.2" r="1.2" fill="#fda4af" />
        </svg>
      );

    case 'snowflake':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-ice`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="50%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          {renderHook()}
          <circle cx="24" cy="25" r="16" fill="#38bdf8" opacity="0.14" />
          <g stroke={`url(#${uid}-ice)`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 24 25)`}>
                <line x1="24" y1="25" x2="24" y2="9" />
                <polyline points="20.2,14.2 24,17.2 27.8,14.2" fill="none" />
                <polyline points="21.4,10.8 24,13 26.6,10.8" fill="none" strokeWidth="1.6" />
              </g>
            ))}
          </g>
          <polygon
            points="24,20.5 27.9,22.8 27.9,27.2 24,29.5 20.1,27.2 20.1,22.8"
            fill="#e0f2fe"
            stroke="#38bdf8"
            strokeWidth="1.3"
          />
          <circle cx="24" cy="25" r="1.8" fill="#ffffff" />
        </svg>
      );

    case 'gift-box':
    default:
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-box`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="60%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
            <linearGradient id={`${uid}-lid`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
            <linearGradient id={`${uid}-ribbon`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>
          {renderHook()}
          {/* Bow loops */}
          <path
            d="M24 15.5 C20 9.5 13 9.5 13.5 14 C14 17 19.5 17 24 16 Z"
            fill={`url(#${uid}-ribbon)`}
          />
          <path
            d="M24 15.5 C28 9.5 35 9.5 34.5 14 C34 17 28.5 17 24 16 Z"
            fill={`url(#${uid}-ribbon)`}
          />
          {/* Box body */}
          <rect x="10.5" y="21" width="27" height="20.5" rx="3" fill={`url(#${uid}-box)`} />
          {/* Lid */}
          <rect x="8.5" y="15.5" width="31" height="7.2" rx="2.4" fill={`url(#${uid}-lid)`} />
          {/* Lid shadow */}
          <rect x="10.5" y="22.5" width="27" height="2" fill="#4c0519" opacity="0.28" />
          {/* Vertical ribbon */}
          <rect x="21.2" y="15.5" width="5.6" height="26" fill={`url(#${uid}-ribbon)`} />
          {/* Horizontal ribbon */}
          <rect x="10.5" y="29" width="27" height="4.8" fill={`url(#${uid}-ribbon)`} />
          {/* Bow center knot */}
          <circle cx="24" cy="15.8" r="2.6" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
          {/* Subtle sheen */}
          <rect x="12.5" y="17" width="6.5" height="2" rx="1" fill="#ffffff" opacity="0.32" />
        </svg>
      );
  }
}
