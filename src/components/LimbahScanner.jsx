import { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Upload, Scan, XCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Terima prop 'lang'
const LimbahScanner = ({ lang = 'id' }) => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  // Dictionary Bahasa UI
  const t = {
    id: {
      badge: "AI Quality Check",
      title: "Cek Kualitas Limbah",
      desc: "Upload foto limbahmu (Cangkang Telur / Sekam Padi) untuk analisis instan.",
      drag: "Klik atau tarik foto ke sini",
      btn: "Cek Kelayakan Limbah",
      analyzing: "Menganalisis...",
      clean: "✅ Siap Olah",
      dirty: "⚠️ Perlu Dicuci",
      price: "Estimasi Harga Beli",
      status: "Status Pembersihan"
    },
    en: {
      badge: "AI Quality Check",
      title: "Check Waste Quality",
      desc: "Upload your waste photo (Eggshell / Rice Husk) for instant analysis.",
      drag: "Click or drag photo here",
      btn: "Check Waste Feasibility",
      analyzing: "Analyzing...",
      clean: "✅ Ready to Process",
      dirty: "⚠️ Needs Cleaning",
      price: "Estimated Purchase Price",
      status: "Cleaning Status"
    }
  };

  const txt = lang === 'id' ? t.id : t.en;

  // Reset hasil kalau ganti bahasa biar ga bingung
  useEffect(() => {
    setResult(null);
    setError(null);
  }, [lang]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setError(null);
      setResult(null);
      const reader = new FileReader();
      reader.onloadend = () => setImage({ file, preview: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const resetScanner = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  const analyzeLimbah = async () => {
    if (!image) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const base64Data = image.preview.split(',')[1];
      const imagePart = {
        inlineData: { data: base64Data, mimeType: image.file.type },
      };

      // --- LOGIKA PROMPT DINAMIS ---
      let promptConfig = "";
      
      if (lang === 'id') {
        promptConfig = `
          Bahasa Output: INDONESIA.
          Format Uang: Rupiah (Rp).
          Analisis: Kalimat deskriptif singkat dalam bahasa Indonesia.
          Jenis: "Cangkang Telur" / "Sekam Padi".
          Kondisi: "Bersih" / "Kotor".
        `;
      } else {
        promptConfig = `
          Output Language: ENGLISH.
          Currency Format: Indonesian Rupiah (IDR/Rp) because this is for Indonesian market.
          Analisis: Short descriptive sentence in English.
          Jenis: "Eggshell" / "Rice Husk".
          Kondisi: "Clean" / "Dirty".
        `;
      }

      const prompt = `
        Act as a BioSil Biomass Quality Control Expert. Analyze this image.
        ${promptConfig}
        
        Mandatory JSON Output Format (No Markdown):
        { 
          "jenis": "String", 
          "kondisi": "String", 
          "perlu_pembersihan": boolean, 
          "skor_kelayakan": number (0-100), 
          "analisis": "String", 
          "estimasi_harga": "String (e.g. Rp 15.000 - Rp 20.000 / kg)" 
        }

        Pricing Logic (Standard):
        - Eggshell Dirty: Rp 15k-17k, Clean: Rp 18k-20k
        - Rice Husk Wet/Dirty: Rp 10k-25k, Clean/Dry: Rp 26k-50k
        - Unknown/Bad: Rp 0
      `;

      const result = await model.generateContent([prompt, imagePart]);
      const text = result.response.text();
      const cleanText = text.replace(/```json|```/g, '').trim();
      
      try {
        const jsonResult = JSON.parse(cleanText);
        setResult(jsonResult);
      } catch (e) {
        console.error("JSON Error:", text);
        setError(lang === 'id' ? "Gagal membaca hasil." : "Failed to parse result.");
      }

    } catch (error) {
      console.error(error);
      setError(lang === 'id' ? "Gagal koneksi AI." : "AI Connection Failed.");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "bg-green-100 text-green-800 border-green-200";
    if (score >= 50) return "bg-yellow-100 text-yellow-800 border-yellow-200";
    return "bg-red-100 text-red-800 border-red-200";
  };

  return (
    <div className="h-full flex flex-col relative">
      {/* Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 bg-biosil-primary/10 text-biosil-primary px-3 py-1 rounded-full text-sm font-bold mb-3">
            <Scan className="w-4 h-4" /> {txt.badge}
        </div>
        <h3 className="text-2xl font-bold text-biosil-dark">{txt.title}</h3>
        <p className="text-biosil-secondary text-sm mt-1">{txt.desc}</p>
      </div>

      {/* --- BAGIAN UPLOAD (FIXED CORNERS) --- */}
      {/* Solusi: Padding p-4 memisahkan border luar dari gambar. Gambar punya rounded-xl sendiri. */}
      <div className="relative w-full h-64 bg-gray-50 border-2 border-dashed border-biosil-accent/40 rounded-[2rem] p-4 overflow-hidden group hover:bg-biosil-bg/30 transition-colors">
        
        {!image && (
             <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" />
        )}

        {image ? (
          <div className="w-full h-full relative flex items-center justify-center">
             <button onClick={resetScanner} className="absolute top-2 right-2 z-30 bg-white/90 p-2 rounded-full text-red-500 hover:bg-red-100 transition shadow-sm border border-gray-100">
                <Trash2 className="w-4 h-4"/>
             </button>

             {/* GAMBAR: Diberi rounded-xl dan shadow agar terlihat rapi di tengah */}
             <img src={image.preview} alt="Preview" className="max-w-full max-h-full object-contain rounded-xl shadow-sm border border-black/5" />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center pointer-events-none rounded-xl border border-transparent">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition duration-300">
               <Upload className="h-8 w-8 text-biosil-primary" />
            </div>
            <p className="text-biosil-dark font-bold text-sm">{txt.drag}</p>
            <p className="text-biosil-secondary text-xs mt-1">JPG, PNG (Max 5MB)</p>
          </div>
        )}
      </div>
      
      {/* Action Button */}
      <div className="mt-6">
        <AnimatePresence>
            {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-3 text-red-500 text-sm font-medium flex items-center gap-2 bg-red-50 p-3 rounded-lg">
                    <XCircle className="w-4 h-4"/> {error}
                </motion.div>
            )}
        </AnimatePresence>

        <button onClick={analyzeLimbah} disabled={!image || loading} 
            className="w-full bg-biosil-primary text-white py-4 rounded-xl font-bold hover:bg-biosil-primary/90 transition shadow-lg shadow-biosil-primary/20 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
        >
            {loading ? (
                <>
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   {txt.analyzing}
                </>
            ) : (
                <>
                   <Scan className="w-5 h-5" /> {txt.btn}
                </>
            )}
        </button>
      </div>

      {/* Result Area */}
      <AnimatePresence>
      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-white p-6 rounded-[1.5rem] border border-biosil-accent/20 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-biosil-primary to-biosil-secondary"></div>
          
          <div className="flex justify-between items-start mb-4">
            <div>
                <h4 className="font-extrabold text-xl text-biosil-dark capitalize">{result.jenis}</h4>
                <div className="flex gap-2 mt-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${result.kondisi.toLowerCase().includes('kotor') || result.kondisi.toLowerCase().includes('dirty') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {result.kondisi}
                    </span>
                </div>
            </div>
            <div className={`px-3 py-2 rounded-xl text-sm font-bold border flex flex-col items-center justify-center ${getScoreColor(result.skor_kelayakan)}`}>
              <span className="text-xs uppercase opacity-70">Score</span>
              <span className="text-xl">{result.skor_kelayakan}</span>
            </div>
          </div>
          
          <p className="text-sm text-biosil-secondary leading-relaxed mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100 italic">
            "{result.analisis}"
          </p>
          
          <div className="space-y-3">
             <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-biosil-dark">{txt.status}</span>
                <span className={`text-sm font-bold ${result.perlu_pembersihan ? 'text-orange-500' : 'text-green-600'}`}>
                    {result.perlu_pembersihan ? txt.dirty : txt.clean}
                </span>
             </div>
             
             <div className="pt-3 border-t border-dashed border-gray-200">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-biosil-primary">{txt.price}</span>
                    <span className="font-mono text-lg font-black text-biosil-primary">{result.estimasi_harga}</span>
                </div>
             </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default LimbahScanner;