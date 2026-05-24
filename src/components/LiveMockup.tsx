import React, { useState } from 'react';
import { Layers, Move, RefreshCw, Sparkles } from 'lucide-react';

interface LiveMockupProps {
  initialColor?: string;
  initialPrintSize?: 'a5' | 'a4' | 'a3' | 'a2';
}

export default function LiveMockup({ initialColor = '#09090b', initialPrintSize = 'a4' }: LiveMockupProps) {
  const [shirtColor, setShirtColor] = useState<string>(initialColor);
  const [printSize, setPrintSize] = useState<'a5' | 'a4' | 'a3' | 'a2'>(initialPrintSize);
  const [printPosition, setPrintPosition] = useState<'front' | 'back'>('front');
  const [logoStyle, setLogoStyle] = useState<'cyber' | 'minimal' | 'vintage'>('cyber');

  const colors = [
    { name: 'Jet Black', value: '#09090b', textClass: 'text-zinc-400' },
    { name: 'Off White', value: '#f4f4f5', textClass: 'text-zinc-900 border border-zinc-200' },
    { name: 'Cobalt Blue', value: '#1d4ed8', textClass: 'text-blue-200' },
    { name: 'Slate Gray', value: '#475569', textClass: 'text-slate-300' }
  ];

  // Map option to scale of the printable area box
  const printAreas = {
    a5: { width: 'w-16 h-20 md:w-20 md:h-24', label: 'A5 (15 x 21 cm)' },
    a4: { width: 'w-28 h-36 md:w-36 md:h-44', label: 'A4 (21 x 30 cm)' },
    a3: { width: 'w-40 h-52 md:w-48 md:h-64', label: 'A3 (30 x 42 cm)' },
    a2: { width: 'w-48 h-64 md:w-56 md:h-76', label: 'A2 (42 x 60 cm)' }
  };

  return (
    <div className="bg-white border-2 border-black p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden group">
      {/* Geometric grid design behind the elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
      
      <div>
        <div className="flex justify-between items-center mb-6 relative">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 bg-blue-600"></span>
            <span className="text-[10px] font-mono text-black tracking-widest uppercase font-black">2D INTERACTIVE MODEL</span>
          </div>
          <div className="flex bg-white border border-black p-1 rounded-none">
            <button
              onClick={() => setPrintPosition('front')}
              className={`px-3 py-1 text-xs font-bold font-mono transition-all uppercase rounded-none ${
                printPosition === 'front' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black'
              }`}
            >
              Front
            </button>
            <button
              onClick={() => setPrintPosition('back')}
              className={`px-3 py-1 text-xs font-bold font-mono transition-all uppercase rounded-none ${
                printPosition === 'back' ? 'bg-black text-white' : 'text-zinc-500 hover:text-black'
              }`}
            >
              Back
            </button>
          </div>
        </div>

        {/* Center Canvas */}
        <div className="relative flex justify-center items-center h-80 w-full mb-8 bg-blue-50/40 border-2 border-black overflow-hidden py-4 rounded-none">
          
          {/* T-Shirt Vector representation */}
          <div className="relative pointer-events-none transition-transform duration-500 group-hover:scale-[1.03]">
            <svg
              className="w-64 h-64 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)]"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2056/svg"
            >
              {/* Main T-Shirt shape */}
              <path
                d="M15 25C17 24 25 21 35 21C38 21 40 24 43 25C46 25 48 24 50 24C52 24 54 25 57 25C60 24 62 21 65 21C75 21 83 24 85 25C87.5 26.25 89.5 28.5 89.5 32.5C89.5 37 84 41 81.5 42C80.5 41 81 50 81 60C81 74.5 80 84.5 78.5 86.5C77 88.5 71.5 89 50 89C28.5 89 23 88.5 21.5 86.5C20 84.5 19 74.5 19 60C19 50 19.5 41 18.5 42C16 41 10.5 37 10.5 32.5C10.5 28.5 12.5 26.25 15 25Z"
                fill={shirtColor}
                stroke="#000000"
                strokeWidth="2"
                className="transition-colors duration-300"
              />
              {/* Sleeve Left Fold */}
              <path d="M10.5 32.5L18.5 42" stroke="#000000" strokeWidth="1" />
              {/* Sleeve Right Fold */}
              <path d="M89.5 32.5L81.5 42" stroke="#000000" strokeWidth="1" />
              {/* Neck Rib Collar styling */}
              <path
                d="M43 25C43 28 57 28 57 25"
                stroke="#000000"
                strokeWidth="2"
              />
              {/* Collar shadow curves */}
              <path d="M41 24.5C41 24.5 45 28.5 50 28.5C55 28.5 59 24.5 59 24.5" stroke="#000000" strokeWidth="1" />
              {/* Premium Boxy Hemlines */}
              <path d="M19 84.5H81" stroke="#000000" strokeWidth="1.5" />
            </svg>

            {/* Print Area Overlay Overlay (Absolute center over the SVG) */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-auto">
              <div
                className={`transition-all duration-300 transform -translate-y-2 border-2 border-dashed border-blue-600 bg-blue-600/10 flex flex-col items-center justify-center p-1 text-center select-none ${
                  printAreas[printSize].width
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-white bg-blue-600 px-1.5 py-0.5 rounded-none border border-black transform">
                  {printSize.toUpperCase()}
                </div>
                
                {/* Simulated Graphic Logo Content based on Style selection */}
                <div className="flex-1 flex items-center justify-center w-full px-1 overflow-hidden">
                  {logoStyle === 'cyber' && (
                    <div className="text-center text-[8px] md:text-[10px] font-mono font-black text-black tracking-tighter leading-none uppercase">
                      ⚡ NOISE
                      <div className="text-[6px] text-blue-600 font-bold">STREETWEAR</div>
                    </div>
                  )}
                  {logoStyle === 'minimal' && (
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 border-2 border-black flex items-center justify-center mb-0.5 bg-white">
                        <div className="w-1 h-1 bg-blue-600"></div>
                      </div>
                      <span className="text-[6px] md:text-[8px] font-mono font-bold tracking-widest text-black uppercase">NOISE</span>
                    </div>
                  )}
                  {logoStyle === 'vintage' && (
                    <div className="text-center leading-none">
                      <span className="text-[8px] md:text-[10px] font-black text-blue-600 uppercase italic font-sans block leading-none">CUSTOMS</span>
                      <span className="text-[5px] md:text-[6px] text-black font-semibold block uppercase">EST. 2026</span>
                    </div>
                  )}
                </div>

                <div className="hidden md:block text-[8px] font-mono text-black font-bold">
                  {printPosition === 'front' ? 'Front Area' : 'Back Area'}
                </div>
              </div>
            </div>
          </div>

          {/* Absolute labels on preview */}
          <div className="absolute bottom-3 left-4 text-[9px] text-zinc-650 font-mono font-bold uppercase">
            {shirtColor === '#f4f4f5' ? 'White Cotton' : 'Dark Fabric'} Combed 24s
          </div>
          <div className="absolute top-3 right-4 flex items-center gap-1.5 text-[10px] text-black font-mono font-bold bg-white px-2 py-0.5 border border-black">
            <Sparkles className="w-3 h-3 text-blue-600" />
            <span>PREVIEW</span>
          </div>
        </div>

        {/* Customizer Controls */}
        <div className="space-y-5">
          {/* Fabric Colors */}
          <div>
            <label className="block text-xs font-mono text-black font-bold uppercase tracking-wider mb-2">
              1. Warna Kain T-Shirt
            </label>
            <div className="flex gap-3">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setShirtColor(c.value)}
                  style={{ backgroundColor: c.value }}
                  className={`w-8 h-8 rounded-none relative transition-transform border-2 border-black hover:scale-105 ${
                    shirtColor === c.value
                      ? 'ring-2 ring-blue-600 ring-offset-2 scale-105'
                      : 'opacity-85'
                  }`}
                  aria-label={c.name}
                  title={c.name}
                >
                  {shirtColor === c.value && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`w-2 h-2 ${c.value === '#f4f4f5' ? 'bg-black' : 'bg-white'}`}></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Print Area Configurations */}
          <div>
            <label className="block text-xs font-mono text-black font-bold uppercase tracking-wider mb-2">
              2. Ukuran Bidang Sablon ({printSize.toUpperCase()})
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['a5', 'a4', 'a3', 'a2'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setPrintSize(size)}
                  className={`py-2 px-1 text-center font-mono text-xs uppercase font-extrabold transition-all rounded-none border-2 border-black ${
                    printSize === size
                      ? 'bg-blue-600 border-black text-white'
                      : 'bg-white border-black text-black hover:bg-zinc-100'
                  }`}
                >
                  {size.toUpperCase()}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-650 font-mono mt-2 flex items-center gap-1 font-bold">
              <Move className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Bidang: {printAreas[printSize].label}
            </p>
          </div>

          {/* Simulated logo style */}
          <div>
            <label className="block text-xs font-mono text-black font-bold uppercase tracking-wider mb-2">
              3. Gaya Contoh Grafis
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'cyber', label: 'Tech Bold' },
                { id: 'minimal', label: 'Geometric SB' },
                { id: 'vintage', label: 'Classic Retro' }
              ].map((style) => (
                <button
                  key={style.id}
                  onClick={() => setLogoStyle(style.id as any)}
                  className={`py-1.5 px-2 text-[10px] rounded-none border border-black font-display font-bold uppercase tracking-tight transition-all ${
                    logoStyle === style.id
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-zinc-100'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t-2 border-black flex items-center justify-between text-[10px] font-mono text-black font-bold">
        <span className="flex items-center gap-1.5 uppercase">
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          Double Sided OK
        </span>
        <span className="flex items-center gap-1 uppercase">
          <RefreshCw className="w-3 h-3 text-blue-600 animate-spin-slow" />
          Flat Vectors
        </span>
      </div>
    </div>
  );
}
