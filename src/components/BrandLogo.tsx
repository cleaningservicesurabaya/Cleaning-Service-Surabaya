import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  lightText?: boolean;
  className?: string;
}

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 512 512"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Logo Cleaning Service Surabaya - Rumah, Sapu, Lalat Kecil dan Tanda Basmi Kecoa"
  >
    <defs>
      <linearGradient id="logoBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F0FDFA" />
      </linearGradient>
      <linearGradient id="logoHouseGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0D9488" />
        <stop offset="100%" stopColor="#0F766E" />
      </linearGradient>
      <linearGradient id="logoBristleGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>

    {/* Clean Rounded Badge */}
    <rect x="16" y="16" width="480" height="480" rx="112" fill="url(#logoBgGrad)" stroke="#0F766E" strokeWidth="14" />

    {/* Soft Sanitary Halo */}
    <circle cx="242" cy="242" r="154" fill="#CCFBF1" opacity="0.45" />

    {/* RUMAH (HOUSE) */}
    <g>
      {/* Chimney */}
      <rect x="304" y="128" width="38" height="72" rx="6" fill="#0F766E" />
      <rect x="298" y="120" width="50" height="14" rx="5" fill="#115E59" />
      {/* Body */}
      <path
        d="M128 228 L128 366 C128 375 135 382 144 382 L340 382 C349 382 356 375 356 366 L356 228 Z"
        fill="url(#logoHouseGrad)"
      />
      {/* Roof */}
      <path
        d="M84 236 L242 98 L400 236 C408 243 403 256 392 256 L362 256 L242 150 L122 256 L92 256 C81 256 76 243 84 236 Z"
        fill="#115E59"
      />
      <polygon points="122,238 242,134 362,238" fill="url(#logoHouseGrad)" />
      {/* 4-pane Window */}
      <rect x="206" y="216" width="72" height="72" rx="10" fill="#FFFFFF" />
      <rect x="239" y="216" width="6" height="72" fill="#0F766E" />
      <rect x="206" y="249" width="72" height="6" fill="#0F766E" />
    </g>

    {/* LALAT KECIL (SMALL FLY) hovering near upper right */}
    <g transform="translate(362, 92)">
      {/* Cute dotted flight loop */}
      <path
        d="M28 18 C48 28 60 6 44 0 C32 -4 34 18 56 32 C68 40 82 34 86 24"
        fill="none"
        stroke="#64748B"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="6 8"
      />
      {/* Wings */}
      <ellipse cx="14" cy="-10" rx="18" ry="8" transform="rotate(-38 14 -10)" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
      <ellipse cx="26" cy="-4" rx="16" ry="7" transform="rotate(-12 26 -4)" fill="#F1F5F9" stroke="#475569" strokeWidth="3" />
      {/* Legs */}
      <path d="M4 14 L-2 25 M12 16 L10 27 M20 14 L26 24" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="15" cy="9" rx="14" ry="9" transform="rotate(14 15 9)" fill="#1E293B" />
      {/* Head */}
      <circle cx="-1" cy="6" r="7" fill="#0F172A" />
      <circle cx="-3" cy="4" r="2" fill="#EF4444" />
      {/* Antennae */}
      <path d="M-6 2 L-13 -4 M-7 6 L-14 6" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* SAPU (BROOM) single clean sweeping handle & bristles */}
    <g>
      {/* Subtle white contrast edge */}
      <line x1="234" y1="264" x2="164" y2="342" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" opacity="0.92" />
      {/* Handle */}
      <line x1="238" y1="258" x2="162" y2="344" stroke="#B45309" strokeWidth="18" strokeLinecap="round" />
      <line x1="236" y1="256" x2="164" y2="340" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
      {/* Bristles */}
      <path
        d="M174 334 L144 360 C118 378 88 380 64 366 C80 406 120 434 166 430 C196 428 216 404 208 372 Z"
        fill="url(#logoBristleGrad)"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M154 358 Q120 384 86 384" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      <path d="M166 368 Q134 402 104 406" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      <path d="M178 378 Q158 410 136 418" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
      {/* Collar */}
      <rect x="148" y="324" width="46" height="22" rx="10" transform="rotate(42 171 335)" fill="#0D9488" stroke="#FFFFFF" strokeWidth="4" />
    </g>

    {/* Cleanliness Sparkles */}
    <g fill="#0D9488">
      <path d="M84 268 L91 284 L107 291 L91 298 L84 314 L77 298 L61 291 L77 284 Z" />
      <path d="M74 334 L78 343 L87 347 L78 351 L74 360 L70 351 L61 347 L70 343 Z" fill="#14B8A6" />
    </g>

    {/* TANDA BASMI KECOA (ANTI-COCKROACH SIGN) */}
    <g transform="translate(362, 362)">
      <circle cx="0" cy="0" r="100" fill="#FFFFFF" />
      <circle cx="0" cy="0" r="84" fill="#FFF5F5" />

      {/* Cockroach Silhouette */}
      <g transform="rotate(-12)">
        {/* Long Antennae */}
        <path d="M-4 -40 Q-20 -64 -34 -58" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M4 -40 Q20 -64 34 -58" fill="none" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
        {/* 6 Legs */}
        <path d="M-12 -18 L-34 -32 L-44 -18" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 -18 L34 -32 L44 -18" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-17 0 L-42 -2 L-49 16" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 0 L42 -2 L49 16" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-15 20 L-36 32 L-42 50" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 20 L36 32 L42 50" fill="none" stroke="#0F172A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Cerci */}
        <path d="M-5 44 L-11 54 M5 44 L11 54" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        {/* Head & Body */}
        <ellipse cx="0" cy="-26" rx="14" ry="13" fill="#0F172A" />
        <ellipse cx="0" cy="12" rx="21" ry="35" fill="#0F172A" />
        <line x1="0" y1="-12" x2="0" y2="38" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Crimson Prohibition Ring & Diagonal Slash */}
      <circle cx="0" cy="0" r="80" fill="none" stroke="#DC2626" strokeWidth="18" />
      <line x1="-56" y1="-56" x2="56" y2="56" stroke="#DC2626" strokeWidth="18" strokeLinecap="round" />
    </g>
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  lightText = false,
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <BrandLogoMark className={`${iconSizes[size]} shrink-0 drop-shadow-xs`} />
      {showText && (
        <div className="leading-tight">
          <div
            className={`font-display font-extrabold tracking-tight ${
              size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-sm' : 'text-base sm:text-lg'
            } ${lightText ? 'text-white' : 'text-slate-900'}`}
          >
            Cleaning Service <span className={lightText ? 'text-teal-300' : 'text-teal-700'}>Surabaya</span>
          </div>
          <div
            className={`text-[11px] sm:text-xs font-medium tracking-wide ${
              lightText ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Kebersihan &amp; Pest Control • Karanggayam
          </div>
        </div>
      )}
    </div>
  );
};
