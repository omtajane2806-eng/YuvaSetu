import React, { useId } from 'react';

export interface YuvaSetuLogoProps {
  variant?: 'full' | 'horizontal' | 'icon' | 'badge' | 'footer';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
  id?: string;
  theme?: 'dark' | 'light';
}

interface LogoEmblemProps {
  className?: string;
  pageGradId: string;
  orangeGradId: string;
  orangeGlowId: string;
}

/**
 * Reusable SVG Emblem synchronized 1:1 with canonical vector master:
 * public/yuvasetu-full-logo.svg (Sunburst Rays + Suspension Bridge +
 * Open Book + Rising Orange Pathways + Graduation Cap with Tassel).
 */
const LogoEmblem: React.FC<LogoEmblemProps> = ({
  className: emblemClass = 'w-full h-full',
  pageGradId,
  orangeGradId,
  orangeGlowId,
}) => (
  <svg
    viewBox="0 0 500 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${emblemClass} drop-shadow-md select-none shrink-0`}
    aria-label="YuvaSetu Official Logo"
  >
    <defs>
      {/* Royal Blue Pages Gradient */}
      <linearGradient id={pageGradId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="50%" stopColor="#0077d6" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>

      {/* Dynamic Orange Pathway Gradient */}
      <linearGradient id={orangeGradId} x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="50%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#fb923c" />
      </linearGradient>

      {/* SVG 1.1 compatible glow filter scoped via React useId() */}
      <filter id={orangeGlowId} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
        <feOffset in="blur" dx="0" dy="2" result="offsetBlur" />
        <feFlood floodColor="#f97316" floodOpacity="0.35" result="glowColor" />
        <feComposite in="glowColor" in2="offsetBlur" operator="in" result="coloredShadow" />
        <feMerge>
          <feMergeNode in="coloredShadow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Clean Badge Backing Circle */}
    <circle cx="250" cy="250" r="240" fill="#FFFFFF" stroke="#F1F5F9" strokeWidth="3" />

    {/* Center Logo Group — canonical coordinates from public/yuvasetu-full-logo.svg */}
    <g transform="translate(250, 268) scale(0.91)">
      {/* 1. SUNBURST RAYS (Vibrant Orange #F25C05) */}
      <g stroke="#F25C05" strokeWidth="9" strokeLinecap="round">
        <line x1="0" y1="-175" x2="0" y2="-140" />
        <line x1="-50" y1="-165" x2="-35" y2="-132" />
        <line x1="50" y1="-165" x2="35" y2="-132" />
        <line x1="-95" y1="-138" x2="-68" y2="-112" />
        <line x1="95" y1="-138" x2="68" y2="-112" />
        <line x1="-125" y1="-95" x2="-92" y2="-82" />
        <line x1="125" y1="-95" x2="92" y2="-82" />
        <line x1="-135" y1="-45" x2="-102" y2="-45" />
        <line x1="135" y1="-45" x2="102" y2="-45" />
      </g>

      {/* 2. SUSPENSION BRIDGE SILHOUETTE (Navy #0A2540) */}
      <g fill="#0A2540" stroke="#0A2540">
        {/* Left Bridge Tower */}
        <g transform="translate(-150, 0)">
          <polygon points="-28,30 -20,-75 -15,-75 -15,30" />
          <polygon points="15,30 15,-75 20,-75 28,30" />
          <rect x="-16" y="-62" width="32" height="6" />
          <rect x="-18" y="-35" width="36" height="7" />
          <rect x="-22" y="-5" width="44" height="8" />
          <path d="M-15,30 L-15,0 Q0,-15 15,0 L15,30 Z" fill="#FFFFFF" />
        </g>

        {/* Right Bridge Tower */}
        <g transform="translate(150, 0)">
          <polygon points="-28,30 -20,-75 -15,-75 -15,30" />
          <polygon points="15,30 15,-75 20,-75 28,30" />
          <rect x="-16" y="-62" width="32" height="6" />
          <rect x="-18" y="-35" width="36" height="7" />
          <rect x="-22" y="-5" width="44" height="8" />
          <path d="M-15,30 L-15,0 Q0,-15 15,0 L15,30 Z" fill="#FFFFFF" />
        </g>

        {/* Suspension Cables (Catenary Curves) */}
        <path d="M-230,22 Q-190,0 -168,-72" fill="none" stroke="#0A2540" strokeWidth="4.5" />
        <path d="M-132,-72 Q0,2 132,-72" fill="none" stroke="#0A2540" strokeWidth="4.5" />
        <path d="M168,-72 Q190,0 230,22" fill="none" stroke="#0A2540" strokeWidth="4.5" />

        {/* Vertical Hanger Cables */}
        <line x1="-210" y1="18" x2="-210" y2="10" strokeWidth="2.5" />
        <line x1="-190" y1="18" x2="-190" y2="-5" strokeWidth="2.5" />
        <line x1="-105" y1="20" x2="-105" y2="-45" strokeWidth="2.5" />
        <line x1="-80" y1="20" x2="-80" y2="-28" strokeWidth="2.5" />
        <line x1="-55" y1="20" x2="-55" y2="-15" strokeWidth="2.5" />
        <line x1="-30" y1="20" x2="-30" y2="-5" strokeWidth="2.5" />
        <line x1="30" y1="20" x2="30" y2="-5" strokeWidth="2.5" />
        <line x1="55" y1="20" x2="55" y2="-15" strokeWidth="2.5" />
        <line x1="80" y1="20" x2="80" y2="-28" strokeWidth="2.5" />
        <line x1="105" y1="20" x2="105" y2="-45" strokeWidth="2.5" />
        <line x1="190" y1="18" x2="190" y2="-5" strokeWidth="2.5" />
        <line x1="210" y1="18" x2="210" y2="10" strokeWidth="2.5" />

        {/* Bridge Deck Beam & Pier Supports */}
        <rect x="-235" y="18" width="470" height="9" rx="2" fill="#0A2540" stroke="none" />
        <rect x="-200" y="27" width="10" height="25" fill="#0A2540" stroke="none" />
        <rect x="190" y="27" width="10" height="25" fill="#0A2540" stroke="none" />
      </g>

      {/* 3. OPEN BOOK OF KNOWLEDGE (Bottom Base) */}
      <g transform="translate(0, 52)">
        <path d="M-195,24 Q-95,-22 0,22 Q95,-22 195,24 L180,36 Q90,-8 0,33 Q-90,-8 -180,36 Z" fill="#0A2540" />
        <path d="M-190,14 Q-95,-25 0,16 Q95,-25 190,14 L178,25 Q90,-12 0,24 Q-90,-12 -178,25 Z" fill={`url(#${pageGradId})`} />
        <path d="M-180,4 Q-90,-32 0,8 Q90,-32 180,4 L170,16 Q90,-18 0,18 Q-90,-18 -170,16 Z" fill="#0369a1" />
        <path d="M-155,-5 Q-80,-35 0,0 Q80,-35 155,-5 L145,5 Q75,-24 0,7 Q-75,-24 -145,5 Z" fill="#38bdf8" />
        <path d="M-160,-10 Q-80,-40 -5,-7 L-5,-3 Q-80,-34 -155,-5 Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M160,-10 Q80,-40 5,-7 L5,-3 Q80,-34 155,-5 Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M0,-8 L0,32" stroke="#0A2540" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* 4. DYNAMIC PATHWAYS OF SUCCESS (Rising Orange Ribbon Highway) */}
      <g fill="#F25C05" filter={`url(#${orangeGlowId})`}>
        <path d="M-8,50 C-40,30 -75,-15 -12,-100 C-10,-102 -5,-102 -4,-98 C-35,-25 -25,25 -2,50 Z" />
        <path d="M8,50 C40,30 75,-15 12,-100 C10,-102 5,-102 4,-98 C35,-25 25,25 2,50 Z" />
      </g>

      {/* 5. GRADUATION CAP (MORTARBOARD) (Navy Blue with Orange Tassel) */}
      <g transform="translate(0, -118)">
        <polygon points="0,-38 88,-5 0,28 -88,-5" fill="#0A2540" stroke="#071a2e" strokeWidth="2" />
        <path d="M-44,11 C-44,28 0,38 44,11 L44,22 C44,39 0,50 -44,22 Z" fill="#071a2e" />
        <ellipse cx="0" cy="-6" rx="4" ry="2.5" fill="#071a2e" />
        <path d="M0,-6 Q32,-4 52,12 Q53,24 53,42" fill="none" stroke="#F25C05" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="53" cy="22" r="4.5" fill="#F25C05" />
        <path d="M48,26 L58,26 L60,54 L46,54 Z" fill="#F25C05" />
        <line x1="50" y1="54" x2="50" y2="58" stroke="#F25C05" strokeWidth="2" />
        <line x1="53" y1="54" x2="53" y2="59" stroke="#F25C05" strokeWidth="2" />
        <line x1="56" y1="54" x2="56" y2="58" stroke="#F25C05" strokeWidth="2" />
      </g>
    </g>
  </svg>
);

