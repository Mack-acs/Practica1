'use client';

import { useState } from 'react';
import Contador from '@/components/Contador';
import CambiadorImg from '@/components/CambiadorImg';

export default function Home() {
  // El estado del fondo vive en el padre (page.tsx)
  const [fondo, setFondo] = useState<string>('bg-slate-900');

  const alternarFondo = () => {
    setFondo(fondo === 'bg-slate-900' ? 'bg-zinc-950' : 'bg-slate-900');
  };

  return (
    // El contenedor principal cambia de color dinámicamente aquí
    <main className={`min-h-screen p-10 flex flex-col items-center justify-center gap-6 text-white transition-all duration-300 ${fondo}`}>

      <h1 className="text-4xl font-bold text-slate-400 mb-2">
        Práctica #2 - UseState
      </h1>

      {/* Bloque 1: El contador */}
      <Contador />

      {/* Bloque 2: El cambiador de imágenes */}
      <CambiadorImg />

      {/* Bloque 3: El botón del fondo (diseño directo aquí para evitar fallas porque afecta a toda la página ) */}
      <div className="flex flex-col items-center gap-2 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
        <h3 className="text-lg font-semibold text-slate-300">Ambiente del Sitio</h3>
        <button
          onClick={alternarFondo}
          className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 font-bold rounded-lg transition-all"
        >
          Cambiar Fondo General
        </button>
      </div>

    </main>
  );
}