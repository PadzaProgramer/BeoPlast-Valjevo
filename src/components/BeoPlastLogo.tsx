interface BeoPlastLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function BeoPlastLogo({ variant = 'header', className = '' }: BeoPlastLogoProps) {
  if (variant === 'footer') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <BpMonogram className="w-11 h-11 shrink-0" />
        <div className="flex flex-col leading-none">
          <span className="text-[11px] font-medium tracking-[0.22em] text-slate-400">
            PVC <span className="text-[#3B82F6]">|</span> AL SYSTEM
          </span>
          <span className="mt-1 text-xl font-bold tracking-tight whitespace-nowrap">
            <span className="text-white">BEO</span>
            <span className="text-[#3B82F6]">PLAST</span>
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.3em] text-slate-300">
            VALJEVO
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BpMonogram className="w-8 h-8 shrink-0" />
      <span className="text-[17px] font-bold tracking-tight leading-none whitespace-nowrap">
        <span className="text-white">BEO</span>
        <span className="text-[#3B82F6]">PLAST</span>
        <span className="ml-2 text-slate-300 font-medium text-sm tracking-[0.12em]">VALJEVO</span>
      </span>
    </span>
  );
}

function BpMonogram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left architectural bracket (white) */}
      <path
        d="M32 6H8V58H32"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      {/* Right bottom architectural accent bracket (steel blue) */}
      <path
        d="M32 58H48V49"
        stroke="#3B82F6"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      {/* Geometric B (white) */}
      <path
        d="M15 16H27.5C32.2 16 35.2 18.6 35.2 22.8C35.2 25.8 33.4 28.1 30.7 29.2C34 30.2 36.2 32.9 36.2 36.7C36.2 41.6 32.6 44.8 27 44.8H15V16ZM21.2 21.2V27.2H26.4C28.3 27.2 29.3 26 29.3 24.2C29.3 22.3 28.2 21.2 26.4 21.2H21.2ZM21.2 32.2V39.4H26.9C29.1 39.4 30.3 38.1 30.3 35.8C30.3 33.5 29.1 32.2 26.9 32.2H21.2Z"
        fill="#FFFFFF"
      />
      {/* Geometric P (precision steel blue) */}
      <path
        d="M37.5 16H49.2C54.6 16 58.2 19.4 58.2 24.8C58.2 30.2 54.6 33.7 49.2 33.7H43.7V44.8H37.5V16ZM43.7 21.4V28.3H48.5C50.7 28.3 52 27 52 24.8C52 22.7 50.7 21.4 48.5 21.4H43.7Z"
        fill="#2563EB"
      />
    </svg>
  );
}
