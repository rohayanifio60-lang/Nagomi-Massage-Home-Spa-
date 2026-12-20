export type Language = 'id' | 'en';

export type JakartaRegionId =
  | 'pusat'
  | 'selatan'
  | 'barat'
  | 'timur'
  | 'utara';

export type ServiceId =
  | 'body-massage'
  | 'totok-wajah'
  | 'massage-scrub'
  | 'massage-vitality'
  | 'body-to-body';

export const WHATSAPP_DISPLAY = '0814-0161-0376';
export const WHATSAPP_RAW = '081401610376';
export const WHATSAPP_INTERNATIONAL = '6281401610376';

export interface BookingInput {
  name: string;
  regionId: JakartaRegionId;
  serviceId: ServiceId;
  address: string;
  preferredTime: string;
  requestPhotos: boolean;
  notes: string;
  language: Language;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    regionId?: string;
    serviceId?: string;
  };
}

export const SERVICE_LABELS: Record<ServiceId, Record<Language, string>> = {
  'body-massage': {
    id: 'Body Massage',
    en: 'Body Massage',
  },
  'totok-wajah': {
    id: 'Massage Totok Wajah',
    en: 'Facial Acupressure (Totok Wajah)',
  },
  'massage-scrub': {
    id: 'Massage Scrub',
    en: 'Botanical Body Scrub',
  },
  'massage-vitality': {
    id: 'Massage Vitality',
    en: 'Vitality & Deep Recovery Massage',
  },
  'body-to-body': {
    id: 'Massage Body to Body',
    en: 'Body to Body Relaxation Ritual',
  },
};

export const REGION_LABELS: Record<JakartaRegionId, Record<Language, string>> = {
  pusat: {
    id: 'Jakarta Pusat',
    en: 'Central Jakarta',
  },
  selatan: {
    id: 'Jakarta Selatan',
    en: 'South Jakarta',
  },
  barat: {
    id: 'Jakarta Barat',
    en: 'West Jakarta',
  },
  timur: {
    id: 'Jakarta Timur',
    en: 'East Jakarta',
  },
  utara: {
    id: 'Jakarta Utara',
    en: 'North Jakarta',
  },
};

/**
 * Normalizes an Indonesian phone number (e.g. "0814-0161-0376") into
 * international digits suitable for wa.me links.
 */
export function normalizeWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

/**
 * Validates reservation inputs required before preparing a WhatsApp booking message.
 */
