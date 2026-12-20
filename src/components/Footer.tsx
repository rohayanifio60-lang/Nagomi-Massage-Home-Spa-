import { JAKARTA_REGIONS, type LocalizedContent } from '../data/content';
import { WHATSAPP_DISPLAY, type Language } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  language: Language;
  content: LocalizedContent['footer'];
  nav: LocalizedContent['nav'];
  whatsappUrl: string;
}

export function Footer({ language, content, nav, whatsappUrl }: FooterProps) {
  return (
    <footer className="bg-[#141614] text-[#D8D8D0] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-medium tracking-[0.04em] text-white"
            >
              Nagomi Massage Home Spa
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#A8ABA2] max-w-md">
              {content.tagline}
            </p>
            <p className="mt-4 text-xs font-medium tracking-[0.06em] text-[#C8B287]">
              {content.hours}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-white mb-4">
              {content.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A8ABA2]">
              <li>
                <a href="#layanan" className="hover:text-white transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#terapis" className="hover:text-white transition-colors">
                  {nav.therapists}
                </a>
              </li>
              <li>
                <a href="#wilayah" className="hover:text-white transition-colors">
                  {nav.areas}
                </a>
              </li>
              <li>
                <a href="#reservasi" className="hover:text-white transition-colors">
                  {nav.reserve}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-white mb-4">
              {content.areasTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A8ABA2]">
              {JAKARTA_REGIONS.map((region) => (
                <li key={region.id}>
                  <a href="#wilayah" className="hover:text-white transition-colors">
                    {region.name[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-white mb-4">
              {content.contactTitle}
            </h3>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-base font-medium text-white hover:text-[#25D366] transition-colors tabular-nums"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
              {WHATSAPP_DISPLAY}
            </a>
            <p className="mt-3 text-xs text-[#91968C] leading-relaxed">
              {content.hours}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D9288]">
          <p>
            © {new Date().getFullYear()} Nagomi Massage Home Spa. {content.rights}
          </p>
          <p>Jakarta · 24 Hours</p>
        </div>
      </div>
    </footer>
  );
}
