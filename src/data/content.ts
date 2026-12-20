import type { JakartaRegionId, Language, ServiceId } from '../utils/whatsapp';

export const HERO_IMAGE =
  '/src/assets/images/hero_nagomi_sanctuary_1797790747092.jpg';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  image: string;
  featured?: boolean;
  objectPosition?: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  meta: Record<Language, string>;
}

export interface JakartaRegionItem {
  id: JakartaRegionId;
  name: Record<Language, string>;
  neighborhoods: string;
  note: Record<Language, string>;
}

export interface LocalizedContent {
  nav: {
    services: string;
    therapists: string;
    areas: string;
    reserve: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  pillars: Array<{
    value: string;
    label: string;
  }>;
  servicesSection: {
    kicker: string;
    title: string;
    note: string;
    selectBtn: string;
    directWaBtn: string;
  };
  therapistsSection: {
    kicker: string;
    title: string;
    description: string;
    steps: Array<{
      index: string;
      title: string;
      body: string;
    }>;
    cta: string;
    footnote: string;
  };
  areasSection: {
    kicker: string;
    title: string;
    description: string;
    activeLabel: string;
    selectArea: string;
    selectedArea: string;
    freeTransportNote: string;
  };
  bookingSection: {
    kicker: string;
    title: string;
    description: string;
    highlights: Array<{
      title: string;
      detail: string;
    }>;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      regionLabel: string;
      serviceLabel: string;
      addressLabel: string;
      addressPlaceholder: string;
      timeLabel: string;
      timePlaceholder: string;
      photoCheckbox: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitBtn: string;
      validationHint: string;
      readyTitle: string;
      readySubtitle: string;
      openWhatsAppBtn: string;
      copyBtn: string;
      copiedLabel: string;
      editBtn: string;
    };
  };
  footer: {
    tagline: string;
    hours: string;
    navigationTitle: string;
    areasTitle: string;
    contactTitle: string;
    rights: string;
  };
  floating: {
    whatsappAria: string;
    scrollTopAria: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'body-massage',
    index: '01',
    image: '/src/assets/images/service_body_massage_1797790745812.jpg',
    featured: true,
    objectPosition: 'object-center',
    title: {
      id: 'Body Massage',
      en: 'Body Massage',
    },
    subtitle: {
      id: 'Relaksasi Seluruh Tubuh dengan Minyak Aromaterapi Hangat',
      en: 'Full-Body Relaxation with Warm Botanical Oils',
    },
    description: {
      id: 'Terapi pijat menyeluruh dengan teknik tekanan terukur dari bahu hingga telapak kaki untuk mengurai ketegangan otot, melancarkan sirkulasi, dan mengembalikan ketenangan tidur Anda.',
      en: 'A soothing full-body treatment using calm, calibrated pressure from shoulders to soles to release muscular fatigue, restore circulation, and invite deep rest.',
    },
    meta: {
      id: 'Kunjungan Pribadi · Gratis Transportasi',
      en: 'Private Outcall · Free Transport',
    },
  },
  {
    id: 'totok-wajah',
    index: '02',
    image: '/src/assets/images/service_totok_wajah_1797790746865.jpg',
    objectPosition: 'object-top',
    title: {
      id: 'Massage Totok Wajah',
      en: 'Facial Acupressure (Totok Wajah)',
    },
    subtitle: {
      id: 'Stimulasi Titik Akupresur Wajah & Pelipis',
      en: 'Gentle Meridian & Temple Acupressure',
    },
    description: {
      id: 'Sentuhan lembut pada titik akupresur wajah, pelipis, dan rahang untuk meringankan sakit kepala, meredakan lelah akibat layar, serta membantu wajah tampak lebih segar dan rileks.',
      en: 'Precision fingertip pressure along facial meridians, temples, and jawline to ease headaches, relieve screen fatigue, and leave your complexion naturally refreshed.',
    },
    meta: {
      id: 'Akupresur Wajah · Gratis Transportasi',
      en: 'Facial Meridian · Free Transport',
    },
  },
  {
    id: 'massage-scrub',
    index: '03',
    image: '/src/assets/images/service_massage_scrub_1797790747405.jpg',
    objectPosition: 'object-center',
    title: {
      id: 'Massage Scrub',
      en: 'Botanical Body Scrub',
    },
    subtitle: {
      id: 'Eksfoliasi Alami & Perawatan Kelembutan Kulit',
      en: 'Natural Exfoliation & Skin Renewal Ritual',
    },
    description: {
      id: 'Perpaduan pijat relaksasi dan lulur berbahan alami untuk mengangkat sel kulit mati dengan lembut, menghaluskan tekstur kulit, serta meninggalkan aroma botanikal yang tenang.',
      en: 'Relaxing massage paired with fine botanical exfoliation to gently lift dull skin, refine texture, and leave a subtle, restorative natural fragrance.',
    },
    meta: {
      id: 'Lulur Alami · Pilih Foto Terapis',
      en: 'Botanical Scrub · Choose Therapist',
    },
  },
  {
    id: 'massage-vitality',
    index: '04',
    image: '/src/assets/images/service_vitality_massage_1797790749056.jpg',
    objectPosition: 'object-center',
    title: {
      id: 'Massage Vitality',
      en: 'Vitality & Deep Recovery Massage',
    },
    subtitle: {
      id: 'Pemulihan Energi & Fokus Otot Dalam',
      en: 'Energy Renewal & Deep Muscular Relief',
    },
    description: {
      id: 'Dirancang khusus untuk memulihkan stamina setelah perjalanan panjang atau aktivitas padat. Menyasar area punggung, pinggang, dan tungkai secara terfokus agar tubuh kembali bugar.',
      en: 'Tailored to restore stamina after long travel or demanding workdays, targeting the back, lower spine, and legs with steady restorative focus.',
    },
    meta: {
      id: 'Pemulihan Energi · Layanan 24 Jam',
      en: 'Deep Recovery · 24-Hour Outcall',
    },
  },
  {
    id: 'body-to-body',
    index: '05',
    image: '/src/assets/images/service_body_to_body_1797790749084.jpg',
    objectPosition: 'object-center',
    title: {
      id: 'Massage Body to Body',
      en: 'Body to Body Relaxation Ritual',
    },
    subtitle: {
      id: 'Ritual Minyak Hangat Eksklusif di Ruang Pribadi Anda',
      en: 'Signature Warm-Oil Immersion in Total Privacy',
    },
    description: {
      id: 'Pengalaman relaksasi intensif dengan minyak aromaterapi hangat yang mengutamakan kenyamanan penuh, ritme sentuhan lembut berkesinambungan, serta privasi terbaik di hunian atau hotel Anda.',
      en: 'An unhurried, deeply soothing warm-oil ritual emphasizing flowing full-contact comfort, serene ambiance, and complete discretion inside your private residence or hotel.',
    },
    meta: {
      id: 'Privasi Terjaga · Konfirmasi WhatsApp',
      en: 'Total Privacy · Direct WhatsApp',
    },
  },
];

