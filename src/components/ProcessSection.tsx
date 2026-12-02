import { PROCESS_STEPS } from '../data/beoplastData';

export function ProcessSection() {
  return (
    <section id="proces" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB]">Kako radimo</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0D1117]">
            Od prvog poziva do završene montaže
          </h2>
        </div>

        {/* Clean 4-Step Horizontal Stepper */}
        <div className="mt-12 lg:mt-14 relative">
          {/* Desktop hairline connector */}
          <div
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-slate-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#0D1117] text-white font-mono text-sm font-medium tabular-nums">
                    {item.step}
                  </span>
                  <div className="h-px flex-1 bg-slate-200 lg:hidden" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0D1117] tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
