export interface WhatsAppAdmin {
  id: 'admin1' | 'admin2';
  name: string;
  role: string;
  displayPhone: string;
  rawPhone: string;
  waNumber: string; // International format without +
}

export type PackageCategory = 'cleaning' | 'sofa-poles' | 'pest-control';

export interface ServicePackage {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  priceShort: string;
  priceFull: string;
  duration: string;
  category: PackageCategory;
  badge?: string;
  featured?: boolean;
  highlights: string[];
  cleaningItems: string[];
  pestControlTitle: string;
  pestControlNote: string;
  allowPestFocusChoice: boolean;
  includesChemical?: boolean;
}

export const BUSINESS_INFO = {
  name: 'Cleaning Service Surabaya',
  tagline: 'Jasa Kebersihan Rumah & Pest Control Terpadu',
  address: 'Jl. Karanggayam 1 No.54, Tambaksari, Surabaya, Jawa Timur',
  shortAddress: 'Jl. Karanggayam 1 No.54, Surabaya',
  mapsQuery: 'Jl.+Karanggayam+1+No.54,+Surabaya,+Jawa+Timur',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Karanggayam+1+No.54,+Surabaya,+Jawa+Timur',
  operatingHours: 'Setiap Hari: 07.00 – 21.00 WIB',
  coverageAreas: [
    'Surabaya Timur',
    'Surabaya Pusat',
    'Surabaya Utara',
    'Surabaya Barat',
    'Surabaya Selatan',
    'Sidoarjo & Sekitarnya',
  ],
};

export const WHATSAPP_ADMINS: WhatsAppAdmin[] = [
  {
    id: 'admin1',
    name: 'Admin 1 (Fast Response)',
    role: 'Booking & Konsultasi Paket',
    displayPhone: '0851-9698-3095',
    rawPhone: '085196983095',
    waNumber: '6285196983095',
  },
  {
    id: 'admin2',
    name: 'Admin 2 (Jadwal & Pest Control)',
    role: 'Survei & Layanan Korporat',
    displayPhone: '0895-2426-2906',
    rawPhone: '089524262906',
    waNumber: '6289524262906',
  },
];

export const PEST_FOCUS_OPTIONS = [
  'Rayap',
  'Kecoa',
  'Tikus',
  'Lalat / Semut / Lainnya',
];

