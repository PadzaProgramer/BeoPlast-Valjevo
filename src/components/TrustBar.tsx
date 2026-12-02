import { TRUST_PILLARS } from '../data/beoplastData';

export function TrustBar() {
  return (
    <section
      aria-label="Ključne prednosti usluge"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-slate-200 border-x border-slate-200">
          {TRUST_PILLARS.map((item) => (
            <div key={item.number} className="bg-white p-6 lg:p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                  {item.number}
                </span>
                <h2 className="mt-2.5 text-[15px] font-semibold text-[#0D1117] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
