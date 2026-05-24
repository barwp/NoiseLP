import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative overflow-hidden bg-white border-b-4 border-black">
      {/* Decorative clean grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 bg-black text-white px-4 py-1.5 border-2 border-black text-xs font-mono font-bold uppercase tracking-widest mb-3 rounded-none">
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
            FAQ Paling Sering Ditanyakan
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-black mb-4 uppercase">
            Masih Ada Pertanyaan?
          </h2>
          <p className="text-sm md:text-base text-zinc-650 max-w-lg mx-auto font-medium">
            Temukan jawaban cepat seputar proses custom kaos satuan, paket clothing brand, file desain, dan pengiriman kami.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white border-2 border-black rounded-none overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-display font-black text-sm md:text-base text-black hover:bg-zinc-50 transition-colors focus:outline-none"
                >
                  <span className="flex-1 uppercase tracking-tight">{item.question}</span>
                  <div
                    className={`w-8 h-8 rounded-none border-2 border-black flex items-center justify-center transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 bg-blue-600 text-white' : 'bg-white text-black'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated collapse content based on height */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[500px] border-t-2 border-black' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 py-5 text-sm md:text-base text-zinc-800 leading-relaxed font-sans font-medium bg-blue-50/20">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
