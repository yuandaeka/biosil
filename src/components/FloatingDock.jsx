import React from 'react';
import { Home, Box, Scan, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingDock() {
  const icons = [
    { icon: Home, href: "#home", label: "Home" },
    { icon: Box, href: "#product-catalog", label: "Produk" },
    { icon: Scan, href: "#scanner", label: "Scan AI" },
    { icon: Phone, href: "#contact", label: "Kontak" },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        className="flex items-center gap-2 bg-biosil-dark/80 backdrop-blur-xl px-4 py-3 rounded-full shadow-2xl border border-white/10 ring-1 ring-white/20"
      >
        {icons.map((Item, i) => (
          <a key={i} href={Item.href} className="p-3 rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 group relative">
            <Item.icon className="w-5 h-5" />
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
              {Item.label}
            </span>
          </a>
        ))}
      </motion.div>
    </div>
  );
}