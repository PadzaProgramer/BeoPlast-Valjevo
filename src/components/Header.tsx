import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BeoPlastLogo } from './BeoPlastLogo';
import { CONTACT_INFO } from '../data/beoplastData';

interface HeaderProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'Proizvodi', href: '#proizvodi' },
  { label: 'Tehničke prednosti', href: '#prednosti' },
  { label: 'Naši radovi', href: '#radovi' },
  { label: 'Kontakt', href: '#kontakt' },
];

export function Header({ onOpenQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0D1117]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0D1117] border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#pocetna"
          aria-label="BeoPlast Valjevo — Početna"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
        >
          <BeoPlastLogo variant="header" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Glavna navigacija"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-slate-300 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#3B82F6] hover:after:w-full after:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct phone + Primary CTA */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <a
            href={CONTACT_INFO.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onOpenQuote}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
          >
            Besplatna ponuda
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Zatvori meni' : 'Otvori meni'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Smooth Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0D1117] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 text-base font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-slate-200 border border-white/15 hover:border-white/30 rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors cursor-pointer"
              >
                Besplatna ponuda
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