export const JAKARTA_REGIONS: JakartaRegionItem[] = [
  {
    id: 'pusat',
    name: { id: 'Jakarta Pusat', en: 'Central Jakarta' },
    neighborhoods: 'Menteng · Thamrin · Sudirman · Senayan · Kemayoran · Tanah Abang',
    note: {
      id: 'Cakupan hotel bisnis, apartemen premium, dan hunian pribadi.',
      en: 'Covering business hotels, residences, and private apartments.',
    },
  },
  {
    id: 'selatan',
    name: { id: 'Jakarta Selatan', en: 'South Jakarta' },
    neighborhoods: 'SCBD · Senopati · Kemang · Pondok Indah · Kuningan · Tebet',
    note: {
      id: 'Respons cepat 24 jam tanpa biaya transportasi tambahan.',
      en: 'Prompt 24-hour dispatch with zero transport surcharge.',
    },
  },
  {
    id: 'barat',
    name: { id: 'Jakarta Barat', en: 'West Jakarta' },
    neighborhoods: 'Puri Indah · Kebon Jeruk · Slipi · Tomang · Grogol · Kalideres',
    note: {
      id: 'Terapis profesional siap menuju rumah maupun kamar hotel Anda.',
      en: 'Experienced therapists ready for homes, towers, and hotels.',
    },
  },
  {
    id: 'timur',
    name: { id: 'Jakarta Timur', en: 'East Jakarta' },
    neighborhoods: 'Rawamangun · Duren Sawit · Jatinegara · Cakung · Cibubur · Pulo Gadung',
    note: {
      id: 'Pelayanan tenang dan tepat waktu sepanjang hari dan malam.',
      en: 'Calm, punctual arrivals throughout the day and night.',
    },
  },
  {
    id: 'utara',
    name: { id: 'Jakarta Utara', en: 'North Jakarta' },
    neighborhoods: 'PIK · Kelapa Gading · Pluit · Sunter · Ancol · Tanjung Priok',
    note: {
      id: 'Tersedia terapis berpengalaman dengan pilihan foto via WhatsApp.',
      en: 'Vetted therapists with photo catalog options via WhatsApp.',
    },
  },
];

