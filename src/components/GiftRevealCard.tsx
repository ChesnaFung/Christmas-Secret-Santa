import confetti from 'canvas-confetti';
import { EyeOff, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { getOrnamentOption } from '../constants/ornaments';
import { useI18n } from '../i18n/LanguageContext';
import type { AssignmentResult } from '../types';
import { OrnamentIcon } from './OrnamentIcon';

interface GiftRevealCardProps {
  assignment: AssignmentResult;
  onHide: () => void;
}

type RevealStage = 'wrapped' | 'opening' | 'opened';

export function GiftRevealCard({ assignment, onHide }: GiftRevealCardProps) {
  const uid = useId().replace(/:/g, '');
  const { language, t } = useI18n();
  const [stage, setStage] = useState<RevealStage>('wrapped');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleUnwrap = () => {
    if (stage !== 'wrapped') return;
    setStage('opening');
    void confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.62 },
      colors: ['#f43f5e', '#facc15', '#10b981', '#fef08a', '#fb7185'],
    });
    timerRef.current = window.setTimeout(() => {
      setStage('opened');
    }, 360);
  };

  const handleReplay = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setStage('wrapped');
  };

  const targetOrnament = getOrnamentOption(assignment.targetOrnament, language);

  if (stage !== 'opened') {
    const isOpening = stage === 'opening';
    return (
      <div className="relative overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-b from-rose-950/60 via-slate-900/95 to-emerald-950/60 p-6 text-center shadow-2xl">
        {/* Background festive glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-500 ${
            isOpening
              ? 'scale-150 bg-amber-300/45'
              : 'scale-100 bg-amber-400/20'
          }`}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            {t.gift.arrived(assignment.myName)}
          </span>
          <button
            type="button"
            onClick={onHide}
            className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-300 transition hover:bg-white/20 hover:text-white"
          >
            <EyeOff className="h-3.5 w-3.5" />
            {t.gift.back}
          </button>
        </div>

        {/* Clickable Luxury Gift Box */}
        <div className="relative z-10 my-5 flex flex-col items-center">
          <button
            type="button"
            onClick={handleUnwrap}
            aria-label={t.gift.unwrapAriaLabel}
            className="group relative flex flex-col items-center focus:outline-none"
          >
            <div
              className={`transition-transform duration-300 ${
                isOpening
                  ? 'scale-110'
                  : 'animate-gift-wiggle group-hover:scale-105'
              }`}
            >
              <svg
                viewBox="0 0 180 175"
                className="h-44 w-44 drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`${uid}-box`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f43f5e" />
                    <stop offset="55%" stopColor="#e11d48" />
                    <stop offset="100%" stopColor="#881337" />
                  </linearGradient>
                  <linearGradient id={`${uid}-lid`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#be123c" />
                  </linearGradient>
                  <linearGradient id={`${uid}-ribbon`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fef9c3" />
                    <stop offset="45%" stopColor="#facc15" />
                    <stop offset="100%" stopColor="#ca8a04" />
                  </linearGradient>
                </defs>

                {/* Floor shadow */}
                <ellipse cx="90" cy="156" rx="64" ry="11" fill="#020617" opacity="0.55" />

                {/* Sparkles around gift */}
                <path
                  d="M28 52 L30 46 L32 52 L38 54 L32 56 L30 62 L28 56 L22 54 Z"
                  fill="#fde047"
                  className="animate-twinkle"
                />
                <path
                  d="M150 40 L151.6 35 L153.2 40 L158 41.6 L153.2 43.2 L151.6 48 L150 43.2 L145 41.6 Z"
                  fill="#fef08a"
                  className="animate-twinkle"
                  style={{ animationDelay: '0.8s' }}
                />
                <circle
                  cx="148"
                  cy="92"
                  r="2.4"
                  fill="#fb7185"
                  className="animate-twinkle"
                  style={{ animationDelay: '1.3s' }}
                />

                {/* Box Body */}
                <rect
                  x="34"
                  y="74"
                  width="112"
                  height="80"
                  rx="8"
                  fill={`url(#${uid}-box)`}
                />
                {/* Subtle festive pattern dots */}
                <circle cx="52" cy="96" r="2.2" fill="#fda4af" opacity="0.35" />
                <circle cx="62" cy="134" r="2.2" fill="#fda4af" opacity="0.35" />
                <circle cx="128" cy="98" r="2.2" fill="#fda4af" opacity="0.35" />
                <circle cx="120" cy="136" r="2.2" fill="#fda4af" opacity="0.35" />
                {/* Gloss sheen */}
                <rect
                  x="42"
                  y="82"
                  width="16"
                  height="62"
                  rx="4"
                  fill="#ffffff"
                  opacity="0.1"
                />
                {/* Body Ribbon */}
                <rect
                  x="80"
                  y="74"
                  width="20"
                  height="80"
                  fill={`url(#${uid}-ribbon)`}
                />
                <rect
                  x="34"
                  y="108"
                  width="112"
                  height="16"
                  fill={`url(#${uid}-ribbon)`}
                />
                {/* Lid shadow on body */}
                <rect
                  x="34"
                  y="74"
                  width="112"
                  height="7"
                  fill="#4c0519"
                  opacity="0.35"
                />

                {/* Animated Lid + Bow Group */}
                <g
                  className="transition-transform duration-300 ease-out"
                  style={{
                    transformOrigin: '90px 64px',
                    transform: isOpening
                      ? 'translateY(-30px) rotate(-14deg)'
                      : undefined,
                  }}
                >
                  {/* Bow tails */}
                  <path
                    d="M84 48 L66 64 L76 66 L90 52 Z"
                    fill="#ca8a04"
                    opacity="0.85"
                  />
                  <path
                    d="M96 48 L114 64 L104 66 L90 52 Z"
                    fill="#ca8a04"
                    opacity="0.85"
                  />
                  {/* Bow loops */}
                  <path
                    d="M90 50 C74 22 46 25 50 42 C53 53 74 54 90 52 Z"
                    fill={`url(#${uid}-ribbon)`}
                  />
                  <path
                    d="M90 50 C106 22 134 25 130 42 C127 53 106 54 90 52 Z"
                    fill={`url(#${uid}-ribbon)`}
                  />
                  <path
                    d="M90 50 C78 32 58 34 61 43 C63 49 77 50 90 50 Z"
                    fill="#fef9c3"
                    opacity="0.45"
                  />
                  <path
                    d="M90 50 C102 32 122 34 119 43 C117 49 103 50 90 50 Z"
                    fill="#fef9c3"
                    opacity="0.45"
                  />

                  {/* Lid */}
                  <rect
                    x="26"
                    y="50"
                    width="128"
                    height="26"
                    rx="7"
                    fill={`url(#${uid}-lid)`}
                  />
                  <rect
                    x="36"
                    y="55"
                    width="34"
                    height="4.5"
                    rx="2.2"
                    fill="#ffffff"
                    opacity="0.28"
                  />
                  {/* Lid vertical ribbon */}
                  <rect
                    x="80"
                    y="50"
                    width="20"
                    height="26"
                    fill={`url(#${uid}-ribbon)`}
                  />
                  {/* Center bow knot */}
                  <ellipse
                    cx="90"
                    cy="50"
                    rx="9.5"
                    ry="7.5"
                    fill="#fef08a"
                    stroke="#ca8a04"
                    strokeWidth="1.5"
                  />
                </g>

                {/* Cute hanging gift tag */}
                <g transform="translate(106, 86) rotate(12)">
                  <line x1="0" y1="0" x2="8" y2="8" stroke="#fef08a" strokeWidth="1.5" />
                  <rect
                    x="6"
                    y="6"
                    width="30"
                    height="38"
                    rx="4"
                    fill="#fffbeb"
                    stroke="#fcd34d"
                    strokeWidth="1.5"
                  />
                  <circle cx="13" cy="13" r="2" fill="#e11d48" />
                  <line x1="12" y1="23" x2="30" y2="23" stroke="#be123c" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="12" y1="30" x2="26" y2="30" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="12" y1="36" x2="22" y2="36" stroke="#cbd5e1" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-5 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition group-hover:scale-105 group-hover:brightness-105">
              <Sparkles className="h-4 w-4" />
              {isOpening ? t.gift.unwrapping : t.gift.tapToUnwrap}
            </span>
          </button>

          <p className="mt-3 text-xs text-slate-400">
            {t.gift.privacyHint}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-card-reveal relative overflow-hidden rounded-2xl border border-amber-400/45 bg-gradient-to-br from-rose-950/80 via-slate-900/95 to-emerald-950/80 p-5 shadow-2xl">
      {/* Decorative top gold ribbon bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 via-amber-300 to-emerald-400"
      />
      {/* Corner warm glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-amber-400/15 blur-2xl"
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          {t.gift.secretMission(assignment.myName)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition hover:bg-white/15 hover:text-white"
            title={t.gift.replayTitle}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.gift.replay}
          </button>
          <button
            type="button"
            onClick={onHide}
            className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-200 transition hover:bg-white/20"
          >
            <EyeOff className="h-3.5 w-3.5" />
            {t.gift.hideResult}
          </button>
        </div>
      </div>

      {/* Target Recipient Spotlight */}
      <div className="relative z-10 mt-5 flex items-center gap-4 rounded-2xl border border-amber-300/20 bg-slate-950/55 p-4">
        <div
          style={{
            boxShadow: `0 0 24px ${targetOrnament.accentColor}44`,
          }}
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-300/45 bg-gradient-to-b from-slate-900 to-slate-950 p-2 shadow-inner"
        >
          <OrnamentIcon id={assignment.targetOrnament} className="h-12 w-12" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-amber-200/80">
            {t.gift.prepareGiftFor}
          </p>
          <p className="mt-0.5 truncate text-2xl font-bold tracking-tight text-amber-100 sm:text-3xl">
            {assignment.targetName}
          </p>
          <span className="mt-1 inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
            {t.gift.ornamentLabel(targetOrnament.label)}
          </span>
        </div>
      </div>

      {/* Wish Letter Card */}
      <div className="relative z-10 mt-4 overflow-hidden rounded-xl border border-emerald-400/25 bg-slate-950/80 p-4 shadow-inner">
        <div className="mb-2 flex items-center gap-2 border-b border-white/10 pb-2">
          <OrnamentIcon id="gift-box" className="h-5 w-5 shrink-0" />
          <p className="text-xs font-semibold tracking-wide text-emerald-300">
            {t.gift.wishlistTitle}
          </p>
        </div>
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-100">
          {assignment.targetWish}
        </p>
      </div>

      <p className="relative z-10 mt-3 text-center text-[11px] text-slate-400">
        {t.gift.keepSecret}
      </p>
    </div>
  );
}
