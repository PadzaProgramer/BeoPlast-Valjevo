import { FINISH_SWATCHES, PROFILE_RENDERS } from '../data/beoplastData';

export function TechExcellenceSection() {
  return (
    <section
      id="prednosti"
      className="bg-[#0D1117] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#60A5FA]">
              Tehničke prednosti
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Zašto BeoPlast Valjevo?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            Kombinujemo proverene višekomorne PVC i aluminijumske profile sa termo-prekidom,
            preciznu izradu po meri i čistu montažu na terenu.
          </p>
        </div>

        {/* Asymmetric Dark Architectural Bento Grid */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 1: Featured Wide Bento Card — Energetska efikasnost + real triple-glazed cross section */}
          <div className="lg:col-span-7 bg-[#161B22] border border-white/10 rounded-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 flex flex-col justify-between h-full">
              <div>
                <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                  01 / Termoizolacija
                </span>
                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Energetska efikasnost
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  Smanjite račune za grejanje i hlađenje uz višekomorne profile i kvalitetne
                  staklo-pakete. Troslojno niskoemisiono staklo punjeno argonom sprečava gubitak
                  toplote i kondenzaciju.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-lg font-semibold text-white tabular-nums">
                    3 stakla
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Low-E + Argon ispuna</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-white tabular-nums">
                    6–7 komora
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Čelično ojačanje profila</p>
                </div>
              </div>
            </div>

            {/* Real attached cross-section render */}
            <div className="sm:col-span-5 bg-white rounded-md p-3 flex items-center justify-center aspect-square overflow-hidden">
              <img
                src={PROFILE_RENDERS.tripleGlazed}
                alt={PROFILE_RENDERS.tripleGlazedAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Card 2: Zvučna izolacija i mir */}
          <div className="lg:col-span-5 bg-[#161B22] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                02 / Akustika i dihtovanje
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
                Zvučna izolacija i mir
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Pouzdano zaptivanje koje eliminiše gradsku buku i promaju. Višestepene EPDM gume i
                kvalitetan okov obezbeđuju hermetičko naleganje krila tokom svih godišnjih doba.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Trostruko EPDM dihtovanje</span>
              <span className="font-mono text-white tabular-nums">do 44 dB</span>
            </div>
          </div>

          {/* Card 3: Moderna estetika + Finish Swatches + Golden Oak Cross Section */}
          <div className="lg:col-span-7 bg-[#161B22] border border-white/10 rounded-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-8">
              <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                03 / Boje i dekori
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
                Moderna estetika
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Dostupno u klasičnoj beloj, popularnoj antracit sivoj (RAL 7016) i vernim dekorima
                drveta otpornim na UV zračenje i vremenske uslove.
              </p>

              {/* Architectural Finish Swatches */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                {FINISH_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="flex items-center gap-3 p-2.5 rounded-md bg-[#0D1117] border border-white/10"
                  >
                    <span
                      className="w-7 h-7 rounded shrink-0 border"
                      style={{ backgroundColor: swatch.color, borderColor: swatch.border }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{swatch.name}</p>
                      <p className="text-[11px] font-mono text-slate-400 truncate">{swatch.code}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-4 bg-white rounded-md p-3 flex items-center justify-center aspect-square overflow-hidden">
              <img
                src={PROFILE_RENDERS.goldenOak}
                alt={PROFILE_RENDERS.goldenOakAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Card 4: Poštovanje rokova */}
          <div className="lg:col-span-5 bg-[#161B22] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-[#60A5FA] tabular-nums">
                04 / Preciznost i odgovornost
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white tracking-tight">
                Poštovanje rokova
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Tačna izrada po meri i uredna, profesionalna ugradnja bez skrivenih troškova.
                Svaki element se kontroliše pre isporuke i precizno šteluje nakon montaže.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Valjevo i Kolubarski okrug</span>
              <span className="font-mono text-white">Direktna isporuka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
