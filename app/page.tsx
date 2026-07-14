'use client';

import { useState } from 'react';
import Contador from '@/components/Contador';
import CambiadorImg from '@/components/CambiadorImg';
// 1. Importamos tu nuevo componente hijo
import BotonToast from '@/components/BotonToast';
import { Alert } from 'flowbite-react';

export default function Home() {
  const [fondo, setFondo] = useState<string>('bg-slate-900');

  const alternarFondo = () => {
    setFondo(fondo === 'bg-slate-900' ? 'bg-zinc-950' : 'bg-slate-900');
  };

  return (
    <main className={`min-h-screen p-10 flex flex-col items-center justify-center gap-6 text-white transition-all duration-300 ${fondo}`}>

      <h1 className="text-4xl font-bold text-slate-400 mb-2">
        Práctica #3 - Librerías de UI
      </h1>

      {/* Bloque 2: El cambiador de imágenes */}
      <CambiadorImg />

      {/* Bloque 3: Tu nuevo componente del Toast con librería */}
      <BotonToast />

      {/* Bloque 4: El botón del fondo original */}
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