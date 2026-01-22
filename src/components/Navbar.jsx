import React from 'react';
import { Leaf, Globe } from 'lucide-react';

export default function Navbar({ lang, setLang }) {
  // Dictionary sederhana untuk navbar
  const txt = {
    id: { nav1: "Beranda", nav2: "Latar Belakang", nav3: "Produk 3D", nav4: "Mitra Limbah", btn: "Hubungi Kami" },
    en: { nav1: "Home", nav2: "The Story", nav3: "3D Product", nav4: "Waste Partner", btn: "Contact Us" }
  };

  const t = lang === 'id' ? txt.id : txt.en;

  return (
    <nav className="fixed w-full z-50 bg-biosil-bg/90 backdrop-blur-md border-b border-biosil-accent/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            
            {/* =========== BAGIAN YANG DIUBAH (START) =========== */}
            {/* Mengganti ikon kotak hijau & Leaf dengan gambar biosil.png */}
            <img 
              src="/biosil.png" 
              alt="BioSil Logo" 
              className="h-10 w-auto object-contain" 
            />
            {/* =========== BAGIAN YANG DIUBAH (END) =========== */}

            <span className="text-2xl font-bold text-biosil-primary tracking-tighter">BioSil.</span>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center space-x-8 text-biosil-dark font-medium text-sm">
            <a href="#home" className="hover:text-biosil-primary transition">{t.nav1}</a>
            <a href="#story" className="hover:text-biosil-primary transition">{t.nav2}</a>
            <a href="#product" className="hover:text-biosil-primary transition">{t.nav3}</a>
            <a href="#scanner" className="hover:text-biosil-primary transition">{t.nav4}</a>
            
            {/* Language Toggle Button */}
            <button 
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="flex items-center gap-2 px-3 py-1 rounded-full border border-biosil-accent/30 hover:bg-biosil-accent/10 transition"
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase text-xs font-bold">{lang}</span>
            </button>

            <a href="#contact" className="bg-biosil-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition shadow-lg shadow-biosil-primary/30 text-xs tracking-wide">
              {t.btn}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}