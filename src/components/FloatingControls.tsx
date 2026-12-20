import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingControlsProps {
  whatsappUrl: string;
  whatsappAria: string;
  scrollTopAria: string;
}

export function FloatingControls({
  whatsappUrl,
  whatsappAria,
  scrollTopAria,
}: FloatingControlsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-center gap-2.5 sm:gap-3">
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label={scrollTopAria}
        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#191B18] text-white border border-white/15 shadow-lg flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-[#264236] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#264236] ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappAria}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center transition-transform duration-150 hover:scale-105 hover:bg-[#20BE5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
      </a>
    </div>
  );
}
