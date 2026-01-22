import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';

function DummyModel(props) {
  return (
    <mesh {...props}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#985629" roughness={0.5} />
    </mesh>
  );
}

// TERIMA PROP 'lang' DISINI
export default function ProductViewer({ lang = 'id' }) {
  
  // LOGIKA BAHASA
  const text = lang === 'id' 
    ? "🖱️ Klik & Tahan untuk Putar 360° (Mode Dummy)" 
    : "🖱️ Click & Hold to Rotate 360° (Dummy Mode)";

  return (
    <div className="h-[500px] w-full bg-gradient-to-b from-biosil-accent/10 to-transparent rounded-[2rem] overflow-hidden shadow-inner border border-biosil-accent/20 relative group">
      
      {/* Label Bahasa Berubah Sesuai State */}
      <div className="absolute top-6 left-6 z-10 bg-white/60 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold text-biosil-dark border border-white/50 shadow-sm transition-all group-hover:scale-105">
        {text}
      </div>

      <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.4, blur: 2 }}>
            <DummyModel />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate enableZoom={false} />
      </Canvas>
    </div>
  );
}