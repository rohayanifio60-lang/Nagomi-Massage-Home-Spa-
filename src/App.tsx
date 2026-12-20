import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { CONTENT, HERO_IMAGE, JAKARTA_REGIONS } from './data/content';
import {
  buildGeneralInquiryMessage,
  buildTherapistPhotoRequestMessage,
  buildWhatsAppUrl,
  type JakartaRegionId,
  type Language,
  type ServiceId,
} from './utils/whatsapp';
import { Header } from './components/Header';
import { SafeSpaImage } from './components/SafeSpaImage';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  const [language, setLanguage] = useState<Language>('id');
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>('body-massage');
  const [hasPickedService, setHasPickedService] = useState(false);
  const [selectedRegionId, setSelectedRegionId] =
    useState<JakartaRegionId>('selatan');

  const t = CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    buildGeneralInquiryMessage(language)
  );
  const therapistCatalogUrl = buildWhatsAppUrl(
    buildTherapistPhotoRequestMessage(language, selectedRegionId)
  );

  const handleSelectServiceAndScroll = (serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    setHasPickedService(true);
    const target = document.getElementById('reservasi');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F7F4] text-[#191B18]">
      <Header
        language={language}
        onChangeLanguage={setLanguage}
        content={t.nav}
        whatsappUrl={generalWhatsAppUrl}
      />

      <main>
        {/* Full-bleed Luxury Hero */}
        <section className="relative min-h-[88svh] lg:min-h-[92svh] flex items-end overflow-hidden bg-[#141614]">
          <div className="absolute inset-0">
            <SafeSpaImage
              src={HERO_IMAGE}
              alt="Nagomi Massage Home Spa luxury residence sanctuary in Jakarta"
              loading="eager"
              className="w-full h-full object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0E100E]/55 lg:bg-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E100E]/92 via-[#0E100E]/50 to-[#0E100E]/35"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0E100E]/88 via-[#0E100E]/48 to-transparent"
            />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-24">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#DDD2B8] mb-5">
                {t.hero.kicker}
              </p>

              <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.06] font-medium text-white tracking-[0.01em] [text-wrap:balance]">
                {t.hero.title}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-[#E7E6DF] max-w-xl">
                {t.hero.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#reservasi"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#264236] text-white text-sm font-medium border border-[#3B5F50] hover:bg-[#1E362C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141614] focus-visible:ring-white"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  {t.hero.primaryCta}
                </a>

                <a
                  href="#layanan"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white border-b border-white/40 hover:border-white pb-1 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.secondaryCta}
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width 4-pillar horizontal trust strip */}
        <section
          aria-label="Service highlights"
          className="bg-white border-b border-[#E4E4DE]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <dl className="grid grid-cols-2 lg:grid-cols-4 border-x-0">
              {t.pillars.map((pillar, idx) => (
                <div
                  key={pillar.value}
                  className={`py-6 sm:py-9 ${
                    idx % 2 === 1 ? 'pl-5 sm:pl-8 border-l border-[#E4E4DE]' : 'pr-5 sm:pr-8'
                  } ${idx >= 2 ? 'border-t lg:border-t-0 border-[#E4E4DE]' : ''} ${
                    idx > 0 ? 'lg:pl-8 lg:border-l lg:border-[#E4E4DE]' : ''
                  } ${idx < 3 ? 'lg:pr-8' : ''}`}
                >
                  <dt className="font-display text-2xl sm:text-3xl font-medium text-[#191B18] tabular-nums">
                    {pillar.value}
                  </dt>
                  <dd className="mt-1.5 text-xs sm:text-[13px] text-[#565B54] leading-snug">
                    {pillar.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 5 Signature Massage Rituals */}
        <ServicesSection
          language={language}
          content={t.servicesSection}
          selectedServiceId={hasPickedService ? selectedServiceId : null}
          selectedRegionId={selectedRegionId}
          onSelectService={handleSelectServiceAndScroll}
        />

        {/* Freedom to Choose Therapist Photo & Concierge Process */}
        <section
          id="terapis"
          className="py-20 md:py-28 bg-[#141614] text-white"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] text-[#C8B287] uppercase mb-3">
                  {t.therapistsSection.kicker}
                </p>
                <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] font-medium text-white [text-wrap:balance]">
                  {t.therapistsSection.title}
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-[#C2C5BC]">
                  {t.therapistsSection.description}
                </p>
                <div className="mt-8">
                  <a
                    href={therapistCatalogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-white text-[#141614] text-sm font-medium hover:bg-[#EAEAE3] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141614] focus-visible:ring-white"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    {t.therapistsSection.cta}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <p className="mt-4 text-xs text-[#94998F]">
                    {t.therapistsSection.footnote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-white/12 border-y border-white/12">
                {t.therapistsSection.steps.map((step) => (
                  <div
                    key={step.index}
                    className="py-7 sm:py-8 grid grid-cols-12 gap-4 sm:gap-6 items-start"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-2xl sm:text-3xl text-[#C8B287] tabular-nums leading-none">
                      {step.index}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-sans text-base sm:text-lg font-medium text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#B2B6AC] max-w-xl">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* All 5 Jakarta Districts Interactive Coverage */}
        <section id="wilayah" className="py-20 md:py-28 bg-[#F7F7F4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#8A7249] uppercase mb-3">
                  {t.areasSection.kicker}
                </p>
                <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] leading-[1.12] font-medium text-[#191B18] [text-wrap:balance]">
                  {t.areasSection.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#4F544D]">
                  {t.areasSection.description}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#264236] lg:text-right max-w-xs">
                {t.areasSection.freeTransportNote}
              </p>
            </div>

            <div className="divide-y divide-[#D9D9D1] border-y border-[#D9D9D1]">
              {JAKARTA_REGIONS.map((region) => {
                const isActive = selectedRegionId === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedRegionId(region.id)}
                    aria-pressed={isActive}
                    className={`w-full text-left py-7 sm:py-8 px-4 sm:px-6 transition-colors duration-150 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#264236] ${
                      isActive ? 'bg-white' : 'hover:bg-white/60'
                    }`}
                  >
                    <div className="md:col-span-3">
                      <span className="font-display text-2xl sm:text-[1.85rem] font-medium text-[#191B18]">
                        {region.name[language]}
                      </span>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-sm font-medium text-[#2F332E]">
                        {region.neighborhoods}
                      </p>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#5B6058]">
                        {region.note[language]}
                      </p>
                    </div>
                    <div className="md:col-span-3 md:text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium ${
                          isActive ? 'text-[#264236]' : 'text-[#60655E]'
                        }`}
                      >
                        {isActive && (
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        )}
                        {isActive
                          ? t.areasSection.selectedArea
                          : t.areasSection.selectArea}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Direct WhatsApp Concierge Booking */}
        <BookingSection
          language={language}
          content={t.bookingSection}
          selectedServiceId={selectedServiceId}
          selectedRegionId={selectedRegionId}
          onChangeService={setSelectedServiceId}
          onChangeRegion={setSelectedRegionId}
        />
      </main>

      <Footer
        language={language}
        content={t.footer}
        nav={t.nav}
        whatsappUrl={generalWhatsAppUrl}
      />

      <FloatingControls
        whatsappUrl={generalWhatsAppUrl}
        whatsappAria={t.floating.whatsappAria}
        scrollTopAria={t.floating.scrollTopAria}
      />
    </div>
  );
}
