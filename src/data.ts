import { ShirtOption, DTFOption, BrandPackageType, UpgradeOption, CatalogueItem, FaqItem } from './types';

export const ADMIN_WA_NUMBER = '6283878532724';

export const SHIRT_OPTIONS: ShirtOption[] = [
  { id: 'regular', name: 'Regular T-Shirt', price: 50000 },
  { id: 'boxy', name: 'Boxy T-Shirt', price: 85000 }
];

export const DTF_OPTIONS: DTFOption[] = [
  { id: 'a5', name: 'Sablon DTF A5', price: 10000 },
  { id: 'a4', name: 'Sablon DTF A4', price: 20000 },
  { id: 'a3', name: 'Sablon DTF A3', price: 30000 },
  { id: 'a2', name: 'Sablon DTF A2', price: 40000 }
];

export const BRAND_PACKAGES: BrandPackageType[] = [
  {
    id: 'regular',
    name: 'Brand Package Regular',
    tiers: [
      { pcs: 5, price: 400000 },
      { pcs: 7, price: 500000 },
      { pcs: 12, price: 800000 },
      { pcs: 15, price: 950000 },
      { pcs: 20, price: 1200000 },
      { pcs: 24, price: 1400000 }
    ]
  },
  {
    id: 'oversize',
    name: 'Brand Package Oversize',
    tiers: [
      { pcs: 5, price: 480000 },
      { pcs: 7, price: 550000 },
      { pcs: 12, price: 850000 },
      { pcs: 15, price: 1025000 },
      { pcs: 20, price: 1300000 },
      { pcs: 24, price: 1525000 }
    ]
  },
  {
    id: 'boxy',
    name: 'Brand Package Boxy',
    tiers: [
      { pcs: 5, price: 500000 },
      { pcs: 7, price: 620000 },
      { pcs: 12, price: 1000000 },
      { pcs: 15, price: 1200000 },
      { pcs: 20, price: 1560000 },
      { pcs: 24, price: 1800000 }
    ]
  }
];

export const BRAND_PACKAGE_NOTES = [
  'Bahan Cotton Combed 24s premium (Tebal, halus, dan adem)',
  'Desain custom bebas, maksimal ukuran A3 1 sisi + A5 1 sisi (Total sablon 2 sisi)',
  'Bisa mix size (S, M, L, XL), warna kaos, dan opsi desain dalam 1 paket',
  'FREE Sablon Label Leher menggunakan nama logo brand kamu',
  'FREE Ziplock packaging rapi siap kirim/distribusi',
  'FREE Foto katalog profesional untuk promosi brand kamu'
];

export const UPGRADE_OPTIONS: UpgradeOption[] = [
  { id: 'a3_a2', label: 'Upgrade A3 ke A2', additionalCost: 15000 },
  { id: 'a5_a4', label: 'Upgrade A5 ke A4', additionalCost: 5000 },
  { id: 'a5_a3', label: 'Upgrade A5 ke A3', additionalCost: 10000 },
  { id: 'a5_a2', label: 'Upgrade A5 ke A2', additionalCost: 20000 }
];

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    id: 'cat-1',
    title: 'Regular Fit Custom Streetwear',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    category: 'Satuan',
    features: ['Combed 30s/24s', 'DTF Print Full Color', 'Tekstur Lentur & Kuat']
  },
  {
    id: 'cat-2',
    title: 'Minimalist Signature Boxy T-Shirt',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop',
    category: 'Satuan',
    features: ['Boxy Fit Heavyweight', 'Bahu Turun (Drop Shoulder)', 'Custom Front Logo']
  },
  {
    id: 'cat-3',
    title: 'Brand Package - Cobalt Cyber Print',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
    category: 'Brand Package',
    features: ['Includes Brand Neck Label', 'Ziplock Packaged', 'Gratis Foto Produk']
  },
  {
    id: 'cat-4',
    title: 'Oversize Fit Aesthetic Collection',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600&auto=format&fit=crop',
    category: 'Brand Package',
    features: ['Cotton Combed 24s', 'Retro Vintage Style', 'Super Comfy & Heavy Look']
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apakah bisa memesan kaos custom tanpa minimum order?',
    answer: 'Ya, tentu bisa! Kami melayani Custom Kaos Satuan dengan pilihan kain Regular T-Shirt dan Boxy T-Shirt dengan sablon DTF berkualitas tinggi tanpa minimal order sama sekali.'
  },
  {
    question: 'Berapa lama proses pengerjaan di NoiseCustom Studio?',
    answer: 'Proses pengerjaan kaos satuan berkisar antara 1-3 hari kerja. Untuk Brand Package, proses pengerjaan adalah sekitar 5-10 hari kerja setelah file desain dikonfirmasi dan siap cetak.'
  },
  {
    question: 'Apa saja format file desain yang direkomendasikan?',
    answer: 'Untuk hasil cetak terbaik dan tajam, kami menyarankan file dengan format PNG transparan tanpa background, CorelDraw (.CDR), Adobe Illustrator (.AI), atau file PDF beresolusi minimal 300 DPI.'
  },
  {
    question: 'Apakah warna kain bisa dicampur (mix) dalam Brand Package?',
    answer: 'Sangat bisa! Anda bebas memilih mix warna t-shirt, ukuran (S, M, L, XL), dan variasi desain selama masih masuk dalam total kapasitas kuantitas paket yang dipilih.'
  },
  {
    question: 'Bagaimana cara melakukan upgrade area sablon?',
    answer: 'Setiap paket brand menyertakan sablon ukuran A3 + A5 secara gratis. Jika Anda menginginkan ukuran cetak yang lebih besar (seperti upgrade A3 ke A2), Anda bisa memilih opsi upgrade sablon saat order dengan biaya tambahan kecil per pcs.'
  },
  {
    question: 'Apakah dibantu jika belum memiliki desain kaos?',
    answer: 'Tentu! Admin dan tim kreatif kami siap membantu konsultasi tata letak, ukuran sablon, serta memberikan saran terbaik agar hasil mockup kaos Anda terlihat premium dan layak jual.'
  }
];

