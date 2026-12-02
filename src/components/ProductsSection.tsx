import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS, QuoteCategory } from '../data/beoplastData';

interface ProductsSectionProps {
  onSelectProductCategory: (category: QuoteCategory) => void;
}

export function ProductsSection({ onSelectProductCategory }: ProductsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="proizvodi" className="bg-[#F4F6F9] py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB]">
            Proizvodni program
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D1117] leading-tight">
            Sistemi prilagođeni modernoj arhitekturi
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Od energetski efikasnih prozora za porodične kuće do velikih aluminijumskih kliznih
            sistema i fasada.
          </p>
        </div>

        {/* 6 Product Cards */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {PRODUCTS.map((product) => {
            const isFailed = failedImages[product.id];
            return (
              <article
                key={product.id}
                className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-colors duration-200 hover:border-slate-300"
              >
                {/* Media Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  {!isFailed ? (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0D1117] to-[#161B22] p-6 text-center">
                      <span className="text-sm font-medium text-slate-300">{product.title}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Quiet Technical Spec Line (Zero-Pill Discipline) */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono text-[#2563EB] font-medium tabular-nums">
                      {product.technicalNote}
                    </span>
                    <span>Po meri</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold text-[#0D1117] tracking-tight">
                    {product.title}
                  </h3>

                  {/* Clean typographic specs separated by middot */}
                  <p className="mt-2 text-xs font-medium text-slate-700 leading-relaxed">
                    {product.specs.join(' · ')}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                    {product.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectProductCategory(product.quoteCategory)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#0D1117] hover:text-white bg-[#F4F6F9] hover:bg-[#2563EB] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <span>Zatraži ponudu za ovaj sistem</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
