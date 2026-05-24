import React, { useState, useEffect } from 'react';
import { Menu, X, Shirt, MessageSquare, ShieldCheck } from 'lucide-react';
import { getWhatsAppLink } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Katalog', href: '#katalog' },
    { label: 'Pricelist', href: '#pricelist' },
    { label: 'Cara Order', href: '#cara-order' },
    { label: 'FAQ', href: '#faq' }
  ];

  const handleConsultation = () => {
    window.location.href = getWhatsAppLink('konsultasi_desain');
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white border-b-2 border-black py-3 shadow-sm'
          : 'bg-white/95 backdrop-blur-sm border-b border-zinc-200 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#beranda" className="flex items-center gap-2 group">
            <div className="bg-blue-600 text-white p-1.5 border-2 border-black font-black text-base md:text-lg italic transition-transform group-hover:scale-105">
              NC
            </div>
            <div>
              <span className="font-display font-black text-base md:text-lg text-black tracking-tighter uppercase block leading-none">
                NoiseCustom <span className="text-blue-600">Studio</span>
              </span>
              <span className="text-zinc-500 font-mono text-[9px] block font-bold tracking-widest uppercase mt-0.5">
                BANDUNG
              </span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-black hover:text-blue-600 text-xs font-bold transition-colors uppercase tracking-wider font-mono"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              onClick={handleConsultation}
              className="bg-black hover:bg-blue-600 text-white font-mono text-[10px] font-bold px-5 py-2.5 transition-colors uppercase tracking-widest cursor-pointer border-2 border-black"
            >
              Konsultasi Gratis
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-blue-600 p-2 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b-2 border-black p-6 absolute top-full left-0 w-full animate-fade-in space-y-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-black hover:text-blue-600 text-xs font-bold tracking-wider font-mono uppercase py-2 border-b border-zinc-200"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                handleConsultation();
              }}
              className="w-full bg-black hover:bg-blue-600 text-white font-mono text-xs font-bold py-3 px-4 transition-colors uppercase tracking-widest text-center border-2 border-black"
            >
              Konsultasi Gratis
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
