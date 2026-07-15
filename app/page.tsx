'use client';
import Titulo from '../components/Titulo';
import Parrafo from '../components/Parrafo';
import Imagen from '../components/Imagen';

import { useState } from 'react';
import Contador from '@/components/Contador';
import CambiadorImg from '@/components/CambiadorImg';

export default function Home() {
  const [fondo, setFondo] = useState<string>('bg-slate-900');

  const alternarFondo = () => {
    setFondo(fondo === 'bg-slate-900' ? 'bg-zinc-950' : 'bg-slate-900');
  };

  return (
    <main className={`min-h-screen p-10 flex flex-col items-center justify-center gap-6 text-white transition-all duration-300 ${fondo}`}>

      {/* ---  PRÁCTICA #1 --- */}
      <Titulo
        texto="Componentes Dinámicos"
        color="text-emerald-400"
        tamaño="text-5xl"
        fuente="font-bold"
      />

      <Parrafo
        texto="Este es un componente dinámico. El diseño lo recibe por Props."
        color="text-slate-300"
        tamaño="text-xl"
        fuente="font-sans"
      />

      <Imagen
        url="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600"
        textoAlternativo="Código en pantalla"
        ancho="w-96"
        estilosExtra="border-4 border-emerald-500 shadow-lg mb-6"
      />

      <hr className="w-full max-w-md border-slate-700 my-4" />


      {/* --- PRÁCTICA #2 --- */}
      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica #2 - UseState
      </h1>

      {/* Bloque 1: El contador */}
      <Contador />

      {/* Bloque 2: El cambiador de imágenes */}
      <CambiadorImg />

      {/* Bloque 3: El botón del fondo */}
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