export const YuvaSetuLogo: React.FC<YuvaSetuLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  showTagline = true,
  className = '',
  onClick,
  id,
  theme = 'dark',
}) => {
  const reactId = useId();
  const safeId = reactId.replace(/[^a-zA-Z0-9_-]/g, '');
  const pageGradId = `yuvaPageGrad-${safeId}`;
  const orangeGradId = `yuvaOrangeGrad-${safeId}`;
  const orangeGlowId = `yuvaOrangeGlow-${safeId}`;
  const containerId = id ?? `yuvasetu-logo-${safeId}`;

  const iconSizeMap = {
    xs: 'w-7 h-7',
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
    '2xl': 'w-32 h-32',
  };

  const titleSizeMap = {
    xs: 'text-sm',
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-4xl',
    '2xl': 'text-5xl',
  };

  const taglineSizeMap = {
    xs: 'text-[7px]',
    sm: 'text-[8.5px]',
    md: 'text-[10px]',
    lg: 'text-xs',
    xl: 'text-sm',
    '2xl': 'text-base',
  };

  const emblemProps = { pageGradId, orangeGradId, orangeGlowId };

  // Icon only
  if (variant === 'icon') {
    return (
      <div
        id={containerId}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center ${iconSizeMap[size]} ${onClick ? 'cursor-pointer hover:scale-105 active:scale-95 transition-transform' : ''} ${className}`}
        title="YuvaSetu — Samajh Se Safalta Tak"
      >
        <LogoEmblem {...emblemProps} />
      </div>
    );
  }

  // Full Badge (Official complete emblem + brand typography + tagline)
  if (variant === 'full') {
    return (
      <div
        id={containerId}
        onClick={onClick}
        className={`flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-gradient-to-b from-[#0c1222] to-[#060811] border border-slate-800/80 shadow-2xl ${onClick ? 'cursor-pointer hover:border-orange-500/40 transition-all' : ''} ${className}`}
      >
        <div className={iconSizeMap[size === 'xs' || size === 'sm' ? 'lg' : size]}>
          <LogoEmblem {...emblemProps} />
        </div>
        <div className="mt-4 flex items-baseline gap-1.5 tracking-tight font-black font-['Outfit']">
          <span className={`${titleSizeMap[size]} ${theme === 'light' ? 'text-[#0A2540]' : 'text-white'} drop-shadow-sm`}>
            Yuva
          </span>
          <span className={`${titleSizeMap[size]} text-[#F25C05] font-black drop-shadow-sm`}>
            Setu
          </span>
        </div>
        {showTagline && (
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="w-5 h-[2px] bg-[#F25C05] rounded-full inline-block" />
            <span className={`${taglineSizeMap[size]} ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} font-bold uppercase tracking-[0.22em]`}>
              Samajh Se Safalta Tak
            </span>
            <span className="w-5 h-[2px] bg-[#F25C05] rounded-full inline-block" />
          </div>
        )}
      </div>
    );
  }

  // Horizontal variant (Ideal for Navbar & Header)
  if (variant === 'horizontal') {
    return (
      <div
        id={containerId}
        onClick={onClick}
        className={`inline-flex items-center gap-3 select-none ${onClick ? 'cursor-pointer group' : ''} ${className}`}
      >
        <div className={`${iconSizeMap[size]} shrink-0 transition-transform group-hover:scale-105 duration-200`}>
          <LogoEmblem {...emblemProps} />
        </div>
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-baseline gap-1 font-['Outfit'] font-black">
            <span className={`${titleSizeMap[size]} ${theme === 'light' ? 'text-[#0A2540]' : 'text-white'} font-black tracking-tight group-hover:text-orange-200 transition-colors`}>
              Yuva
            </span>
            <span className={`${titleSizeMap[size]} font-black tracking-tight text-[#F25C05]`}>
              Setu
            </span>
          </div>
          {showTagline && (
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2.5 h-[1.5px] bg-[#F25C05] rounded-full" />
              <span className={`${taglineSizeMap[size]} font-bold tracking-[0.18em] ${theme === 'light' ? 'text-slate-600' : 'text-slate-300'} uppercase whitespace-nowrap`}>
                Samajh Se Safalta Tak
              </span>
              <span className="w-2.5 h-[1.5px] bg-[#F25C05] rounded-full" />
            </div>
          )}
        </div>
      </div>
    );
  }

  // Footer variant
  if (variant === 'footer') {
    return (
      <div
        id={containerId}
        onClick={onClick}
        className={`flex flex-col items-start gap-3 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className={`${iconSizeMap[size]} shrink-0`}>
            <LogoEmblem {...emblemProps} />
          </div>
          <div className="flex items-baseline gap-1 font-['Outfit'] font-black">
            <span className={`${titleSizeMap[size]} text-white font-black tracking-tight`}>
              Yuva
            </span>
            <span className={`${titleSizeMap[size]} font-black text-[#F25C05]`}>
              Setu
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-[2px] bg-[#F25C05] rounded-full" />
          <span className="text-xs md:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-200">
            Samajh Se Safalta Tak
          </span>
          <span className="w-4 h-[2px] bg-[#F25C05] rounded-full" />
        </div>
      </div>
    );
  }

  // Default Badge Pill ('badge')
  return (
    <div
      id={containerId}
      onClick={onClick}
      className={`inline-flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 ${className}`}
    >
      <div className={iconSizeMap[size]}>
        <LogoEmblem {...emblemProps} />
      </div>
      <div className="flex items-baseline gap-1 font-['Outfit'] font-bold">
        <span className="text-white text-sm font-extrabold">Yuva</span>
        <span className="text-sm font-extrabold text-[#F25C05]">
          Setu
        </span>
      </div>
    </div>
  );
};
