import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Facebook, Instagram, X } from 'lucide-react';
import {
  CONTACT_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/beoplastData';

const INITIAL_ALL_LIMIT = 12;

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Svi radovi');
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Svi radovi') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'Svi radovi' && !showAll) {
      return filteredItems.slice(0, INITIAL_ALL_LIMIT);
    }
    return filteredItems;
  }, [activeCategory, filteredItems, showAll]);

  const categoryCounts = useMemo(() => {
    const counts: Record<GalleryCategory, number> = {
      'Svi radovi': GALLERY_ITEMS.length,
      Prozori: 0,
      'Ulazna vrata': 0,
      'Klizni sistemi i AL': 0,
      'Roletne i komarnici': 0,
    };
    for (const item of GALLERY_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  // Lightbox keyboard navigation & scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section id="radovi" className="bg-[#F4F6F9] py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB]">Naši radovi</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D1117]">
              Realizovani projekti — Valjevo i okolina
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Pogledajte fotografije naših ugradnji direktno sa terena. Kliknite na fotografiju za
              uvećan prikaz.
            </p>
          </div>

          <p className="text-sm text-slate-500 font-mono tabular-nums shrink-0">
            Prikazano {visibleItems.length} od {filteredItems.length} fotografija
          </p>
        </div>

        {/* Interactive Filter Tabs (Functional Segmented Buttons) */}
        <div
          role="tablist"
          aria-label="Filter galerije radova"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-[#0D1117] text-white border-[#0D1117]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0D1117]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-2 font-mono text-xs tabular-nums ${
                    isActive ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Architectural Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {visibleItems.map((item, idx) => {
            const isFailed = failedImages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left bg-white border border-slate-200 hover:border-slate-300 rounded-lg overflow-hidden flex flex-col transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  {!isFailed ? (
                    <img
                      src={item.image}
                      alt={item.caption}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#161B22] p-4 text-center">
                      <span className="text-xs text-slate-300">{item.category}</span>
                    </div>
                  )}

                  {/* Subtle zoom affordance on hover */}
                  <div className="absolute inset-0 bg-[#0D1117]/0 group-hover:bg-[#0D1117]/25 transition-colors flex items-end justify-end p-3">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0D1117]/85 text-white">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-medium text-[#2563EB]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#0D1117] leading-snug line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expand / Collapse all photos & Social links */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
          <div>
            {activeCategory === 'Svi radovi' && filteredItems.length > INITIAL_ALL_LIMIT ? (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="px-6 py-3 text-sm font-semibold text-[#0D1117] bg-white hover:bg-slate-50 border border-slate-300 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                {showAll
                  ? 'Prikaži izdvojene projekte (12)'
                  : `Prikaži sve fotografije sa terena (${filteredItems.length})`}
              </button>
            ) : (
              <p className="text-sm text-slate-600">
                Sve fotografije su nastale na stvarnim montažama u Valjevu i okolini.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-500">Najnoviji radovi:</span>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0D1117] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              <Facebook className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
              <span>Facebook</span>
            </a>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#0D1117] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
              <span>Instagram ({CONTACT_INFO.instagramHandle})</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pregled fotografije projekta"
          className="fixed inset-0 z-50 bg-[#0D1117]/95 backdrop-blur-sm flex flex-col"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-white/10 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 min-w-0">
              <span className="font-mono text-white tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-[#60A5FA] font-medium truncate">
                {activeLightboxItem.category}
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-slate-400 truncate">
                {activeLightboxItem.location}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Zatvori pregled"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Prethodna fotografija"
              className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#161B22]/90 border border-white/15 text-white hover:border-[#3B82F6] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.caption}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-md border border-white/10 shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
              aria-label="Sledeća fotografija"
              className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#161B22]/90 border border-white/15 text-white hover:border-[#3B82F6] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="px-4 sm:px-6 py-4 border-t border-white/10 bg-[#0D1117] text-center shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base text-white font-medium max-w-3xl mx-auto">
              {activeLightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
