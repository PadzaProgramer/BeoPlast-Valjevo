import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BeoPlastLogo } from './BeoPlastLogo';
import { CONTACT_INFO, PRODUCTS, QuoteCategory } from '../data/beoplastData';

interface FooterProps {
  onSelectProductCategory: (category: QuoteCategory) => void;
}

export function Footer({ onSelectProductCategory }: FooterProps) {
  return (
    <footer
      id="kontakt"
      className="bg-[#0D1117] text-slate-300 border-t border-white/10 pt-16 pb-24 md:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Col 1: Brand, Mission & Social Profiles */}
          <div className="md:col-span-5">
            <BeoPlastLogo variant="footer" />
            <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-sm">
              Proizvodnja i profesionalna montaža višekomornih PVC i aluminijumskih prozora,
              ulaznih vrata, kliznih sistema, staklenih fasada, roletni i komarnika po meri.
            </p>

            {/* Official Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                <span>Facebook</span>
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                <span>Instagram ({CONTACT_INFO.instagramHandle})</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links to Product Categories */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Proizvodi</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProductCategory(product.quoteCategory)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {product.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Kontakt</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href="#ponuda"
                  className="inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                  <span>Viber / WhatsApp: {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3 text-slate-400">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="inline-flex items-center gap-3 text-slate-400 tabular-nums">
                <Clock className="w-4 h-4 text-[#3B82F6] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Registration Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 BeoPlast Valjevo. Sva prava zadržana.</p>
          <p className="font-mono tabular-nums text-center sm:text-right">
            {CONTACT_INFO.legalName} · PIB {CONTACT_INFO.pib} · MB {CONTACT_INFO.mb}
          </p>
        </div>
      </div>
    </footer>
  );
}
