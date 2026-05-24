import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LiveMockup from './components/LiveMockup';
import InteractiveCalculator from './components/InteractiveCalculator';
import FAQ from './components/FAQ';
import {
  getWhatsAppLink,
  ADMIN_WA_NUMBER,
  BRAND_PACKAGE_NOTES,
  UPGRADE_OPTIONS,
  CATALOGUE_ITEMS
} from './data';
import {
  Shirt,
  Layers,
  CheckCircle2,
  AlertTriangle,
  MoveRight,
  ChevronRight,
  Sparkles,
  Award,
  Clock,
  ThumbsUp,
  Image as ImageIcon,
  MessageCircle,
  TrendingUp,
  Package,
  ArrowUpRight
} from 'lucide-react';

export default function App() {
  const [activePackTab, setActivePackTab] = useState<'regular' | 'oversize' | 'boxy'>('regular');
  
  // Brand package prices for instant viewing
  const brandPacks = {
    regular: [
      { pcs: 5, price: 400000, avg: 80000 },
      { pcs: 7, price: 500000, avg: 71428 },
      { pcs: 12, price: 800000, avg: 66666 },
      { pcs: 15, price: 950000, avg: 63333 },
      { pcs: 20, price: 1200000, avg: 60000 },
      { pcs: 24, price: 1400000, avg: 58333 }
    ],
    oversize: [
      { pcs: 5, price: 480000, avg: 96000 },
      { pcs: 7, price: 550000, avg: 78571 },
      { pcs: 12, price: 850000, avg: 70833 },
      { pcs: 15, price: 1025000, avg: 68333 },
      { pcs: 20, price: 1300000, avg: 65000 },
      { pcs: 24, price: 1525000, avg: 63541 },
    ],
    boxy: [
      { pcs: 5, price: 500000, avg: 100000 },
      { pcs: 7, price: 620000, avg: 88571 },
      { pcs: 12, price: 1000000, avg: 83333 },
      { pcs: 15, price: 1200000, avg: 80000 },
      { pcs: 20, price: 1560000, avg: 78000 },
      { pcs: 24, price: 1800000, avg: 75000 }
    ]
  };

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  // Direct actions
  const handleOrderBrandTab = (pcs: number, price: number) => {
    const link = getWhatsAppLink(`brand_package_${activePackTab}`, {
      pcs,
      cost: formatIDR(price)
    });
    window.location.href = link;
  };

  const handleCustomSatuanHero = () => {
    const link = getWhatsAppLink('custom_satuan', {
      shirt: 'Regular T-Shirt',
      dtf: 'Sablon DTF A4',
      qty: 1
    });
    window.location.href = link;
  };

  const handleTanyaUpgrade = (label: string) => {
    const link = getWhatsAppLink('tanya_upgrade', { upgradeLabel: label });
    window.location.href = link;
  };

  const handleGeneralConsult = () => {
    window.location.href = getWhatsAppLink('konsultasi_desain');
  };

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      {/* Header navbar */}
      <Navbar />

      {/* Hero Section */}
      <header id="beranda" className="relative pt-28 md:pt-36 pb-20 overflow-hidden border-b-4 border-black bg-blue-50/20">
        {/* Geometric Balance crisp clean grid patterns */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* LHS Copywriting */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-1.5 bg-black py-1.5 px-4 text-xs font-mono font-bold uppercase tracking-widest text-white border-2 border-black">
                <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0 animate-pulse" />
                No. 1 Custom Clothing Studio Bandung
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-black leading-[1.0] uppercase">
                Custom Kaos <span className="text-blue-600">Premium</span> Tanpa Batas.
              </h1>

              <p className="text-base sm:text-lg text-zinc-750 max-w-2xl font-sans leading-relaxed">
                NoiseCustom Studio melayani pembuatan kaos custom satuan dan paket brand clothing lengkap berkualitas distro. Modern, cepat, presisi, siap kirim se-Indonesia.
              </p>

              {/* Stat callouts */}
              <div className="grid grid-cols-3 gap-4 border-y-2 border-black py-6 font-mono text-black">
                <div>
                  <span className="block text-2xl md:text-3.5xl font-black text-black">01 Pcs</span>
                  <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest block font-bold mt-1">Bisa Satuan</span>
                </div>
                <div>
                  <span className="block text-2xl md:text-3.5xl font-black text-blue-650">24s</span>
                  <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest block font-bold mt-1">Cotton Combed</span>
                </div>
                <div>
                  <span className="block text-2xl md:text-3.5xl font-black text-black">100%</span>
                  <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-widest block font-bold mt-1">Garansi Cetak</span>
                </div>
              </div>

              {/* CTA CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <a
                  href="#calculator"
                  className="bg-blue-600 hover:bg-black text-white font-mono text-xs font-black uppercase tracking-widest py-4 px-8 text-center border-2 border-black transition-colors"
                >
                  Hitung Harga / Order
                </a>
                <button
                  onClick={handleGeneralConsult}
                  className="bg-white hover:bg-blue-50 text-black font-mono text-xs font-black uppercase tracking-widest py-4 px-8 text-center border-2 border-black transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Konsultasi Desain Gratis
                  <MoveRight className="w-4 h-4 text-blue-600" />
                </button>
              </div>
            </div>

            {/* RHS Interactive Mockup */}
            <div className="lg:col-span-12 xl:col-span-5 h-[500px] md:h-[550px] relative">
              <div className="absolute inset-y-0 w-2 h-full bg-blue-600 left-[-20px] hidden xl:block"></div>
              <LiveMockup />
            </div>
          </div>
        </div>
      </header>

      {/* Layanan Utama / Core Services */}
      <section id="layanan" className="py-20 bg-white border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-blue-600 tracking-widest font-black uppercase block mb-3">
              LAYANAN NOISE_STUDIO
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Dua Solusi Cetak Terbaik Untukmu
            </h2>
            <p className="text-zinc-600 max-w-lg mx-auto text-sm md:text-base font-medium">
              Kami memfokuskan layanan pada dua jenis kebutuhan: pembeli eceran satuan dan pebisnis clothing brand lokal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            
            {/* Service card 1 */}
            <div className="bg-white border-2 border-black p-6 md:p-8 flex flex-col justify-between group hover:bg-blue-50/10 transition-all duration-300 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div>
                <div className="w-12 h-12 rounded-none bg-blue-600 text-white border-2 border-black flex items-center justify-center mb-6 transition-all group-hover:scale-105">
                  <Shirt className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-black text-black mb-2 uppercase">
                  01. Custom Kaos Satuan
                </h3>
                <p className="text-zinc-700 text-sm md:text-base leading-relaxed mb-6 font-medium">
                  Bebas ekspresikan gayamu tanpa batasan jumlah pesanan. Cetak kaos satuan dengan kaos premium (Regular / Boxy) dan sablon DTF super detail, lentur, dan awet. Cocok untuk apparel pribadi atau sample brand.
                </p>
                
                <ul className="space-y-3.5 text-black text-xs md:text-sm mb-8 font-mono font-bold">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Kaos Regular Fit & Ultra Modern Boxy Fit
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Sablon DTF Resolusi Tinggi (Area A5 - A2)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Proses Cepat 1-3 Hari Jadi
                  </li>
                </ul>
              </div>
              <a
                href="#pricelist"
                className="inline-flex items-center justify-center bg-black hover:bg-blue-600 text-white text-xs font-mono font-bold uppercase transition-all py-3.5 rounded-none border-2 border-black gap-1.5"
              >
                Lihat Daftar Harga Satuan
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Service card 2 */}
            <div className="bg-white border-2 border-black p-6 md:p-8 flex flex-col justify-between group hover:bg-blue-50/10 transition-all duration-300 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div>
                <div className="w-12 h-12 rounded-none bg-black text-white border-2 border-black flex items-center justify-center mb-6 transition-all group-hover:scale-105">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl md:text-2xl font-display font-black text-black mb-2 uppercase">
                  02. Premium Brand Package
                </h3>
                <p className="text-zinc-700 text-sm md:text-base leading-relaxed mb-6 font-medium">
                  Solusi all-in-one bagi kamu yang ingin meluncurkan atau menyetok ulang brand clothing lokal premium. Paket termasuk bahan Premium Cotton Combed 24s tebal, sablon 2 sisi (A3+A5), mix opsi fitting, label merk leher gratis, ziplock, serta foto katalog. Min. order hanya 5 pcs!
                </p>

                <ul className="space-y-3.5 text-black text-xs md:text-sm mb-8 font-mono font-bold">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Bahan Combed 24S Asli Pola Terbaik
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Free Label Leher Satin Brand Kamu
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Free Foto Model Dan Katalog Sosmed
                  </li>
                </ul>
              </div>
              <a
                href="#pricelist-brand"
                className="inline-flex items-center justify-center bg-blue-600 text-white text-xs font-mono font-bold uppercase transition-all hover:bg-black py-3.5 rounded-none border-2 border-black gap-1.5"
              >
                Eksplor Brand Package
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* CRITICAL WARNING ALERT (No DTF Only services!) */}
          <div className="bg-yellow-50 border-2 border-black p-4 md:p-6 flex flex-col md:flex-row items-center md:items-start gap-4 max-w-4xl mx-auto rounded-none">
            <div className="p-3 bg-white border-2 border-black text-black shrink-0">
              <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-yellow-600" />
            </div>
            <div>
              <p className="font-display font-black text-sm md:text-base text-black mb-1 uppercase tracking-tight">
                PENTING: Kami Tidak Melayani Jasa Cetak DTF Saja (DTF Only)
              </p>
              <p className="text-xs md:text-sm text-zinc-800 leading-relaxed font-medium">
                Di NoiseCustom Studio, cetak sablon DTF hanya disediakan sebagai bagian dari pesanan <strong className="text-black underline">Custom Kaos Satuan</strong> atau sebagai opsi upgrade bidang sablon <strong className="text-black underline">Brand Package</strong>. Menjamin kontrol kualitas produk final kain dan sablon yang solid.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Katalog Produk */}
      <section id="katalog" className="py-20 bg-blue-50/30 border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-zinc-500 tracking-widest font-black uppercase block mb-3">
              CRAFTED LOOKS
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Katalog Hasil Jadi Kami
            </h2>
            <p className="text-zinc-650 max-w-lg mx-auto text-sm md:text-base font-medium">
              Ragam mockup dan portfolio fisik kaos distro dengan sablon presisi tinggi hasil produksi NoiseCustom Studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATALOGUE_ITEMS.map((item) => (
              <div key={item.id} className="bg-white border-2 border-black rounded-none overflow-hidden group hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="relative h-72 overflow-hidden bg-zinc-100 border-b-2 border-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-0 left-0 bg-black text-[9px] font-mono font-bold text-white px-2.5 py-1 border-b-2 border-r-2 border-black uppercase tracking-widest">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-display font-black text-black mb-2 group-hover:text-blue-600 transition-colors uppercase">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.features.map((feat, idx) => (
                      <span key={idx} className="text-[10px] font-mono text-black font-semibold bg-blue-50/50 border border-black px-2 py-0.5 rounded-none">
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricelist Custom Kaos Satuan */}
      <section id="pricelist" className="py-20 bg-white border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-blue-600 tracking-widest font-black uppercase block mb-3">
              KOTAK HARGA SATUAN
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Pricelist Custom Kaos Satuan
            </h2>
            <p className="text-zinc-650 max-w-lg mx-auto text-sm md:text-base font-medium">
              Biaya transparan: cukup pilih jenis kaos t-shirt favoritmu kemudian tambahkan ukuran area sablon DTF yang diinginkan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* LHS: Shirt Pricing */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-sm font-mono text-black uppercase tracking-widest mb-4 border-b-2 border-black pb-2 font-black block">
                A. Opsi Jenis Bahan Kaos Satuan
              </h3>
              
              {/* Shirt pricing cards */}
              <div className="bg-white border-2 border-black rounded-none p-6 relative overflow-hidden flex flex-col justify-between hover:bg-blue-50/10 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono bg-black text-white py-1 px-3 border border-black font-bold uppercase mb-2 block w-fit tracking-wider">
                      Best Seller Fit
                    </span>
                    <h4 className="text-xl font-black text-black font-display uppercase tracking-tight mt-2">Regular Distro T-Shirt</h4>
                    <p className="text-xs text-zinc-650 mt-1 font-mono font-bold">Cotton Combed 30s/24s Super Soft</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-500 block font-mono font-black uppercase">Mulai dari</span>
                    <span className="text-2xl font-mono font-black text-black">Rp 50.000</span>
                    <span className="text-[10px] text-zinc-600 block mt-0.5 font-mono font-bold">/ pcs polos</span>
                  </div>
                </div>
                <div className="border-t border-black my-4 pt-4 text-xs text-zinc-800 leading-relaxed font-sans font-medium">
                  Pola kaos standar distro global. Kain bertekstur lembut, adem luar biasa, menyerap keringat dengan sempurna, sanggup dipakai harian. Tersedia puluhan pilihan warna kain.
                </div>
              </div>

              <div className="bg-white border-2 border-black rounded-none p-6 relative overflow-hidden flex flex-col justify-between hover:bg-blue-50/10 transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono bg-blue-600 text-white py-1 px-3 border border-black font-bold uppercase mb-2 block w-fit tracking-wider">
                      Streetwear Trend
                    </span>
                    <h4 className="text-xl font-black text-black font-display uppercase tracking-tight mt-2">Aesthetic Boxy T-Shirt</h4>
                    <p className="text-xs text-zinc-650 mt-1 font-mono font-bold">Heavyweight Combed 24s Over Boxy</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-500 block font-mono font-black uppercase">Mulai dari</span>
                    <span className="text-2xl font-mono font-black text-blue-600">Rp 85.000</span>
                    <span className="text-[10px] text-zinc-605 block mt-0.5 font-mono font-bold">/ pcs polos</span>
                  </div>
                </div>
                <div className="border-t border-black my-4 pt-4 text-xs text-zinc-800 leading-relaxed font-sans font-medium">
                  Pola potongan lebar persegi dengan jahitan pundak turun (drop shoulder style). Memiliki rib leher sangat tebal yang kokoh & anti melar. Menyuguhkan look streetwear look yang bold.
                </div>
              </div>
            </div>

            {/* RHS: Sablon DTF options */}
            <div className="lg:col-span-6 bg-blue-50/50 border-2 border-black rounded-none p-6 md:p-8">
              <h3 className="text-sm font-mono text-black uppercase tracking-widest mb-6 border-b-2 border-black pb-2 font-black block">
                B. Biaya Cetak Sablon DTF Satuan
              </h3>
              
              <div className="space-y-3.5">
                {[
                  { size: 'A5 (15 x 21 cm)', price: 'Rp 10.000', badge: 'Logo Dada / Saku' },
                  { size: 'A4 (21 x 30 cm)', price: 'Rp 20.000', badge: 'Medium Print' },
                  { size: 'A3 (30 x 42 cm)', price: 'Rp 30.000', badge: 'Standard Large' },
                  { size: 'A2 (42 x 60 cm)', price: 'Rp 40.005', badge: 'Mega Back Print', highlight: true }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 border font-mono text-sm rounded-none ${
                      item.highlight
                        ? 'bg-blue-600 text-white border-black'
                        : 'bg-white border-black text-black'
                    }`}
                  >
                    <div>
                      <span className="font-black text-base block">{item.size.split(' ')[0]}</span>
                      <span className="text-[11px] font-sans block mt-0.5 font-semibold opacity-90">Dimensi: {item.size}</span>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <span className={`border border-black text-[10px] px-2 py-0.5 font-sans font-bold uppercase rounded-none ${
                        item.highlight ? 'bg-white text-black' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {item.badge}
                      </span>
                      <span className="text-base font-black mt-2">
                        +{item.price.replace('Rp ', 'Rp')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleCustomSatuanHero}
                  className="w-full bg-black hover:bg-blue-600 text-white font-mono text-xs font-black uppercase tracking-widest px-6 py-4 border-2 border-black cursor-pointer rounded-none block transition-colors"
                >
                  Order Custom Kaos Satuan Sekarang
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Package Pricelist & Highlight */}
      <section id="pricelist-brand" className="py-20 md:py-28 bg-blue-50/25 border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-zinc-500 tracking-widest font-black uppercase block mb-3">
              KONGSI BISNIS
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Pricelist Modern Brand Package
            </h2>
            <p className="text-zinc-650 max-w-xl mx-auto text-sm md:text-base font-medium">
              Ingin rilis apparel brand clothing secepatnya? Dengan paket brand kami, kamu mendapatkan kaos combed 24s tebal lengkap dengan sablon 2-sisi dan branding label gratis!
            </p>
          </div>

          {/* Sub package selection tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white p-1 border-2 border-black rounded-none">
              {[
                { id: 'regular', label: '1. Brand Regular' },
                { id: 'oversize', label: '2. Brand Oversize' },
                { id: 'boxy', label: '3. Brand Boxy' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePackTab(tab.id as any)}
                  className={`py-2 px-3 sm:px-5 text-xs font-bold uppercase tracking-wider font-mono transition-colors rounded-none ${
                    activePackTab === tab.id
                      ? 'bg-black text-white'
                      : 'text-zinc-700 hover:text-black hover:bg-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Core Grid Pricing for active package */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-12">
            {brandPacks[activePackTab].map((pack, index) => (
              <div
                key={index}
                className={`bg-white border-2 p-5 flex flex-col justify-between transition-all group rounded-none hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  pack.pcs === 12
                    ? 'border-blue-600 bg-blue-50/30'
                    : 'border-black'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-xl font-black text-black">{pack.pcs} Pcs</span>
                    {pack.pcs === 12 && (
                      <span className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 border border-black uppercase font-mono tracking-wider">
                        Best Value
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-zinc-600 font-sans font-bold block mb-3">
                    Kaos custom {activePackTab === 'boxy' ? 'boxy heavy' : activePackTab === 'oversize' ? 'oversize look' : 'comfy fit'} combed 24s
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-black">
                  <div className="text-zinc-500 text-[10px] font-mono uppercase font-black block">Total Paket</div>
                  <div className="text-lg md:text-xl font-mono font-black text-black">
                    {formatIDR(pack.price).replace('Rp', 'Rp')}
                  </div>
                  <div className="text-[10px] text-zinc-600 mt-1 font-mono font-bold">
                    ~ {formatIDR(Math.round(pack.avg))} / pcs
                  </div>
                  
                  <button
                    onClick={() => handleOrderBrandTab(pack.pcs, pack.price)}
                    className="w-full bg-black text-white hover:bg-blue-600 text-[10px] font-mono font-bold uppercase py-2 px-1 border border-black mt-4 transition-colors text-center cursor-pointer block rounded-none"
                  >
                    Order via WA
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Notes Brand Package Info Detail Panel */}
          <div className="bg-white border-2 border-black rounded-none p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="lg:col-span-8">
              <h3 className="text-lg md:text-xl font-display font-black text-black mb-4 flex items-center gap-2 uppercase">
                <Package className="w-5.5 h-5.5 text-blue-600" />
                Catatan Paket (Sudah Termasuk Dalam Harga):
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-medium">
                {BRAND_PACKAGE_NOTES.map((note, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 shrink-0" />
                    <span className="text-sm text-zinc-800 leading-snug">{note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-black p-6 rounded-none border-2 border-black text-center flex flex-col justify-center items-center">
              <Award className="w-8 h-8 text-blue-400 mb-3" />
              <p className="font-display font-black text-sm text-white mb-1 uppercase tracking-wide">
                Kualitas Distro Original
              </p>
              <p className="text-xs text-zinc-400 mb-4 max-w-xs">
                Menggunakan tinta finishing premium dan kain katun combed anti-susut grade tertinggi.
              </p>
              <button
                onClick={handleGeneralConsult}
                className="w-full bg-blue-600 hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase tracking-widest py-3 border border-black transition-colors cursor-pointer rounded-none"
              >
                Konsultasi Bahan / Size
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Upgrade Area Sablon Section */}
      <section className="py-20 bg-white border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-blue-600 tracking-widest font-black uppercase block mb-3">
              UPGRADE AREA SABLON
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Cetak Sablon Lebih Luas?
            </h2>
            <p className="text-zinc-650 max-w-lg mx-auto text-sm md:text-base font-medium">
              Paket standard di atas sudah free ukuran sablon hingga A3 + A5. Anda bebas melakukan upgrade ke cetakan sablon super lebar (area A2) dengan rincian biaya transparan berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
            {UPGRADE_OPTIONS.map((opt) => (
              <div
                key={opt.id}
                className="bg-white border-2 border-black rounded-none p-6 flex flex-col justify-between hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <div>
                  <div className="bg-blue-600 text-white text-[9px] font-mono font-black px-2.2 py-1 border border-black w-fit mb-3 uppercase tracking-wider">
                    Upgrade Surcharge
                  </div>
                  <h4 className="font-display font-black text-base text-black uppercase mb-2">{opt.label}</h4>
                  <p className="text-xs text-zinc-650 font-medium">Meningkatkan ukuran luas sablon t-shirt pada sisi tertentu dari paket bawaan.</p>
                </div>

                <div className="mt-6 pt-4 border-t border-black">
                  <span className="text-xl font-mono font-black text-black">+{formatIDR(opt.additionalCost)} <span className="text-xs text-zinc-500 font-sans font-normal">/ pcs</span></span>
                  <button
                    onClick={() => handleTanyaUpgrade(opt.label)}
                    className="w-full bg-black hover:bg-blue-600 text-white text-xs font-mono font-bold uppercase py-2.5 px-3 border border-black mt-4 cursor-pointer rounded-none transition-colors"
                  >
                    Tanya Upgrade Ini
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-zinc-600 font-mono font-bold uppercase">
            * Tambah Rp 15.000 / pcs untuk cetak jumbo di area A2 (Sisi depan atau belakang).
          </p>
        </div>
      </section>

      {/* Responsive interactive calculator area */}
      <section className="py-16 md:py-24 bg-blue-50/15 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveCalculator />
        </div>
      </section>

      {/* Keunggulan / Benefits */}
      <section className="py-20 md:py-28 bg-white border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-zinc-500 tracking-widest font-black uppercase block mb-3">
              PREMIUM ADVANTAGE
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Mengapa NoiseCustom Studio?
            </h2>
            <p className="text-zinc-650 max-w-lg mx-auto text-sm md:text-base font-medium">
              Kombinasi formulasi bahan kain bermerek, teknologi mesin DTF mutakhir, dan komitmen profesionalisme pelayanan kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Award className="w-6 h-6 text-white" />,
                title: 'Bahan Combed Asli',
                desc: 'Hanya menggunakan Heavyweight Cotton Combed 24s/30s premium berserat panjang yang nyaman & anti luntur.'
              },
              {
                icon: <Clock className="w-6 h-6 text-white" />,
                title: 'Produksi Cepat',
                desc: 'Proses produksi kilat 1-3 hari kerja untuk custom satuan dan 5-10 hari kerja untuk pesanan paket brand.'
              },
              {
                icon: <ThumbsUp className="w-6 h-6 text-white" />,
                title: 'Bebas Mix Order',
                desc: 'Memberikan fleksibilitas penuh untuk memadukan aneka ukuran kaos, bermacam warna kain, dan bermacam file visual.'
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-white" />,
                title: 'Branding Paket Lengkap',
                desc: 'Sudah gratis sablon label nama brand di leher dalam kaos, ziplock tebal, serta foto profesional hasil jadi t-shirt.'
              }
            ].map((adv, idx) => (
              <div key={idx} className="bg-white border-2 border-black rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="w-12 h-12 rounded-none bg-black border-2 border-black flex items-center justify-center mb-5 shrink-0">
                  {adv.icon}
                </div>
                <h4 className="text-lg font-display font-black text-black mb-2 uppercase">{adv.title}</h4>
                <p className="text-sm text-zinc-700 leading-relaxed font-medium">{adv.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Cara Order Timeline */}
      <section id="cara-order" className="py-20 md:py-28 bg-blue-50/10 border-b-4 border-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-blue-600 tracking-widest font-black uppercase block mb-3">
              ORDER_TIMELINE
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
              Cara Pemesanan Sangat Mudah
            </h2>
            <p className="text-zinc-650 max-w-lg mx-auto text-sm md:text-base font-medium">
              Tanpa ribet, order diatur modern via asisten WhatsApp admin dari konsultasi sampai tracking pengiriman.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              {
                num: '01',
                title: 'Hitung / Pilih Layanan',
                desc: 'Gunakan kalkulator serbaguna di website ini atau pilih paket brand favorit kamu, lalu klik tombol pesan untuk dialihkan langsung ke WhatsApp admin.'
              },
              {
                num: '02',
                title: 'Kirim File Desain',
                desc: 'Kirimkan file desain kaos beresolusi tinggi (PNG/Corel/Photoshop/Illustrator) ke admin. Kami bantu siapkan review mockup visual hasil jadi sebelum dicetak.'
              },
              {
                num: '03',
                title: 'Persetujuan / DP',
                desc: 'Lakukan pembayaran uang muka (DP) sebesar 50% atau pelunasan untuk draf persetujuan produksi. T-shirt kamu akan segera masuk antrean cetak.'
              },
              {
                num: '04',
                title: 'Foto Jadi & Pengiriman',
                desc: 'Setelah kaos selesai diproduksi dan lolos QC ketat, admin akan memfotokan katalog gratis paket distro brand kamu, lalu melunasi sisa tagihan & order terkirim.'
              }
            ].map((step, idx) => (
              <div key={idx} className="bg-white border-2 border-black rounded-none p-6 relative flex flex-col justify-between hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div>
                  <div className="font-mono text-4xl font-black text-blue-600/35 mb-4 tracking-tighter block border-b-2 border-black pb-2">
                    {step.num}
                  </div>
                  <h4 className="text-base sm:text-lg font-display font-black text-black mb-2 uppercase">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <FAQ />

      {/* CTA WhatsApp Big Area */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 mix-blend-color-dodge pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative text-center">
          <div className="bg-zinc-950 border border-zinc-805 rounded-3xl p-8 md:p-14 relative shadow-2xl overflow-hidden">
            {/* Elegant glowing background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

            <div className="relative max-w-2xl mx-auto space-y-6">
              <span className="text-xs font-mono text-blue-400 tracking-widest font-bold uppercase block">
                NOISECUSTOM ONLINE HELPDESK
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-white">
                Siap Rilis Brand Pakaian Sendiri?
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light">
                Konsultasikan konsep desainmu sekarang juga bersama admin kami. Hubungi asisten kami secara online 24 jam untuk mendapatkan saran pola kaos yang tepat.
              </p>

              <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-850 inline-flex flex-col sm:flex-row items-center gap-4 text-left max-w-lg mx-auto mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 font-bold text-xs uppercase font-mono">
                  WA
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">Official Admin WhatsApp Hotline</p>
                  <p className="text-sm font-sans font-bold text-white">+62 838-7853-2724</p>
                </div>
                <span className="text-[10px] font-mono text-blue-400 bg-blue-600/10 px-2.0 py-0.5 rounded ml-auto">
                  ⚡ Online
                </span>
              </div>

              <div>
                <a
                  href={`https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent('Halo admin NoiseCustom Studio ⚡ saya ingin berkonsultasi mengenai pemesanan kaos custom dan paket clothing brand.')}`}
                  className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs md:text-sm font-bold uppercase tracking-widest px-8 py-4.5 rounded-xl transition-all shadow-xl shadow-blue-600/25 cursor-pointer hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" />
                  Hubungi Admin via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-12 md:py-16 text-xs md:text-sm text-zinc-500 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-zinc-900 pb-10 mb-10 items-start">
            
            <div className="md:col-span-5 space-y-4">
              <a href="#beranda" className="flex items-center gap-2 group">
                <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                  <Shirt className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-sans font-extrabold text-white tracking-tight text-base uppercase">
                    NoiseCustom
                  </span>
                  <span className="text-blue-500 font-mono text-[8px] block font-bold tracking-widest uppercase">
                    STUDIO
                  </span>
                </div>
              </a>
              <p className="text-zinc-400 text-xs md:text-sm max-w-sm font-light mt-1 text-wrap">
                Pionir cetak custom t-shirt satuan distro & clothing brand package di Bandung. Kami mengutamakan kualitas bahan t-shirt katun combed dan kerapian packaging ziplock.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <span className="block font-mono text-zinc-300 font-bold uppercase text-[11px] tracking-wider mb-3">
                Menu Utama
              </span>
              <div className="flex flex-col gap-2">
                <a href="#beranda" className="hover:text-zinc-300 text-xs uppercase font-mono tracking-wide">Beranda</a>
                <a href="#layanan" className="hover:text-zinc-300 text-xs uppercase font-mono tracking-wide">Layanan</a>
                <a href="#katalog" className="hover:text-zinc-300 text-xs uppercase font-mono tracking-wide">Katalog</a>
                <a href="#pricelist" className="hover:text-zinc-300 text-xs uppercase font-mono tracking-wide">Pricelist Custom</a>
                <a href="#faq" className="hover:text-zinc-300 text-xs uppercase font-mono tracking-wide">FAQ</a>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <span className="block font-mono text-zinc-300 font-bold uppercase text-[11px] tracking-wider mb-2">
                Hubungi Kami
              </span>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Jam Kerja Admin: Senin - Sabtu (09.00 - 18.00 WIB)<br />
                Menerima pengiriman cargo murah pengiriman keluar kota.
              </p>
              <div className="font-mono text-zinc-300 text-xs font-bold pt-1">
                WhatsApp: +62 838-7853-2724
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
            <p>
              &copy; {new Date().getFullYear()} NoiseCustom Studio. All rights reserved.
            </p>
            <p className="text-zinc-600">
              Made with precision for streetwear apparel.
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={`https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent('Halo NoiseCustom Studio ⚡ Saya ingin bertolak memesan kaos custom / konsultasi dari website landing page.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.3)] hover:shadow-[0_8px_30px_rgb(37,211,102,0.55)] transition-all hover:scale-110 flex items-center justify-center"
        aria-label="Direct Chat WhatsApp"
      >
        <div className="relative">
          <span className="absolute -top-1.5 -right-1.5 flex h-3.0 w-3.0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.0 w-3.0 bg-red-500"></span>
          </span>
          <MessageCircle className="w-6 h-6 fill-current text-white shrink-0" />
        </div>
      </a>

    </div>
  );
}
