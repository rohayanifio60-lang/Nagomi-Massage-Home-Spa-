import { useState, type FormEvent } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { JAKARTA_REGIONS, SERVICES, type LocalizedContent } from '../data/content';
import {
  buildBookingFormMessage,
  buildWhatsAppUrl,
  validateBookingInput,
  type BookingValidationResult,
  type JakartaRegionId,
  type Language,
  type ServiceId,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  language: Language;
  content: LocalizedContent['bookingSection'];
  selectedServiceId: ServiceId;
  selectedRegionId: JakartaRegionId;
  onChangeService: (serviceId: ServiceId) => void;
  onChangeRegion: (regionId: JakartaRegionId) => void;
}

export function BookingSection({
  language,
  content,
  selectedServiceId,
  selectedRegionId,
  onChangeService,
  onChangeRegion,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [requestPhotos, setRequestPhotos] = useState(true);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingValidationResult['errors']>({});
  const [prepared, setPrepared] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingInput({
      name,
      regionId: selectedRegionId,
      serviceId: selectedServiceId,
      language,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setPrepared(null);
      return;
    }

    setErrors({});
    const message = buildBookingFormMessage({
      name,
      regionId: selectedRegionId,
      serviceId: selectedServiceId,
      address,
      preferredTime,
      requestPhotos,
      notes,
      language,
    });

    setPrepared({
      message,
      url: buildWhatsAppUrl(message),
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="reservasi"
      className="py-20 md:py-28 bg-white border-t border-[#E4E4DE]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8A7249] uppercase mb-3">
              {content.kicker}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.14] font-medium text-[#191B18] [text-wrap:balance]">
              {content.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4F544D]">
              {content.description}
            </p>

            <div className="mt-10 divide-y divide-[#E4E4DE] border-y border-[#E4E4DE]">
              {content.highlights.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="font-sans text-sm font-semibold text-[#191B18]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#555A53]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right reservation form / ready state */}
          <div className="lg:col-span-7 bg-[#F7F7F4] border border-[#E4E4DE] p-6 sm:p-10">
            {prepared ? (
              <div data-testid="booking-ready-state" className="space-y-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#264236] uppercase mb-2">
                    Nagomi Concierge
                  </p>
                  <h3 className="font-display text-3xl font-medium text-[#191B18]">
                    {content.form.readyTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#4F544D]">
                    {content.form.readySubtitle}
                  </p>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#191B18] bg-white border border-[#E4E4DE] p-5">
                  {prepared.message}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={prepared.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="prepared-whatsapp-link"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1FA855] transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    {content.form.openWhatsAppBtn}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-white border border-[#D4D4CD] text-sm font-medium text-[#191B18] hover:border-[#264236] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#264236]" aria-hidden="true" />
                        {content.form.copiedLabel}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        {content.form.copyBtn}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPrepared(null)}
                    className="px-3 py-2 text-sm font-medium text-[#4F544D] hover:text-[#191B18] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {content.form.editBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                    >
                      {content.form.nameLabel} *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder={content.form.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] placeholder:text-[#868B82] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236]"
                    />
                    {errors.name && (
                      <p
                        id="booking-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#A63A2A] font-medium"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-region"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                    >
                      {content.form.regionLabel} *
                    </label>
                    <select
                      id="booking-region"
                      value={selectedRegionId}
                      onChange={(e) =>
                        onChangeRegion(e.target.value as JakartaRegionId)
                      }
                      className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236]"
                    >
                      {JAKARTA_REGIONS.map((region) => (
                        <option key={region.id} value={region.id}>
                          {region.name[language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                  >
                    {content.form.serviceLabel} *
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => onChangeService(e.target.value as ServiceId)}
                    className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.index}. {service.title[language]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-address"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                    >
                      {content.form.addressLabel}
                    </label>
                    <input
                      id="booking-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={content.form.addressPlaceholder}
                      className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] placeholder:text-[#868B82] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                    >
                      {content.form.timeLabel}
                    </label>
                    <input
                      id="booking-time"
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder={content.form.timePlaceholder}
                      className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] placeholder:text-[#868B82] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold tracking-[0.04em] text-[#2F332E] mb-2"
                  >
                    {content.form.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={content.form.notesPlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#D6D6CE] text-sm text-[#191B18] placeholder:text-[#868B82] focus:outline-none focus:border-[#264236] focus:ring-1 focus:ring-[#264236] resize-y"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    id="booking-request-photos"
                    type="checkbox"
                    checked={requestPhotos}
                    onChange={(e) => setRequestPhotos(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#264236] shrink-0"
                  />
                  <span className="text-sm text-[#393D37] leading-snug">
                    {content.form.photoCheckbox}
                  </span>
                </label>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-[#264236] text-white text-sm font-medium hover:bg-[#1B3127] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#264236]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    {content.form.submitBtn}
                  </button>
                  <p className="text-xs text-[#60655E]">
                    {content.form.validationHint}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
