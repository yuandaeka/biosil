import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ProductViewer from './components/ProductViewer';
import LimbahScanner from './components/LimbahScanner';
import FloatingDock from './components/FloatingDock'; 
import { ArrowRight, Trees, Recycle, ShieldCheck, MessageCircle, Mail, Leaf, Droplets, Hammer, PenTool, Armchair, Monitor, Check } from 'lucide-react';

// --- ANIMATION VARIANTS ---
const springTransition = { type: "spring", stiffness: 120, damping: 12 };

const popUp = {
  hidden: { opacity: 0, y: 60, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: springTransition }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const responsiveHover = {
  rest: { scale: 1, y: 0, boxShadow: "0 10px 20px -10px rgba(0,0,0,0.1)" },
  hover: { 
    scale: 1.05, 
    y: -10, 
    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
    transition: { type: "spring", stiffness: 300, damping: 15 }
  }
};

function App() {
  const [lang, setLang] = useState('id');
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const bgParallax = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  // --- DATABASE BAHASA ---
  const content = {
    id: {
      hero: {
        badge: "Indonesia Emas 2045",
        title1: "BioSil", title2: "Alternatif Pengganti Kayu.",
        subtitle: "Mengubah limbah cangkang telur & sekam padi menjadi material komposit premium sekuat kayu. Solusi elegan untuk ekonomi sirkular.",
        btn1: "Lihat Produk 3D", btn2: "Pelajari Riset"
      },
      story: {
        title: "Mengapa Harus BioSil?",
        cards: [
          { icon: Trees, color: "red", title: "Darurat Hutan", desc: "Hutan Sumatera kritis. Hentikan penebangan sekarang sebelum terlambat." },
          { icon: Recycle, color: "green", title: "Limbah Jadi Berkah", desc: "Jutaan ton cangkang telur terbuang. Kami mengubahnya menjadi material bernilai tinggi." },
          { icon: Hammer, color: "blue", title: "Kekuatan Premium", desc: "Teruji lab: Lebih padat, tahan air, dan anti rayap dibanding kayu komersial biasa." }
        ]
      },
      catalog: {
        title: "Produk Komersialisasi",
        subtitle: "Katalog Inovasi BioSil",
        items: [
          { name: "Bio-Pencil Artisan", desc: "Alat tulis premium. Tanpa menebang satu pohon pun.", price: "Rp 15.000", icon: PenTool, img: "https://images.unsplash.com/photo-1517646331032-9e8563c523a1?q=80&w=800&auto=format&fit=crop" },
          { name: "Neo-Desk Surface", desc: "Meja kerja tahan gores dengan tekstur batu alam.", price: "Rp 1.200.000", icon: Monitor, img: "https://images.unsplash.com/photo-1519643381401-22c77e60520e?q=80&w=800&auto=format&fit=crop" },
          { name: "Accent Chair", desc: "Kursi desain ergonomis. Bukti kemewahan limbah.", price: "Rp 2.500.000", icon: Armchair, img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=800&auto=format&fit=crop" },
        ],
        spotlight: {
            title: "The BioSil Signature Chair.",
            headline: "Lebih Kuat dari Kayu. Lebih Baik untuk Bumi.",
            desc: "Kursi ini bukan sekadar tempat duduk, melainkan pernyataan sikap. Dibuat dari ribuan cangkang telur yang dipadatkan dengan teknologi nano-komposit. Menghasilkan furnitur yang tidak hanya estetik, tapi juga menyelamatkan hutan kita.",
            points: ["Kepadatan 3x Kayu Jati Muda", "Tahan Air & Cuaca Ekstrem", "100% Bebas Serat Pohon"]
        }
      },
      // --- UPDATE TERJEMAHAN IMPACT ---
      impact: { 
        title: "Misi Penyelamatan Hutan",
        desc: "Setiap produk BioSil yang Anda gunakan adalah kontribusi nyata untuk menjaga paru-paru dunia tetap bernapas.",
        t1: "Pohon Diselamatkan", 
        t2: "Limbah Terolah", 
        t3: "Standar SNI 01" 
      },
      scan: {
        title: "Punya Limbah? Jadikan Uang.",
        desc: "Gunakan AI canggih kami untuk quality control instan sebelum menjual limbahmu.",
        steps: ["Foto Limbah", "Analisis AI", "Dapat Penawaran"]
      },
      contact: {
        title: "Siap Berkolaborasi?",
        desc: "Daripada bingung limbah cangkang telur & sekam padi menumpuk jadi sampah bau, mending jadikan cuan! Kami siap membeli limbah Anda dengan harga wajar.",
        card1: { title: "Layanan Mitra & Penjualan", btn: "Chat WhatsApp", link: "https://wa.me/6281234567890" },
        card2: { title: "Investor & Kerjasama", btn: "Kirim Email", link: "mailto:biosil.id@gmail.com" }
      },
      footer: "Menuju Indonesia Emas 2045"
    },
    en: {
      hero: {
        badge: "🌱 Indonesia's Top Talent Innovation",
        title1: "BioSil", title2: "The Wood Alternative.",
        subtitle: "Transforming eggshell & rice husk waste into premium wood-strength composite. An elegant solution for circular economy.",
        btn1: "View 3D Product", btn2: "Read Research"
      },
      story: {
        title: "Why Choose BioSil?",
        cards: [
          { icon: Trees, color: "red", title: "Forest Emergency", desc: "Sumatran forests are critical. Stop logging now before it's too late." },
          { icon: Recycle, color: "green", title: "Waste to Value", desc: "Millions of tons of eggshells wasted. We turn them into high-value material." },
          { icon: Hammer, color: "blue", title: "Premium Strength", desc: "Lab tested: Denser, waterproof, and termite-resistant compared to common commercial wood." }
        ]
      },
      catalog: {
        title: "Commercialization Products",
        subtitle: "BioSil Innovation Catalog",
        items: [
          { name: "Bio-Pencil Artisan", desc: "Premium stationery. Not a single tree cut.", price: "$1.50", icon: PenTool, img: "https://images.unsplash.com/photo-1517646331032-9e8563c523a1?q=80&w=800&auto=format&fit=crop" },
          { name: "Neo-Desk Surface", desc: "Scratch-resistant desk with natural stone texture.", price: "$120.00", icon: Monitor, img: "https://images.unsplash.com/photo-1519643381401-22c77e60520e?q=80&w=800&auto=format&fit=crop" },
          { name: "Accent Chair", desc: "Ergonomic design chair. Proof of waste luxury.", price: "$250.00", icon: Armchair, img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=800&auto=format&fit=crop" },
        ],
        spotlight: {
            title: "The BioSil Signature Chair.",
            headline: "Stronger Than Wood. Better for Earth.",
            desc: "This chair is not just a seat, it's a statement. Made from thousands of eggshells compacted with nano-composite technology. Creating furniture that is not only aesthetic but also saves our forests.",
            points: ["3x Denser than Young Teak", "Water & Extreme Weather Resistant", "100% Tree Fiber Free"]
        }
      },
      // --- UPDATE TERJEMAHAN IMPACT ---
      impact: { 
        title: "Forest Rescue Mission",
        desc: "Every BioSil product you use is a real contribution to keeping the world's lungs breathing.",
        t1: "Trees Saved", 
        t2: "Waste Recycled", 
        t3: "SNI 01 Standard" 
      },
      scan: {
        title: "Have Waste? Monetize It.",
        desc: "Use our advanced AI for instant quality control before selling your waste.",
        steps: ["Photo Waste", "AI Analysis", "Get Offer"]
      },
      contact: {
        title: "Ready to Collaborate?",
        desc: "Instead of letting eggshells & rice husks pile up as smelly waste, turn them into profit! We are ready to buy your waste at a fair price.",
        card1: { title: "Partner Services & Sales", btn: "Chat WhatsApp", link: "https://wa.me/6281234567890" },
        card2: { title: "Investors & Partnership", btn: "Send Email", link: "mailto:biosil.id@gmail.com" }
      },
      footer: "Towards Golden Indonesia 2045"
    }
  };

  const t = lang === 'id' ? content.id : content.en;

  const SectionHeader = ({ title, subtitle, light = false }) => (
    <motion.div 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: false, margin: "-100px" }} 
      variants={popUp} 
      className="text-center mb-16 relative z-10"
    >
      {subtitle && <h4 className={`font-bold tracking-[0.2em] uppercase text-sm mb-3 ${light ? 'text-green-300' : 'text-biosil-primary'}`}>{subtitle}</h4>}
      <h2 className={`text-4xl md:text-5xl font-black ${light ? 'text-white' : 'text-biosil-dark'}`}>{title}</h2>
      <div className={`h-1 w-24 mx-auto mt-6 rounded-full ${light ? 'bg-white' : 'bg-biosil-primary'}`}></div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-biosil-bg font-sans text-biosil-dark scroll-smooth overflow-x-hidden selection:bg-biosil-primary selection:text-white pb-20">
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-biosil-primary to-green-500 origin-left z-[60]" style={{ scaleX }} />
      <Navbar lang={lang} setLang={setLang} />
      <FloatingDock />

      {/* --- HERO SECTION --- */}
      <section id="home" ref={targetRef} className="relative pt-32 pb-20 px-6 min-h-screen flex items-center overflow-hidden rounded-b-[4rem] shadow-2xl z-20 bg-biosil-dark">
        <motion.div style={{ y: bgParallax }} className="absolute inset-0 z-0 opacity-50">
          <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" alt="Green Architecture" className="w-full h-full object-cover filter brightness-75 scale-110"/>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-br from-biosil-dark via-biosil-dark/80 to-transparent z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: false }} variants={staggerContainer} className="text-white">
            <motion.div variants={popUp} className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-green-300 px-5 py-2 rounded-full text-xs font-bold mb-6 tracking-widest uppercase">
              {t.hero.badge}
            </motion.div>
            <motion.h1 variants={popUp} className="text-6xl md:text-8xl font-black leading-none mb-6 drop-shadow-lg">
              {t.hero.title1}<span className="text-green-500">.</span> <br/>
              <span className="text-3xl md:text-5xl font-medium text-white/80">{t.hero.title2}</span>
            </motion.h1>
            <motion.p variants={popUp} className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-lg border-l-4 border-green-500 pl-6">
              {t.hero.subtitle}
            </motion.p>
            <motion.div variants={popUp} className="flex flex-wrap gap-4">
              <a href="#product-catalog" className="group bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-green-900/50 transition transform hover:scale-105 flex items-center gap-2">
                {t.hero.btn1} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition"/>
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false }} transition={{ duration: 1.2, type: "spring" }} className="relative hidden lg:block h-[500px]">
             <div className="absolute -inset-10 bg-green-500/20 rounded-full blur-[100px]"></div>
             <ProductViewer lang={lang} />
          </motion.div>
        </div>
      </section>

      {/* --- IMPACT STATS (HUTAN) --- */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center py-24 overflow-hidden bg-biosil-dark">
         
         <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop" 
                alt="Forest" 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60"></div>
         </div>
         
         <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popUp} 
            className="text-center text-white mb-20"
          >
              {/* MENGGUNAKAN VARIABEL t.impact.title AGAR BISA DITRANSLATE */}
              <h3 className="text-4xl md:text-5xl font-black mb-6 drop-shadow-lg leading-tight">{t.impact.title}</h3>
              <p className="max-w-3xl mx-auto text-lg md:text-xl opacity-90 leading-relaxed font-light">
                {t.impact.desc}
              </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center"
          >
            {[t.impact.t1, t.impact.t2, t.impact.t3].map((text, i) => (
                <motion.div key={i} variants={popUp} initial="rest" whileHover="hover" animate="rest" variants={responsiveHover}
                    className="p-12 rounded-[3rem] border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl group cursor-default relative overflow-hidden"
                >
                    <div className="relative z-10">
                      <h3 className="text-7xl md:text-8xl font-black mb-4 text-white drop-shadow-2xl tracking-tight">
                          {i===0 ? "1.2T" : i===1 ? "500kg" : "SNI"}
                      </h3>
                      <div className="h-1 w-20 mx-auto bg-green-400 rounded-full mb-4"></div>
                      <p className="font-bold text-white uppercase tracking-[0.2em] text-sm">{text}</p>
                    </div>
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- STORY SECTION --- */}
      <section id="story" className="py-32 px-6 relative bg-gradient-to-b from-biosil-bg to-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title={t.story.title} subtitle="The Story" />
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {t.story.cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div 
                  key={index}
                  variants={popUp} 
                  initial="rest" whileHover="hover" animate="rest" variants={responsiveHover}
                  className="bg-white p-10 rounded-[2.5rem] border border-gray-100/50 shadow-xl transition-all duration-300 relative z-10"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg ${index===0 ? 'bg-gradient-to-br from-red-500 to-red-700' : index===1 ? 'bg-gradient-to-br from-green-500 to-green-700' : 'bg-gradient-to-br from-blue-500 to-blue-700'}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-biosil-dark">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{card.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* --- COMMERCIAL CATALOG --- */}
      <section id="product-catalog" className="py-32 px-6 relative overflow-hidden bg-biosil-dark">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2a2a2a] via-[#3d2b1f] to-[#2a2a2a]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader title={t.catalog.title} subtitle={t.catalog.subtitle} light={true} />
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24"
          >
             {t.catalog.items.map((item, i) => (
                <motion.div 
                    key={i}
                    variants={popUp}
                    whileHover={{ y: -15, scale: 1.03 }}
                    className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all"
                >
                    <div className="h-72 overflow-hidden relative">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-2" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-1">{item.name}</h3>
                                <p className="text-white/70 text-sm">{item.desc}</p>
                            </div>
                            <div className="bg-biosil-primary text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                                {item.price}
                            </div>
                        </div>
                    </div>
                </motion.div>
             ))}
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popUp}
            className="bg-gradient-to-r from-biosil-primary to-[#70654f] rounded-[3rem] p-8 md:p-16 text-white shadow-3xl relative overflow-hidden"
          >
              <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10 mix-blend-overlay"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                  <motion.div whileHover={{ scale: 1.05, rotate: -2 }} className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
                      <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop" alt="BioSil Signature Chair" className="w-full h-[500px] object-cover"/>
                      <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                          BioSil Signature Material
                      </div>
                  </motion.div>

                  <div>
                      <h4 className="text-green-300 font-bold tracking-widest uppercase mb-4">{t.catalog.spotlight.title}</h4>
                      <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{t.catalog.spotlight.headline}</h3>
                      <p className="text-white/80 text-lg leading-relaxed mb-8">
                          {t.catalog.spotlight.desc}
                      </p>
                      <ul className="space-y-4">
                          {t.catalog.spotlight.points.map((point, i) => (
                              <li key={i} className="flex items-center gap-3 font-bold">
                                  <div className="bg-green-400 text-biosil-dark p-1 rounded-full"><Check className="w-5 h-5"/></div>
                                  {point}
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
          </motion.div>
        </div>
      </section>

      {/* --- AI SCANNER SECTION --- */}
      <section id="scanner" className="py-32 px-6 relative bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={staggerContainer}>
              <motion.div variants={popUp} className="inline-flex items-center gap-2 bg-biosil-primary/10 text-biosil-primary px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Droplets className="w-4 h-4"/> AI Powered Technology
              </motion.div>
              <motion.h2 variants={popUp} className="text-5xl font-black mb-6 text-biosil-dark leading-tight">{t.scan.title}</motion.h2>
              <motion.p variants={popUp} className="text-gray-600 mb-12 text-xl leading-relaxed">{t.scan.desc}</motion.p>
              
              <motion.div variants={staggerContainer} className="flex gap-4">
                 {t.scan.steps.map((step, i) => (
                     <motion.div variants={popUp} key={i} className="flex-1 bg-white p-4 rounded-2xl shadow-sm text-center border border-gray-100 hover:border-biosil-primary transition">
                         <div className="font-bold text-biosil-primary text-xl mb-1">0{i+1}</div>
                         <div className="text-xs font-bold text-gray-500">{step}</div>
                     </motion.div>
                 ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, rotate: 10, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: -2, scale: 1, transition: { duration: 1, type: "spring" } }}
              viewport={{ once: false, margin: "-100px" }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="relative perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-biosil-primary to-green-400 blur-3xl opacity-20 rounded-[3rem]"></div>
              <div className="bg-white p-4 rounded-[3rem] shadow-2xl border border-gray-100 relative z-10">
                 <LimbahScanner lang={lang} />
              </div>
            </motion.div>
        </div>
      </section>

      {/* --- CONTACT & ORDER SECTION --- */}
      <section id="contact" className="py-32 px-6 bg-biosil-bg relative">
        <SectionHeader title={t.contact.title} subtitle="Contact Us" />
        
        <motion.p 
          initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popUp}
          className="text-center max-w-2xl mx-auto mb-16 text-lg text-biosil-primary font-medium italic bg-white/50 p-6 rounded-2xl border border-biosil-primary/10"
        >
          "{t.contact.desc}"
        </motion.p>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: false, margin: "-100px" }} variants={staggerContainer}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10"
        >
          <motion.a 
            variants={popUp} whileHover="hover" initial="rest" animate="rest" variants={responsiveHover}
            href={t.contact.card1.link} target="_blank" rel="noopener noreferrer"
            className="bg-white p-12 rounded-[2.5rem] shadow-lg border border-transparent hover:border-green-500 group text-center transition-all duration-300"
          >
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition">
              <MessageCircle className="w-10 h-10 text-green-600"/>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-biosil-dark">{t.contact.card1.title}</h3>
            <div className="inline-flex items-center justify-center w-full bg-green-500 text-white font-bold py-4 px-8 rounded-full group-hover:bg-green-600 transition shadow-lg shadow-green-500/30">
              {t.contact.card1.btn} <ArrowRight className="ml-2 w-5 h-5"/>
            </div>
          </motion.a>

          <motion.a 
             variants={popUp} whileHover="hover" initial="rest" animate="rest" variants={responsiveHover}
             href={t.contact.card2.link}
             className="bg-white p-12 rounded-[2.5rem] shadow-lg border border-transparent hover:border-blue-500 group text-center transition-all duration-300"
          >
             <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition">
              <Mail className="w-10 h-10 text-blue-600"/>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-biosil-dark">{t.contact.card2.title}</h3>
            <div className="inline-flex items-center justify-center w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-full group-hover:bg-blue-700 transition shadow-lg shadow-blue-600/30">
              {t.contact.card2.btn} <ArrowRight className="ml-2 w-5 h-5"/>
            </div>
          </motion.a>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-biosil-dark text-biosil-bg py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/biosil.png" alt="BioSil Logo" className="h-10 w-auto object-contain brightness-0 invert" />
            <span className="text-2xl font-bold tracking-tighter text-white">BioSil.</span>
          </div>
          
          <div className="text-center md:text-right">
             <p className="text-sm opacity-60">© 2026 BioSil Innovation Team. UMS.</p>
             <p className="text-[10px] opacity-40 tracking-widest uppercase mt-1 font-bold">{t.footer}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;