const STANDARD_HOME_CLEANING_ITEMS = [
  'Bersih-bersih sarang laba-laba & langit-langit rumah',
  'Pembersihan toilet / kamar mandi',
  'Pembersihan ruang dapur',
  'Pembersihan ruang tamu & kamar tidur',
  'Lap & bersihkan kaca, meja, kursi, serta teras rumah',
  'Termasuk menyapu & mengepel lantai menyeluruh',
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'paket-1',
    numberLabel: 'Paket 1',
    title: 'Kebersihan Rumah + Pest Control Fokus',
    subtitle: 'Layanan jasa kebersihan lengkap plus pilih fokus basmi hama',
    priceShort: 'Rp 150rb',
    priceFull: 'Rp 150.000',
    duration: '3 Jam',
    category: 'cleaning',
    badge: 'Hemat',
    highlights: [
      'Bersih menyeluruh semua ruangan utama',
      'Termasuk nyapu & pel lantai',
      'Bonus Layanan Pest Control (pilih fokus)',
    ],
    cleaningItems: STANDARD_HOME_CLEANING_ITEMS,
    pestControlTitle: 'Sudah Termasuk Layanan Pest Control',
    pestControlNote: 'Pilih fokus penanganan untuk Rayap / Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
  },
  {
    id: 'paket-2',
    numberLabel: 'Paket 2',
    title: 'Kebersihan Lengkap + Pest Control (Obat Termasuk)',
    subtitle: 'Bersih total plus pest control sudah termasuk obat pembasmi hama',
    priceShort: 'Rp 200rb',
    priceFull: 'Rp 200.000',
    duration: '3 Jam',
    category: 'cleaning',
    badge: 'Termasuk Obat',
    highlights: [
      'Semua cakupan bersih-bersih rumah lengkap',
      'Pest Control SUDAH TERMASUK OBAT',
      'Efektif untuk Rayap & Kecoa, Tikus, dll',
    ],
    cleaningItems: STANDARD_HOME_CLEANING_ITEMS,
    pestControlTitle: 'Pest Control + Obat Sudah Termasuk',
    pestControlNote: 'Obat sudah termasuk untuk pembasmian Rayap & Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
    includesChemical: true,
  },
  {
    id: 'paket-3',
    numberLabel: 'Paket 3',
    title: 'Setengah General Cleaning + Vacuum Sofa',
    subtitle: 'Kebersihan mendalam dilengkapi vacuum cleaner sofa',
    priceShort: 'Rp 250rb',
    priceFull: 'Rp 250.000',
    duration: '3 Jam',
    category: 'sofa-poles',
    highlights: [
      'Vacuum Cleaner Sofa bebas debu & tungau',
      'Setengah General Cleaning seluruh area rumah',
      'Sudah termasuk layanan Pest Control fokus',
    ],
    cleaningItems: [
      'Vacuum Cleaner Sofa',
      ...STANDARD_HOME_CLEANING_ITEMS,
    ],
    pestControlTitle: 'Sudah Termasuk Layanan Pest Control',
    pestControlNote: 'Pilih fokus penanganan untuk Rayap / Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
  },
  {
    id: 'paket-4',
    numberLabel: 'Paket 4',
    title: 'Deep Cleaning + Vacuum Sofa & Kasur',
    subtitle: 'Durasi lebih panjang 4 jam dengan vacuum sofa, kasur & perabot',
    priceShort: 'Rp 300rb',
    priceFull: 'Rp 300.000',
    duration: '4 Jam',
    category: 'sofa-poles',
    badge: 'Paling Laris',
    featured: true,
    highlights: [
      'Durasi ekstra 4 Jam kerja maksimal',
      'Vacuum Cleaner Sofa, Kasur, dll',
      'Pembersihan lengkap seluruh rumah + Pest Control',
    ],
    cleaningItems: [
      'Vacuum Cleaner Sofa, Kasur, dll',
      ...STANDARD_HOME_CLEANING_ITEMS,
    ],
    pestControlTitle: 'Sudah Termasuk Layanan Pest Control',
    pestControlNote: 'Pilih fokus penanganan untuk Rayap / Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
  },
  {
    id: 'paket-5',
    numberLabel: 'Paket 5',
    title: 'Vacuum Cleaner & Cuci Sofa + Pest Control',
    subtitle: 'Spesialis penyedotan tungau & pencucian noda sofa menyeluruh',
    priceShort: 'Rp 350rb',
    priceFull: 'Rp 350.000',
    duration: '3 Jam',
    category: 'sofa-poles',
    badge: 'Spesialis Sofa',
    highlights: [
      'Vacuum Cleaner & Cuci Sofa profesional',
      'Mengangkat noda membandel, debu & bau apek',
      'Sudah termasuk layanan Pest Control fokus',
    ],
    cleaningItems: [
      'Vacuum Cleaner mendalam untuk debu & tungau sofa',
      'Cuci Sofa (wet extraction) mengangkat noda & kuman',
      'Pengharum & sanitasi permukaan kain sofa',
    ],
    pestControlTitle: 'Sudah Termasuk Layanan Pest Control',
    pestControlNote: 'Pilih fokus penanganan untuk Rayap / Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
  },
  {
    id: 'paket-6',
    numberLabel: 'Paket 6',
    title: 'General Cleaning + Poles Lantai + Vacuum Sofa & Kasur',
    subtitle: 'Paket bersih total premium agar lantai kilap & rumah bebas hama',
    priceShort: 'Rp 400rb',
    priceFull: 'Rp 400.000',
    duration: '4 Jam',
    category: 'sofa-poles',
    badge: 'Terlengkap',
    highlights: [
      'General Cleaning + Poles Lantai kilap bersih',
      'Vacuum Cleaner Sofa & Kasur',
      'Semua area rumah + Pest Control fokus',
    ],
    cleaningItems: [
      'General Cleaning menyeluruh',
      'Poles Lantai agar bersih mengilap',
      'Vacuum Cleaner Sofa & Kasur',
      ...STANDARD_HOME_CLEANING_ITEMS,
    ],
    pestControlTitle: 'Sudah Termasuk Layanan Pest Control',
    pestControlNote: 'Pilih fokus penanganan untuk Rayap / Kecoa, Tikus, dll.',
    allowPestFocusChoice: true,
  },
  {
    id: 'paket-7',
    numberLabel: 'Paket 7',
    title: 'General Pest Control Profesional',
    subtitle: 'Perlindungan hama menyeluruh dengan metode injeksi, umpan & lampu UV',
    priceShort: 'Rp 450rb',
    priceFull: 'Rp 450.000',
    duration: '3 Jam',
    category: 'pest-control',
    badge: 'Full Pest Control',
    highlights: [
      'Injection (Injec) & Spraying menyeluruh',
      'Rodent Control (Tikus) & Gel Baiting (Kecoa/Semut)',
      'Lampu Perangkap Nyamuk / Serangga UV (Pest Control Lamp)',
    ],
    cleaningItems: [
      'Injec (Injection treatment) titik rawan rayap & hama tanah',
      'Spraying residu aman untuk area rawan serangga & kecoa',
      'Rodent Control untuk pengendalian & pembasmian tikus',
      'Gel Baiting efektif untuk sarang kecoa & semut di dapur',
      'Lampu perangkap nyamuk / serangga UV (Pest Control Lamp)',
    ],
    pestControlTitle: 'General Pest Control All-in-One',
    pestControlNote: 'Cocok untuk rumah tinggal, dapur usaha, restoran, gudang & kantor.',
    allowPestFocusChoice: false,
    includesChemical: true,
  },
];