export const CONTENT: Record<Language, LocalizedContent> = {
  id: {
    nav: {
      services: 'Layanan',
      therapists: 'Terapis',
      areas: 'Area Jakarta',
      reserve: 'Reservasi',
      cta: 'Pesan WhatsApp',
      menuOpen: 'Buka menu navigasi',
      menuClose: 'Tutup menu navigasi',
    },
    hero: {
      kicker: 'Buka 24 Jam · Seluruh Wilayah Jakarta · Gratis Biaya Transportasi',
      title: 'Nagomi Massage Home Spa',
      description:
        'Ketenangan spa berstandar internasional langsung di ruang pribadi Anda. Dilayani terapis profesional dan berpengalaman di Jakarta Pusat, Selatan, Barat, Timur, dan Utara dengan kebebasan memilih foto terapis melalui WhatsApp.',
      primaryCta: 'Reservasi via WhatsApp',
      secondaryCta: 'Lihat 5 Layanan',
    },
    pillars: [
      { value: '24 Jam', label: 'Layanan Panggilan Setiap Hari' },
      { value: 'Gratis', label: 'Biaya Transportasi Se-Jakarta' },
      { value: 'Bebas Pilih', label: 'Katalog Foto Terapis via WhatsApp' },
      { value: '5 Wilayah', label: 'Pusat · Selatan · Barat · Timur · Utara' },
    ],
    servicesSection: {
      kicker: 'Menu Perawatan',
      title: 'Lima Ritual Massage Pilihan',
      note: 'Seluruh informasi ketersediaan dan reservasi disampaikan secara pribadi langsung melalui WhatsApp resmi kami.',
      selectBtn: 'Pilih & Pesan',
      directWaBtn: 'Tanya via WhatsApp',
    },
    therapistsSection: {
      kicker: 'Standar Terapis',
      title: 'Terapis Profesional & Bebas Pilih Foto Terapis',
      description:
        'Kenyamanan dan kecocokan Anda adalah prioritas utama kami. Sebelum terapis berangkat ke lokasi Anda, tim concierge kami akan mengirimkan katalog foto terapis profesional yang sedang tersedia agar Anda dapat memilih sendiri dengan tenang.',
      steps: [
        {
          index: '01',
          title: 'Pilih Layanan & Wilayah',
          body: 'Tentukan jenis ritual massage dan area Jakarta tempat Anda berada (rumah, apartemen, atau hotel).',
        },
        {
          index: '02',
          title: 'Terima Foto Terapis',
          body: 'Concierge WhatsApp kami segera mengirimkan pilihan foto terapis yang sedang siap melayani di sekitar area Anda.',
        },
        {
          index: '03',
          title: 'Konfirmasi & Kunjungan Gratis Transport',
          body: 'Setelah Anda menentukan pilihan, terapis berangkat menuju lokasi Anda tanpa biaya transportasi tambahan.',
        },
      ],
      cta: 'Minta Foto Terapis via WhatsApp',
      footnote: 'Melayani panggilan 24 jam · Privasi setiap tamu dijaga sepenuhnya.',
    },
    areasSection: {
      kicker: 'Jangkauan Layanan',
      title: 'Seluruh Wilayah DKI Jakarta',
      description:
        'Armada terapis kami tersebar merata di lima kota administrasi Jakarta sehingga waktu tunggu tetap efisien sepanjang 24 jam.',
      activeLabel: 'Area Terpilih',
      selectArea: 'Pilih area ini',
      selectedArea: 'Dipilih untuk reservasi',
      freeTransportNote: 'Semua wilayah di atas bebas biaya transportasi tanpa syarat.',
    },
    bookingSection: {
      kicker: 'Concierge Langsung',
      title: 'Reservasi Cepat via WhatsApp',
      description:
        'Isi detail singkat di bawah ini. Seluruh permintaan Anda akan disiapkan otomatis dalam pesan WhatsApp menuju nomor resmi Nagomi Massage Home Spa.',
      highlights: [
        {
          title: 'WhatsApp Resmi 24 Jam',
          detail: '0814-0161-0376 — respon ramah dan sigap setiap saat.',
        },
        {
          title: 'Tanpa Daftar Harga Publik',
          detail: 'Detail layanan dan konfirmasi jadwal disampaikan langsung secara privat melalui WhatsApp.',
        },
        {
          title: 'Gratis Biaya Transportasi',
          detail: 'Berlaku penuh untuk Jakarta Pusat, Selatan, Barat, Timur, dan Utara.',
        },
      ],
      form: {
        nameLabel: 'Nama Lengkap',
        namePlaceholder: 'Contoh: Budi Santoso',
        regionLabel: 'Wilayah Jakarta',
        serviceLabel: 'Pilih Layanan Massage',
        addressLabel: 'Alamat / Nama Apartemen / Hotel (Opsional)',
        addressPlaceholder: 'Contoh: SCBD / Kemang / nama hotel',
        timeLabel: 'Waktu Kunjungan (Opsional)',
        timePlaceholder: 'Contoh: Sekarang / Malam ini pukul 22.00',
        photoCheckbox: 'Saya ingin menerima katalog foto terapis via WhatsApp sebelum konfirmasi',
        notesLabel: 'Catatan Tambahan (Opsional)',
        notesPlaceholder: 'Preferensi tekanan pijat, aroma minyak, atau catatan akses lokasi',
        submitBtn: 'Siapkan & Kirim ke WhatsApp',
        validationHint: 'Pesan akan diarahkan langsung ke WhatsApp resmi 0814-0161-0376.',
        readyTitle: 'Pesan Reservasi Siap Dikirim',
        readySubtitle: 'Klik tombol di bawah untuk membuka WhatsApp dengan detail reservasi Anda yang sudah terisi.',
        openWhatsAppBtn: 'Lanjutkan ke WhatsApp',
        copyBtn: 'Salin Pesan',
        copiedLabel: 'Tersalin',
        editBtn: 'Ubah Detail',
      },
    },
    footer: {
      tagline:
        'Layanan panggilan massage & home spa premium 24 jam untuk rumah, apartemen, dan hotel di seluruh Jakarta.',
      hours: 'Buka 24 Jam Setiap Hari · Gratis Biaya Transportasi',
      navigationTitle: 'Navigasi',
      areasTitle: 'Wilayah Jakarta',
      contactTitle: 'Hubungi WhatsApp',
      rights: 'Hak cipta dilindungi.',
    },
    floating: {
      whatsappAria: 'Chat WhatsApp resmi Nagomi Massage Home Spa',
      scrollTopAria: 'Kembali ke atas halaman',
    },
  },
  en: {
    nav: {
      services: 'Services',
      therapists: 'Therapists',
      areas: 'Jakarta Areas',
      reserve: 'Reserve',
      cta: 'Book WhatsApp',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      kicker: 'Open 24 Hours · All of Jakarta · Free Transport Fee',
      title: 'Nagomi Massage Home Spa',
      description:
        'International-standard spa tranquility brought directly to your private space. Served by professional, experienced therapists across Central, South, West, East, and North Jakarta, with full freedom to select your therapist photo via WhatsApp.',
      primaryCta: 'Reserve via WhatsApp',
      secondaryCta: 'Explore 5 Rituals',
    },
    pillars: [
      { value: '24 Hours', label: 'Daily Outcall Availability' },
      { value: 'Free', label: 'Transport Across All Jakarta' },
      { value: 'Choose Photo', label: 'Therapist Catalog on WhatsApp' },
      { value: '5 Districts', label: 'Central · South · West · East · North' },
    ],
    servicesSection: {
      kicker: 'Treatment Menu',
      title: 'Five Signature Massage Rituals',
      note: 'All session details and availability are shared privately and directly through our official WhatsApp concierge.',
      selectBtn: 'Select & Reserve',
      directWaBtn: 'Ask on WhatsApp',
    },
    therapistsSection: {
      kicker: 'Therapist Standard',
      title: 'Professional Therapists & Freedom to Choose Photos',
      description:
        'Your comfort and personal preference come first. Before any therapist departs for your residence or hotel, our concierge shares current photos of available professionals so you can choose calmly prior to confirmation.',
      steps: [
        {
          index: '01',
          title: 'Choose Ritual & District',
          body: 'Select your preferred massage ritual and Jakarta location (home, apartment, or hotel).',
        },
        {
          index: '02',
          title: 'Receive Therapist Photos',
          body: 'Our WhatsApp concierge promptly shares available therapist photos closest to your district.',
        },
        {
          index: '03',
          title: 'Confirm with Free Transport',
          body: 'Once you select your therapist, dispatch begins with zero additional transport charge.',
        },
      ],
      cta: 'Request Therapist Photos on WhatsApp',
      footnote: '24-hour outcall service · Strict guest privacy assured.',
    },
    areasSection: {
      kicker: 'Service Coverage',
      title: 'Across All Five Jakarta Districts',
      description:
        'Our professional therapists are positioned across every Jakarta municipality to ensure composed, reliable arrival times day or night.',
      activeLabel: 'Selected Area',
      selectArea: 'Select this area',
      selectedArea: 'Selected for reservation',
      freeTransportNote: 'Complimentary transport applies across all five districts with no extra fee.',
    },
    bookingSection: {
      kicker: 'Direct Concierge',
      title: 'Reserve Directly on WhatsApp',
      description:
        'Complete the brief form below. Your request will be formatted automatically into a ready-to-send WhatsApp message for the official Nagomi Massage Home Spa concierge.',
      highlights: [
        {
          title: 'Official 24-Hour WhatsApp',
          detail: '0814-0161-0376 — courteous, prompt response day and night.',
        },
        {
          title: 'Private Consultation',
          detail: 'No public rate list. Treatment details and scheduling are shared privately on WhatsApp.',
        },
        {
          title: 'Complimentary Transport',
          detail: 'Included for Central, South, West, East, and North Jakarta.',
        },
      ],
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. Alex Wijaya',
        regionLabel: 'Jakarta District',
        serviceLabel: 'Select Massage Ritual',
        addressLabel: 'Address / Apartment / Hotel (Optional)',
        addressPlaceholder: 'e.g. SCBD / Kemang / hotel name',
        timeLabel: 'Preferred Time (Optional)',
        timePlaceholder: 'e.g. Now / Tonight at 22:00',
        photoCheckbox: 'Please send me the therapist photo catalog on WhatsApp before confirming',
        notesLabel: 'Special Notes (Optional)',
        notesPlaceholder: 'Preferred pressure, oil aroma, or access notes',
        submitBtn: 'Prepare & Send to WhatsApp',
        validationHint: 'Redirects directly to our official WhatsApp line 0814-0161-0376.',
        readyTitle: 'Your WhatsApp Message Is Ready',
        readySubtitle: 'Tap below to open WhatsApp with your reservation details pre-filled.',
        openWhatsAppBtn: 'Open in WhatsApp',
        copyBtn: 'Copy Message',
        copiedLabel: 'Copied',
        editBtn: 'Edit Details',
      },
    },
    footer: {
      tagline:
        '24-hour luxury outcall massage & home spa service for residences, apartments, and hotels across Jakarta.',
      hours: 'Open 24 Hours Daily · Free Transport Fee',
      navigationTitle: 'Navigation',
      areasTitle: 'Jakarta Districts',
      contactTitle: 'Official WhatsApp',
      rights: 'All rights reserved.',
    },
    floating: {
      whatsappAria: 'Chat on official Nagomi Massage Home Spa WhatsApp',
      scrollTopAria: 'Scroll back to top',
    },
  },
};