export function validateBookingInput(
  input: Pick<BookingInput, 'name' | 'regionId' | 'serviceId' | 'language'>
): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};
  const isId = input.language === 'id';

  if (!input.name || input.name.trim().length < 2) {
    errors.name = isId
      ? 'Mohon isi nama lengkap Anda (minimal 2 karakter).'
      : 'Please enter your full name (at least 2 characters).';
  }

  if (!input.regionId || !(input.regionId in REGION_LABELS)) {
    errors.regionId = isId
      ? 'Mohon pilih wilayah Jakarta.'
      : 'Please select a Jakarta district.';
  }

  if (!input.serviceId || !(input.serviceId in SERVICE_LABELS)) {
    errors.serviceId = isId
      ? 'Mohon pilih jenis layanan massage.'
      : 'Please choose a massage service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds a clean WhatsApp deep link containing the pre-filled booking message.
 */
export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_RAW
): string {
  const normalized = normalizeWhatsAppNumber(phone);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a bilingual greeting message for immediate general inquiries.
 */
export function buildGeneralInquiryMessage(language: Language): string {
  if (language === 'en') {
    return [
      'Hello Nagomi Massage Home Spa,',
      'I would like to inquire about your 24-hour home spa service in Jakarta (free transport) and view available therapist photos.',
    ].join('\n');
  }

  return [
    'Halo Nagomi Massage Home Spa,',
    'Saya ingin menanyakan layanan panggilan 24 jam wilayah Jakarta (gratis biaya transportasi) dan melihat katalog foto terapis yang tersedia.',
  ].join('\n');
}

/**
 * Builds a bilingual inquiry message pre-filled for a specific massage service.
 */
export function buildServiceInquiryMessage(
  serviceId: ServiceId,
  language: Language,
  regionId?: JakartaRegionId
): string {
  const serviceName = SERVICE_LABELS[serviceId][language];
  const areaLabel = regionId ? REGION_LABELS[regionId][language] : undefined;

  if (language === 'en') {
    const lines = [
      'Hello Nagomi Massage Home Spa,',
      `I would like to book: ${serviceName}.`,
    ];
    if (areaLabel) {
      lines.push(`Area: ${areaLabel} (free transport).`);
    }
    lines.push('Could you please share the available therapist photos and details?');
    return lines.join('\n');
  }

  const lines = [
    'Halo Nagomi Massage Home Spa,',
    `Saya tertarik memesan layanan: ${serviceName}.`,
  ];
  if (areaLabel) {
    lines.push(`Wilayah: ${areaLabel} (gratis biaya transportasi).`);
  }
  lines.push('Mohon kirimkan katalog foto terapis yang tersedia beserta detailnya. Terima kasih.');
  return lines.join('\n');
}

/**
 * Builds a bilingual message specifically requesting therapist photo catalog options.
 */
export function buildTherapistPhotoRequestMessage(
  language: Language,
  regionId?: JakartaRegionId
): string {
  const areaText = regionId ? REGION_LABELS[regionId][language] : undefined;

  if (language === 'en') {
    return [
      'Hello Nagomi Massage Home Spa,',
      areaText
        ? `Please share the latest photo catalog of available professional therapists in ${areaText}.`
        : 'Please share the latest photo catalog of your available professional therapists in Jakarta.',
      'I would like to select my preferred therapist before confirming the session.',
    ].join('\n');
  }

  return [
    'Halo Nagomi Massage Home Spa,',
    areaText
      ? `Mohon kirimkan katalog foto terapis profesional yang tersedia untuk area ${areaText}.`
      : 'Mohon kirimkan katalog foto terapis profesional yang tersedia untuk wilayah Jakarta.',
    'Saya ingin memilih foto terapis terlebih dahulu sebelum konfirmasi jadwal.',
  ].join('\n');
}

/**
 * Builds a complete, structured WhatsApp message from the concierge reservation form.
 */
export function buildBookingFormMessage(input: BookingInput): string {
  const serviceName = SERVICE_LABELS[input.serviceId][input.language];
  const regionName = REGION_LABELS[input.regionId][input.language];
  const cleanName = input.name.trim();
  const cleanAddress = input.address.trim();
  const cleanTime = input.preferredTime.trim();
  const cleanNotes = input.notes.trim();

  if (input.language === 'en') {
    const lines = [
      'Hello Nagomi Massage Home Spa, I would like to reserve a session:',
      '',
      `Name: ${cleanName}`,
      `Service: ${serviceName}`,
      `Jakarta Area: ${regionName} (Free Transport)`,
    ];
    if (cleanAddress) lines.push(`Address / Hotel: ${cleanAddress}`);
    if (cleanTime) lines.push(`Preferred Time: ${cleanTime}`);
    lines.push(
      `Therapist Photo Selection: ${input.requestPhotos ? 'Yes, please send available photos' : 'Recommend best available therapist'}`
    );
    if (cleanNotes) lines.push(`Notes: ${cleanNotes}`);
    lines.push('', 'Thank you.');
    return lines.join('\n');
  }

  const lines = [
    'Halo Nagomi Massage Home Spa, saya ingin melakukan reservasi:',
    '',
    `Nama: ${cleanName}`,
    `Layanan: ${serviceName}`,
    `Wilayah: ${regionName} (Gratis Biaya Transportasi)`,
  ];
  if (cleanAddress) lines.push(`Alamat / Hotel: ${cleanAddress}`);
  if (cleanTime) lines.push(`Waktu Kunjungan: ${cleanTime}`);
  lines.push(
    `Pilih Foto Terapis: ${input.requestPhotos ? 'Ya, mohon kirimkan katalog foto terapis' : 'Rekomendasikan terapis terbaik yang tersedia'}`
  );
  if (cleanNotes) lines.push(`Catatan: ${cleanNotes}`);
  lines.push('', 'Terima kasih.');
  return lines.join('\n');
}