export const SUBSCRIPTION_PACKAGE = {
  id: 'paket-bulanan-tahunan',
  badge: 'Kontrak Hemat',
  title: 'Paket Bulanan / Tahunan — Harga Khusus',
  subtitle:
    'Solusi perawatan kebersihan rutin & perlindungan pest control berkala untuk rumah tinggal, kos eksklusif, kantor, ruko, kafe, dan restoran di Surabaya.',
  benefits: [
    'Diskon harga khusus kontrak bulanan & tahunan',
    'Jadwal kunjungan fleksibel sesuai kebutuhan Anda',
    'Monitoring hama berkala (Rayap, Kecoa, Tikus, Lalat & Nyamuk)',
    'Prioritas jadwal & tim teknisi tetap yang berpengalaman',
  ],
};

export function buildWhatsAppUrl(waNumber: string, message: string): string {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPackageWhatsAppMessage(
  pkg: ServicePackage,
  pestFocus?: string,
  extra?: {
    customerName?: string;
    address?: string;
    date?: string;
    time?: string;
    notes?: string;
  }
): string {
  const lines = [
    `Halo Admin Cleaning Service Surabaya, saya ingin memesan layanan berikut:`,
    ``,
    `*Paket:* ${pkg.numberLabel} - ${pkg.title}`,
    `*Harga & Durasi:* ${pkg.priceFull} / ${pkg.duration}`,
  ];

  if (pkg.allowPestFocusChoice && pestFocus) {
    lines.push(`*Fokus Pest Control:* ${pestFocus}${pkg.includesChemical ? ' (Obat Termasuk)' : ''}`);
  } else if (pkg.id === 'paket-7') {
    lines.push(`*Layanan:* General Pest Control (Injec, Spraying, Rodent Control, Gel Baiting & Lampu UV)`);
  }

  if (extra?.customerName) lines.push(`*Nama:* ${extra.customerName}`);
  if (extra?.address) lines.push(`*Alamat Surabaya:* ${extra.address}`);
  if (extra?.date || extra?.time) {
    lines.push(`*Rencana Jadwal:* ${[extra.date, extra.time].filter(Boolean).join(' pukul ')}`);
  }
  if (extra?.notes) lines.push(`*Catatan:* ${extra.notes}`);

  lines.push(``, `Mohon informasi ketersediaan jadwalnya. Terima kasih.`);
  return lines.join('\n');
}
