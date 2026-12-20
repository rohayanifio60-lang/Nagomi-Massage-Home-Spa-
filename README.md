# Nagomi Massage Home Spa

Website layanan panggilan massage & home spa premium **24 jam** untuk seluruh wilayah **DKI Jakarta** (Jakarta Pusat, Jakarta Selatan, Jakarta Barat, Jakarta Timur, dan Jakarta Utara), dengan gratis biaya transportasi dan pemesanan langsung melalui WhatsApp resmi.

## Fitur Utama

- **Dwibahasa (ID / EN)**: Tombol pengalih bahasa Indonesia dan Inggris langsung di header.
- **5 Layanan Massage Pilihan** (tanpa daftar harga publik, langsung konfirmasi ke WhatsApp):
  1. Body Massage
  2. Massage Totok Wajah (*Facial Acupressure*)
  3. Massage Scrub (*Botanical Body Scrub*)
  4. Massage Vitality (*Vitality & Deep Recovery*)
  5. Massage Body to Body (*Relaxation Ritual*)
- **Cakupan 5 Wilayah Jakarta**: Pemilihan interaktif untuk Jakarta Pusat, Selatan, Barat, Timur, dan Utara dengan **gratis biaya transportasi**.
- **Bebas Pilih Foto Terapis**: Alur permintaan katalog foto terapis profesional sebelum jadwal dikonfirmasi melalui WhatsApp.
- **Formulir Concierge WhatsApp**: Validasi input otomatis, pratinjau pesan terformat, tombol salin pesan, dan tautan langsung ke WhatsApp resmi (`0814-0161-0376` / `https://wa.me/6281401610376`).
- **Kontrol Mengambang**: Ikon WhatsApp resmi dan tombol kembali ke atas (*scroll-to-top*) di pojok kanan bawah.
- **Responsif**: Dirancang rapi untuk desktop, tablet, dan perangkat mobile.

## Teknologi

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React Icons

## Cara Menjalankan secara Lokal

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server development
npm run dev

# 3. Cek tipe TypeScript
npm run lint

# 4. Jalankan unit test logika WhatsApp
npx --yes tsx --test src/utils/whatsapp.test.ts

# 5. Build untuk produksi
npm run build
```

## Struktur File Utama

```text
├── index.html                        # Entry HTML & Google Fonts
├── src/
│   ├── App.tsx                       # Layout utama & state bahasa/layanan/wilayah
│   ├── index.css                     # Konfigurasi Tailwind v4 & token warna/tipografi
│   ├── assets/images/                # Foto spa hasil generasi lokal
│   ├── components/
│   │   ├── Header.tsx                # Navigasi responsif & pengalih bahasa ID/EN
│   │   ├── ServicesSection.tsx       # Daftar 5 layanan massage
│   │   ├── BookingSection.tsx        # Formulir reservasi WhatsApp + pratinjau pesan
│   │   ├── Footer.tsx                # Footer informasi & kontak resmi
│   │   ├── FloatingControls.tsx      # Tombol WhatsApp resmi & kembali ke atas
│   │   ├── SafeSpaImage.tsx          # Komponen gambar dengan fallback aman
│   │   └── WhatsAppIcon.tsx          # Ikon SVG WhatsApp resmi
│   ├── data/
│   │   └── content.ts                # Konten dwibahasa ID/EN, layanan, dan wilayah
│   └── utils/
│       ├── whatsapp.ts               # Normalisasi nomor, validasi, & pembuat tautan wa.me
│       └── whatsapp.test.ts          # Unit test untuk utilitas WhatsApp
└── vite.config.ts                    # Konfigurasi Vite + penyalinan aset src/assets
```

## Kustomisasi Nomor WhatsApp

Untuk mengganti nomor WhatsApp tujuan, ubah konstanta berikut di file `src/utils/whatsapp.ts`:

```ts
export const WHATSAPP_DISPLAY = '0814-0161-0376';
export const WHATSAPP_RAW = '081401610376';
export const WHATSAPP_INTERNATIONAL = '6281401610376';
```

## Upload ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: Nagomi Massage Home Spa"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

---

© 2026 Nagomi Massage Home Spa — Layanan Panggilan 24 Jam Jakarta.
