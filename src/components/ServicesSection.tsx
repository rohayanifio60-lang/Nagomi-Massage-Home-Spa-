import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type LocalizedContent } from '../data/content';
import {
  buildServiceInquiryMessage,
  buildWhatsAppUrl,
  type JakartaRegionId,
  type Language,
  type ServiceId,
} from '../utils/whatsapp';
import { SafeSpaImage } from './SafeSpaImage';

interface ServicesSectionProps {
  language: Language;
  content: LocalizedContent['servicesSection'];
  selectedServiceId: ServiceId | null;
  selectedRegionId: JakartaRegionId;
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({
  language,
  content,
  selectedServiceId,
  selectedRegionId,
  onSelectService,
}: ServicesSectionProps) {
  const featured = SERVICES[0];
  const rest = SERVICES.slice(1);

  const featuredWaUrl = buildWhatsAppUrl(
    buildServiceInquiryMessage(featured.id, language, selectedRegionId)
  );

  return (
    <section
      id="layanan"
      className="py-20 md:py-28 bg-[#F7F7F4] border-b border-[#E4E4DE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial section header */}
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="text-xs font-medium tracking-[0.14em] text-[#8A7249] uppercase mb-3">
            {content.kicker}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-medium text-[#191B18] [text-wrap:balance]">
            {content.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F544D]">
            {content.note}
          </p>
        </div>

        {/* Featured 2-column horizontal split for 01. Body Massage */}
        <article
          className={`grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border transition-colors duration-200 mb-8 ${
            selectedServiceId === featured.id
              ? 'border-[#264236]'
              : 'border-[#E4E4DE]'
          }`}
        >
          <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#1D201D]">
            <SafeSpaImage
              src={featured.image}
              alt={featured.title[language]}
              objectPosition={featured.objectPosition}
              className="w-full h-full transition-transform duration-500 hover:scale-[1.03]"
            />
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#8A7249] tabular-nums">
                {featured.index}. {featured.meta[language]}
              </p>
              <h3 className="mt-4 font-display text-3xl sm:text-4xl font-medium text-[#191B18] leading-tight">
                {featured.title[language]}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#264236]">
                {featured.subtitle[language]}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-[#4F544D]">
                {featured.description[language]}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4E4DE] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectService(featured.id)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#264236] text-white text-sm font-medium hover:bg-[#1B3127] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#264236]"
              >
                {content.selectBtn}
              </button>
              <a
                href={featuredWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191B18] hover:text-[#264236] transition-colors border-b border-[#191B18]/30 hover:border-[#264236] pb-0.5 whitespace-nowrap shrink-0"
              >
                {content.directWaBtn}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* Refined 2x2 editorial grid for services 02 – 05 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {rest.map((service) => {
            const isSelected = selectedServiceId === service.id;
            const serviceWaUrl = buildWhatsAppUrl(
              buildServiceInquiryMessage(service.id, language, selectedRegionId)
            );

            return (
              <article
                key={service.id}
                className={`flex flex-col h-full bg-white border transition-colors duration-200 ${
                  isSelected ? 'border-[#264236]' : 'border-[#E4E4DE]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D201D]">
                  <SafeSpaImage
                    src={service.image}
                    alt={service.title[language]}
                    objectPosition={service.objectPosition}
                    className="w-full h-full transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <div className="flex-1 p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.06em] text-[#8A7249] tabular-nums">
                      {service.index}. {service.meta[language]}
                    </p>
                    <h3 className="mt-3 font-display text-2xl sm:text-[1.9rem] font-medium text-[#191B18] leading-snug">
                      {service.title[language]}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#264236]">
                      {service.subtitle[language]}
                    </p>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#4F544D]">
                      {service.description[language]}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E4E4DE] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#264236] text-white text-sm font-medium hover:bg-[#1B3127] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#264236]"
                    >
                      {content.selectBtn}
                    </button>
                    <a
                      href={serviceWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191B18] hover:text-[#264236] transition-colors border-b border-[#191B18]/30 hover:border-[#264236] pb-0.5 whitespace-nowrap shrink-0"
                    >
                      {content.directWaBtn}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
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
