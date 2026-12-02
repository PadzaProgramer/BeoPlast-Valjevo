import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/beoplastData';

interface HeroProps {
  onOpenQuote: () => void;
}

export function Hero({ onOpenQuote }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="pocetna"
      className="relative bg-[#0D1117] text-white overflow-hidden border-b border-white/10"
    >
      {/* Full-bleed architectural installation photograph with directional scrim */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {!heroImgFailed ? (
          <img
            src={HERO_MEDIA.mainImage}
            alt={HERO_MEDIA.mainAlt}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-55 lg:opacity-65 scale-[1.01]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0D1117] via-[#161B22] to-[#0D1117]" />
        )}
        {/* Measured contrast scrim ensuring > 7:1 text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0D1117] via-[#0D1117]/90 to-[#0D1117]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-[#0D1117]/50"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Frame */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Primary Editorial Column */}
          <div className="lg:col-span-8">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#60A5FA] mb-5">
              Valjevo i okolina <span className="text-slate-500 mx-2">·</span> PVC i AL Sistemi
            </p>

            <h1 className="text-[2.15rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white max-w-3xl">
              PVC i aluminijumska stolarija nove generacije u Valjevu.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Izrada i profesionalna ugradnja višekomornih PVC i AL prozora, kliznih sistema,
              modernih ulaznih vrata i staklenih fasada. Maksimalna termoizolacija i preciznost
              izrade.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              >
                <span>Zatraži besplatnu ponudu</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#radovi"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/35 rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                Pogledaj naše radove
              </a>
            </div>
          </div>

          {/* Architectural Reference Detail Strip on Desktop */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="bg-[#161B22]/90 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D1117]">
                <img
                  src={HERO_MEDIA.detailImage}
                  alt={HERO_MEDIA.detailAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3.5 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-400">Aluminijumski stakleni portali</p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    Realizacija po meri objekta
                  </p>
                </div>
                <a
                  href="#radovi"
                  aria-label="Otvori galeriju radova"
                  className="w-9 h-9 rounded-md border border-white/15 hover:border-[#3B82F6] hover:text-[#60A5FA] inline-flex items-center justify-center text-slate-300 transition-colors shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Technical Bar (Clean unboxed hairline strip) */}
        <div className="mt-12 lg:mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-y-3 gap-x-8 text-xs sm:text-sm text-slate-300">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-medium">
            <span className="text-white">Troslojno termo-staklo</span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-white">PVC &amp; AL sistemi</span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-white">Po meri</span>
          </div>
          <p className="text-slate-400">
            Valjevo · Petnica · Divčibare · Kolubarski okrug
          </p>
        </div>
      </div>
    </section>
  );
}
