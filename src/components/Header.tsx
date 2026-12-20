import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../utils/whatsapp';
import type { LocalizedContent } from '../data/content';

interface HeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  content: LocalizedContent['nav'];
  whatsappUrl: string;
}

export function Header({
  language,
  onChangeLanguage,
  content,
  whatsappUrl,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#layanan', label: content.services },
    { href: '#terapis', label: content.therapists },
    { href: '#wilayah', label: content.areas },
    { href: '#reservasi', label: content.reserve },
  ];

  const isLightBar = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isLightBar
          ? 'bg-[#F7F7F4]/95 backdrop-blur-md border-b border-[#E4E4DE] text-[#191B18]'
          : 'bg-gradient-to-b from-[#0E100E]/70 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl md:text-[1.75rem] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#264236] rounded-sm"
        >
          Nagomi
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-[0.02em]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 ${
                isLightBar
                  ? 'text-[#3D423B] hover:text-[#191B18] hover:border-[#264236]'
                  : 'text-white/85 hover:text-white hover:border-white/70'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Compact ID / EN switch + single primary action */}
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className={`flex items-center rounded-md p-0.5 text-xs font-medium ${
              isLightBar
                ? 'bg-[#EBEBE5] text-[#454A43]'
                : 'bg-white/15 text-white/80 backdrop-blur-sm'
            }`}
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('id')}
              aria-pressed={language === 'id'}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'id'
                  ? isLightBar
                    ? 'bg-white text-[#191B18] shadow-xs'
                    : 'bg-white text-[#191B18]'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                language === 'en'
                  ? isLightBar
                    ? 'bg-white text-[#191B18] shadow-xs'
                    : 'bg-white text-[#191B18]'
                  : 'hover:opacity-100 opacity-80'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-[0.02em] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#264236] ${
              isLightBar
                ? 'bg-[#264236] text-white hover:bg-[#1B3127]'
                : 'bg-white text-[#191B18] hover:bg-[#F0F0EB]'
            }`}
          >
            {content.cta}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? content.menuClose : content.menuOpen}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md transition-colors cursor-pointer shrink-0 ${
              isLightBar
                ? 'text-[#191B18] hover:bg-[#EBEBE5]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#F7F7F4] border-t border-[#E4E4DE] px-5 pb-6 pt-3 text-[#191B18]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E4E4DE]">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-sm font-medium text-[#191B18] hover:text-[#264236] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#264236] text-white text-sm font-medium hover:bg-[#1B3127] transition-colors"
          >
            {content.cta}
          </a>
        </div>
      )}
    </header>
  );
}