/**
 * Builds a dynamic WhatsApp message link based on intent & detailed customer parameters
 */
export function getWhatsAppLink(intent: string, params: Record<string, any> = {}): string {
  let message = '';

  switch (intent) {
    case 'custom_satuan': {
      const { shirt, dtf, qty = 1, note = '' } = params;
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya ingin memesan *Custom Kaos Satuan*:\n• Jenis Kaos: ${shirt || 'Regular T-Shirt'}\n• Ukuran Sablon: ${dtf || 'DTF A4'}\n• Jumlah: ${qty} pcs\n${note ? `• Catatan: ${note}\n` : ''}\nTolong rincikan total harga dan cara pengiriman desainya ya Kak! Terima kasih.`;
      break;
    }
    case 'brand_package_regular': {
      const { pcs, cost } = params;
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya tertarik memesan *Brand Package Regular* isi *${pcs || 'X'} pcs* (Estimasi Rp ${cost || 'Rp400.000'}).\n\nMohon informasi langkah pemesanan dan cara pengiriman logo brand saya untuk label leher dan desain kaosnya. Terima kasih!`;
      break;
    }
    case 'brand_package_oversize': {
      const { pcs, cost } = params;
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya tertarik memesan *Brand Package Oversize* isi *${pcs || 'X'} pcs* (Estimasi Rp ${cost || 'Rp480.000'}).\n\nSaya ingin konsultasi ukuran mockup dan pengiriman foto katalog t-shirt oversize ini. Terima kasih!`;
      break;
    }
    case 'brand_package_boxy': {
      const { pcs, cost } = params;
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya tertarik memesan *Brand Package Boxy T-Shirt* premium isi *${pcs || 'X'} pcs* (Estimasi Rp ${cost || 'Rp500.000'}).\n\nBahu drop shoulder boxy-nya sangat menarik. Mohon info detail pengiriman file desainnya Kak!`;
      break;
    }
    case 'konsultasi_desain': {
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya ingin berkonsultasi mengenai layout atau kecocokan file desain saya untuk dicetak kaos. Mohon dibantu ya Kak.`;
      break;
    }
    case 'tanya_upgrade': {
      const { upgradeLabel } = params;
      message = `Halo admin NoiseCustom Studio ⚡\n\nSaya ingin menanyakan perihal *${upgradeLabel || 'Upgrade Area Sablon'}*. Bagaimana kalkulasi biaya dan ketentuannya jika saya memesan paket kaos custom brand?`;
      break;
    }
    default: {
      message = `Halo admin NoiseCustom Studio! Saya ingin menanyakan informasi seputar custom kaos satuan dan paket brand clothing yang ada di website.`;
    }
  }

  return `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
