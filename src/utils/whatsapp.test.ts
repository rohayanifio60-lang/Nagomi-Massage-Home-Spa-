import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeWhatsAppNumber,
  validateBookingInput,
  buildWhatsAppUrl,
  buildServiceInquiryMessage,
  buildBookingFormMessage,
  buildTherapistPhotoRequestMessage,
  WHATSAPP_RAW,
  WHATSAPP_INTERNATIONAL,
} from './whatsapp';

test('normalizes Indonesian WhatsApp number to 62 format', () => {
  assert.equal(normalizeWhatsAppNumber(WHATSAPP_RAW), WHATSAPP_INTERNATIONAL);
  assert.equal(normalizeWhatsAppNumber('0814-0161-0376'), '6281401610376');
  assert.equal(normalizeWhatsAppNumber('+62 814 0161 0376'), '6281401610376');
});

test('validates required booking fields accurately in both languages', () => {
  const invalidId = validateBookingInput({
    name: 'A',
    regionId: 'selatan',
    serviceId: 'body-massage',
    language: 'id',
  });
  assert.equal(invalidId.valid, false);
  assert.ok(invalidId.errors.name?.includes('nama'));

  const invalidEn = validateBookingInput({
    name: '',
    regionId: 'pusat',
    serviceId: 'totok-wajah',
    language: 'en',
  });
  assert.equal(invalidEn.valid, false);
  assert.ok(invalidEn.errors.name?.includes('full name'));

  const valid = validateBookingInput({
    name: 'Raka Pratama',
    regionId: 'barat',
    serviceId: 'massage-vitality',
    language: 'id',
  });
  assert.equal(valid.valid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});

test('builds encoded wa.me URL targeting 6281401610376 without prices', () => {
  const message = buildServiceInquiryMessage('totok-wajah', 'id', 'selatan');
  const url = buildWhatsAppUrl(message);
  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  assert.ok(message.includes('Massage Totok Wajah'));
  assert.ok(message.includes('Jakarta Selatan'));
  assert.ok(!/Rp\s?\d|\$\d/i.test(message));
});

test('builds bilingual booking form message including photo selection and free transport', () => {
  const idMessage = buildBookingFormMessage({
    name: 'Nadia Kusuma',
    regionId: 'timur',
    serviceId: 'massage-scrub',
    address: 'Apartemen Bassura City',
    preferredTime: 'Malam ini pukul 21:00',
    requestPhotos: true,
    notes: 'Tekanan sedang',
    language: 'id',
  });
  assert.ok(idMessage.includes('Nadia Kusuma'));
  assert.ok(idMessage.includes('Massage Scrub'));
  assert.ok(idMessage.includes('Jakarta Timur (Gratis Biaya Transportasi)'));
  assert.ok(idMessage.includes('katalog foto terapis'));

  const enMessage = buildBookingFormMessage({
    name: 'Daniel Tan',
    regionId: 'utara',
    serviceId: 'body-to-body',
    address: 'PIK Residence',
    preferredTime: 'Now (Express)',
    requestPhotos: true,
    notes: 'Warm aromatic oil',
    language: 'en',
  });
  assert.ok(enMessage.includes('Daniel Tan'));
  assert.ok(enMessage.includes('Body to Body Relaxation Ritual'));
  assert.ok(enMessage.includes('North Jakarta (Free Transport)'));
  assert.ok(enMessage.includes('available photos'));
});

test('builds therapist photo catalog request message for specific region', () => {
  const msg = buildTherapistPhotoRequestMessage('en', 'pusat');
  assert.ok(msg.includes('Central Jakarta'));
  assert.ok(msg.includes('photo catalog'));
});
