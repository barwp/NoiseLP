import React, { useState } from 'react';
import { SHIRT_OPTIONS, DTF_OPTIONS, BRAND_PACKAGES, UPGRADE_OPTIONS, getWhatsAppLink } from '../data';
import { ShirtOption, DTFOption, BrandPackageType, UpgradeOption } from '../types';
import { Calculator, CheckCircle2, MessageSquare, Plus, ShoppingCart, HelpCircle } from 'lucide-react';

export default function InteractiveCalculator() {
  const [activeTab, setActiveTab] = useState<'satuan' | 'brand_package'>('satuan');

  // SATUAN STATE
  const [satuanShirt, setSatuanShirt] = useState<string>('regular');
  const [satuanDtf, setSatuanDtf] = useState<string>('a4');
  const [satuanQty, setSatuanQty] = useState<number>(1);
  const [satuanNote, setSatuanNote] = useState<string>('');

  // BRAND PACKAGE STATE
  const [selectedPackageType, setSelectedPackageType] = useState<string>('regular');
  const [selectedPcsTier, setSelectedPcsTier] = useState<number>(12);
  const [activeUpgrades, setActiveUpgrades] = useState<string[]>([]);

  // 1. Calculate Custom Kaos Satuan Total
  const currentShirtOpt = SHIRT_OPTIONS.find((s) => s.id === satuanShirt) || SHIRT_OPTIONS[0];
  const currentDtfOpt = DTF_OPTIONS.find((d) => d.id === satuanDtf) || DTF_OPTIONS[1];
  const satuanUnitPrice = currentShirtOpt.price + currentDtfOpt.price;
  const satuanTotalPrice = satuanUnitPrice * Math.max(1, satuanQty);

  // 2. Calculate Brand Package Total
  const currentPackType = BRAND_PACKAGES.find((b) => b.id === selectedPackageType) || BRAND_PACKAGES[0];
  const currentTierObj = currentPackType.tiers.find((t) => t.pcs === selectedPcsTier) || currentPackType.tiers[2];
  
  // Calculate total upgrade surcharge
  const upgradeSurcharge = activeUpgrades.reduce((acc, upgradeId) => {
    const upgradeOpt = UPGRADE_OPTIONS.find((u) => u.id === upgradeId);
    return acc + (upgradeOpt ? upgradeOpt.additionalCost : 0);
  }, 0);
  const brandPackageTotalPrice = currentTierObj.price + (upgradeSurcharge * selectedPcsTier);

  // Format IDR Helper
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  // Toggle Upgrade Options for Brand Package
  const handleToggleUpgrade = (upgradeId: string) => {
    if (activeUpgrades.includes(upgradeId)) {
      setActiveUpgrades(activeUpgrades.filter((id) => id !== upgradeId));
    } else {
      setActiveUpgrades([...activeUpgrades, upgradeId]);
    }
  };

  // Submit WhatsApp links
  const handleOrderSatuan = () => {
    const link = getWhatsAppLink('custom_satuan', {
      shirt: currentShirtOpt.name,
      dtf: currentDtfOpt.name,
      qty: satuanQty,
      note: satuanNote
    });
    window.location.href = link;
  };

  const handleOrderBrandPackage = () => {
    const intentKey = `brand_package_${selectedPackageType}`;
    const upgradeLabels = activeUpgrades
      .map((id) => UPGRADE_OPTIONS.find((u) => u.id === id)?.label)
      .join(', ');

    const link = getWhatsAppLink(intentKey, {
      pcs: selectedPcsTier,
      cost: formatIDR(brandPackageTotalPrice),
      note: upgradeLabels ? `Dengan upgrade: ${upgradeLabels}` : ''
    });
    window.location.href = link;
  };

  return (
    <div id="calculator" className="bg-white border-4 border-black p-6 md:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative rounded-none">
      <div className="absolute top-0 right-10 -translate-y-1/2 bg-black text-white border-2 border-black px-4 py-1.5 text-xs font-mono font-black tracking-widest uppercase hidden md:flex items-center gap-1.5 rounded-none">
        <Calculator className="w-3.5 h-3.5 text-blue-400" />
        Live Price Calculator
      </div>

      <div className="max-w-3xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-display font-black text-center tracking-tight text-black mb-2 uppercase">
          Kalkulator Estimasi Biaya Custom
        </h3>
        <p className="text-sm font-mono text-zinc-500 text-center uppercase tracking-wider mb-8 font-bold">
          Hitung Instan Harga Pembelian Kamu & Langsung Order ke Admin
        </p>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 p-1 bg-white border-2 border-black rounded-none mb-8">
          <button
            onClick={() => {
              setActiveTab('satuan');
              setActiveUpgrades([]);
            }}
            className={`py-3.5 px-4 text-xs font-mono font-black tracking-wider uppercase transition-colors rounded-none flex items-center justify-center gap-2 ${
              activeTab === 'satuan'
                ? 'bg-black text-white'
                : 'text-zinc-650 hover:text-black hover:bg-zinc-100'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            1. Custom Kaos Satuan
          </button>
          <button
            onClick={() => {
              setActiveTab('brand_package');
              setActiveUpgrades([]);
            }}
            className={`py-3.5 px-4 text-xs font-mono font-black tracking-wider uppercase transition-colors rounded-none flex items-center justify-center gap-2 ${
              activeTab === 'brand_package'
                ? 'bg-black text-white'
                : 'text-zinc-650 hover:text-black hover:bg-zinc-100'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            2. Brand Package
          </button>
        </div>

        {/* Tab CONTENT: SATUAN */}
        {activeTab === 'satuan' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LHS: Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Shirt Base Selection */}
              <div>
                <label className="block text-xs font-mono text-black uppercase tracking-widest mb-3 font-bold">
                  Pilih Opsi Model Kaos (Bahan Combed Premium)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SHIRT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSatuanShirt(opt.id)}
                      className={`p-4 text-left border-2 transition-all relative overflow-hidden group rounded-none ${
                        satuanShirt === opt.id
                          ? 'border-black bg-blue-50/70 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                          : 'border-black bg-white text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-display font-black text-sm md:text-base uppercase tracking-tight">{opt.name}</span>
                        {satuanShirt === opt.id && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
                      </div>
                      <span className="font-mono text-xs text-blue-600 font-bold block">
                        {formatIDR(opt.price)}
                      </span>
                      <span className="text-[10px] text-zinc-650 block mt-1 leading-snug font-medium">
                        {opt.id === 'boxy' ? 'Pola lebar persegi modern, drop shoulder' : 'Pola standar distro, comfy fit'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* DTF Area Size Selection */}
              <div>
                <label className="block text-xs font-mono text-black uppercase tracking-widest mb-3 font-bold font-black">
                  Pilih Area/Ukuran Sablon DTF
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DTF_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSatuanDtf(opt.id)}
                      className={`p-3 text-left border-2 transition-all rounded-none ${
                        satuanDtf === opt.id
                          ? 'border-black bg-blue-50 text-black font-bold'
                          : 'border-black bg-white text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="font-display font-black text-xs md:text-sm block text-black uppercase">{opt.name.replace('Sablon DTF ', '')}</span>
                      <span className="font-mono text-xs text-blue-600 font-bold block mt-1">
                        +{formatIDR(opt.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold">
                    Jumlah Kaos (Pcs)
                  </label>
                  <div className="flex bg-white border-2 border-black rounded-none overflow-hidden p-1 max-w-[200px]">
                    <button
                      type="button"
                      onClick={() => setSatuanQty(Math.max(1, satuanQty - 1))}
                      className="w-12 py-2 text-black font-bold hover:bg-zinc-100 transition-colors rounded-none font-mono text-lg"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={satuanQty}
                      onChange={(e) => setSatuanQty(Math.max(1, parseInt(e.target.value) || 1))}
                      className="flex-1 bg-transparent border-0 text-center font-bold font-mono text-black focus:outline-none focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick={() => setSatuanQty(satuanQty + 1)}
                      className="w-12 py-2 text-black font-bold hover:bg-zinc-100 transition-colors rounded-none font-mono text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-black uppercase tracking-widest mb-2 font-bold font-black">
                    Catatan Cetak (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kaos warna biru, sablon dada"
                    value={satuanNote}
                    onChange={(e) => setSatuanNote(e.target.value)}
                    className="w-full bg-white border-2 border-black rounded-none px-4 py-2.5 text-black placeholder-zinc-400 text-sm focus:outline-none focus:border-blue-600 font-sans font-medium"
                  />
                </div>
              </div>
            </div>

            {/* RHS: Realtime Summary Satuan */}
            <div className="lg:col-span-5 bg-blue-50/30 border-2 border-black rounded-none p-6 relative overflow-hidden flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-mono text-black uppercase border-b-2 border-black pb-3 mb-4 font-black tracking-widest">
                  Order Breakdown
                </h4>
                
                <div className="space-y-3.5 text-xs md:text-sm font-sans mb-8">
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-700">{currentShirtOpt.name}</span>
                    <span className="text-black font-mono font-bold">{formatIDR(currentShirtOpt.price)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-700">{currentDtfOpt.name}</span>
                    <span className="text-black font-mono font-bold">+{formatIDR(currentDtfOpt.price)}</span>
                  </div>
                  <div className="border-t border-black my-2 pt-2 flex justify-between font-mono font-bold">
                    <span className="text-zinc-700">Harga per Pcs</span>
                    <span className="text-black">{formatIDR(satuanUnitPrice)}</span>
                  </div>
                  <div className="flex justify-between font-mono font-bold">
                    <span className="text-zinc-700">Kuantitas</span>
                    <span className="text-black">x{satuanQty} pcs</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-t-2 border-black pt-4 mb-4">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1 font-bold">Total Estimasi Harga</span>
                  <div className="text-2xl md:text-3xl font-mono font-black text-black tracking-tight">
                    {formatIDR(satuanTotalPrice)}
                  </div>
                  <span className="text-[10px] text-zinc-500 block font-mono mt-1 font-semibold">Proses cetak kilat t-shirt 1-3 hari kerja.</span>
                </div>

                <button
                  onClick={handleOrderSatuan}
                  className="w-full bg-black hover:bg-blue-650 text-white font-mono text-xs font-black py-4 border-2 border-black cursor-pointer rounded-none uppercase tracking-widest transition-colors block text-center"
                >
                  Pesan Satuan via WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab CONTENT: BRAND PACKAGE */}
        {activeTab === 'brand_package' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LHS: Inputs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Brand T-shirt type */}
              <div>
                <label className="block text-xs font-mono text-black uppercase tracking-widest mb-3 font-bold">
                  Pilih Varian Bahan Brand Package (Combed 24s)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {BRAND_PACKAGES.map((pack) => (
                    <button
                      key={pack.id}
                      onClick={() => {
                        setSelectedPackageType(pack.id);
                        // reset to a standard tier if it conflicts
                        if (pack.id === 'boxy' && ![5,7,12,15,20,24].includes(selectedPcsTier)) {
                          setSelectedPcsTier(12);
                        }
                      }}
                      className={`py-3 px-2 text-center border-2 transition-all rounded-none ${
                        selectedPackageType === pack.id
                          ? 'border-black bg-black text-white'
                          : 'border-black bg-white text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="font-display font-black text-xs md:text-sm uppercase tracking-wider">
                        {pack.id === 'regular' ? 'Regular' : pack.id === 'oversize' ? 'Oversized' : 'Boxy'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Package Quantity Tier Selection */}
              <div>
                <label className="block text-xs font-mono text-black uppercase tracking-widest mb-3 font-bold font-black">
                  Pilih Kuantitas Paket (Pcs)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {currentPackType.tiers.map((tier) => (
                    <button
                      key={tier.pcs}
                      onClick={() => setSelectedPcsTier(tier.pcs)}
                      className={`py-3 px-1 border-2 transition-all flex flex-col items-center justify-center rounded-none ${
                        selectedPcsTier === tier.pcs
                          ? 'border-black bg-blue-50 text-black'
                          : 'border-black bg-white text-zinc-650 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="font-mono text-base font-black">{tier.pcs}</span>
                      <span className="text-[9px] font-mono uppercase text-zinc-505 font-bold">Pcs</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upgrade Area Sablon */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-mono text-black uppercase tracking-widest font-bold">
                    Upgrade Area Sablon (Opsional)
                  </label>
                  <span className="text-[10px] text-zinc-600 bg-zinc-50 px-2 py-0.5 border border-black font-mono font-bold">
                    Paket dasar: Full A3 + A5 Sisi
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {UPGRADE_OPTIONS.map((opt) => {
                    const active = activeUpgrades.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleToggleUpgrade(opt.id)}
                        className={`p-3 border-2 text-left flex items-start justify-between transition-all rounded-none ${
                          active
                            ? 'border-black bg-blue-50 text-black'
                            : 'border-black bg-white text-zinc-650 hover:bg-zinc-50'
                        }`}
                      >
                        <div>
                          <span className="text-xs md:text-sm font-display font-black block text-black uppercase">{opt.label}</span>
                          <span className="text-[10px] text-zinc-605 font-mono block mt-1 font-bold">
                            +{formatIDR(opt.additionalCost)} / pcs
                          </span>
                        </div>
                        <div className={`w-4 h-4 rounded-none border-2 border-black mt-0.5 flex items-center justify-center transition-all ${
                          active ? 'bg-blue-600 text-white' : 'bg-white shadow-inner'
                        }`}>
                          {active && (
                            <div className="w-1.5 h-1.5 bg-white"></div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RHS: Summary Brand Package */}
            <div className="lg:col-span-5 bg-blue-50/30 border-2 border-black rounded-none p-6 relative overflow-hidden flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-mono text-black uppercase border-b-2 border-black pb-3 mb-4 font-black tracking-widest">
                  Package Details
                </h4>

                <div className="space-y-3.5 text-xs md:text-sm font-sans mb-6">
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-700">Paket Terpilih</span>
                    <span className="text-black font-display font-black uppercase tracking-tight">{currentPackType.name.replace('Brand Package ', '')}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-700">Total Kuantitas</span>
                    <span className="text-black font-mono font-bold">{selectedPcsTier} Pcs</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-700">Harga Dasar Paket</span>
                    <span className="text-black font-mono font-bold">{formatIDR(currentTierObj.price)}</span>
                  </div>

                  {activeUpgrades.length > 0 && (
                    <div className="border-t border-black pt-2 space-y-2">
                      <span className="text-xs text-zinc-500 font-mono uppercase block font-bold">Surcharge Upgrade:</span>
                      {activeUpgrades.map((id) => {
                        const originalOpt = UPGRADE_OPTIONS.find((u) => u.id === id);
                        if (!originalOpt) return null;
                        return (
                          <div key={id} className="flex justify-between text-xs font-mono text-black font-bold">
                            <span>• {originalOpt.label}</span>
                            <span>+{formatIDR(originalOpt.additionalCost * selectedPcsTier)}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="border-t border-black my-2 pt-2 flex justify-between font-mono font-bold">
                    <span className="text-zinc-700">Rata-rata / pcs</span>
                    <span className="text-blue-600 font-black">
                      {formatIDR(Math.round(brandPackageTotalPrice / selectedPcsTier))}
                    </span>
                  </div>
                </div>

                {/* Bullets free items */}
                <div className="bg-white p-3 border-2 border-black text-[11px] text-zinc-805 space-y-1.5 font-sans mb-6 rounded-none">
                  <p className="font-display font-black text-xs text-black mb-1 flex items-center gap-1 uppercase tracking-tight">
                    <span className="w-1.5 h-1.5 bg-blue-600"></span>
                    Sudah Termasuk (Gratis):
                  </p>
                  <div className="font-semibold">✓ Cetak Sisi Depan & Belakang</div>
                  <div className="font-semibold">✓ Label Leher Custom Sablon</div>
                  <div className="font-semibold">✓ Ziplock Packaging Premium</div>
                  <div className="font-semibold">✓ Sesi Foto Hasil Jadi (Katalog)</div>
                </div>
              </div>

              <div>
                <div className="border-t-2 border-black pt-4 mb-4">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase block mb-1 font-bold">Total Harga Paket</span>
                  <div className="text-2xl md:text-3xl font-mono font-black text-black tracking-tight">
                    {formatIDR(brandPackageTotalPrice)}
                  </div>
                  <span className="text-[10px] text-zinc-500 block font-mono mt-1 font-semibold">Gratis biaya film & setting desain.</span>
                </div>

                <button
                  onClick={handleOrderBrandPackage}
                  className="w-full bg-black hover:bg-blue-650 text-white font-mono text-xs font-black py-4 border-2 border-black cursor-pointer rounded-none uppercase tracking-widest transition-colors block text-center"
                >
                  Klaim Paket via WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
