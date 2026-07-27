'use client';
import Titulo from '../components/Titulo';
import Parrafo from '../components/Parrafo';
import Imagen from '../components/Imagen';

import { useState } from 'react';
import Contador from '@/components/Contador';
import CambiadorImg from '@/components/CambiadorImg';
import BotonToast from '@/components/BotonToast';
import BotonFondo from '@/components/BotonFondo';
import { Alert } from 'flowbite-react';
import BotonModal from '@/components/BotonModal';
import MiCarousel from '@/components/MiCarousel';
import TablaTecnologias from '@/components/TablaTecnologia';
import FormularioRegistro from '@/components/FormularioRegistro';
import BotonConsultarUsuario from '@/components/BotonConsultarUsuario';

export default function Home() {
  const [fondo, setFondo] = useState<string>('bg-slate-900');

  const alternarFondo = () => {
    setFondo(fondo === 'bg-slate-900' ? 'bg-zinc-950' : 'bg-slate-900');
  };

  return (
    <main className={`min-h-screen p-10 flex flex-col items-center justify-center gap-6 text-white transition-all duration-300 ${fondo}`}>

      {/* --- PRÁCTICA 1 --- */}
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
        estilosExtra="border-4 border-emerald-500 shadow-lg mb-4"
      />

      <hr className="w-full max-w-md border-slate-700 my-2" />

      {/* --- PRÁCTICA 2 --- */}

      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica #2
      </h1>

      <Contador />
      <CambiadorImg />
      <BotonFondo fondo={fondo} alternarFondo={alternarFondo} />

      <hr className="w-full max-w-md border-slate-700 my-2" />

      {/* --- PRÁCTICA 3 --- */}

      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica #3
      </h1>

      <BotonToast />
      <BotonModal />
      <MiCarousel />

      <hr className="w-full max-w-md border-slate-700 my-2" />

      {/* --- PRÁCTICA 4 --- */}

      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica #4
      </h1>

      <TablaTecnologias />

      <hr className="w-full max-w-md border-slate-700 my-2" />

      {/* --- PRÁCTICA 5, 6 y 7 --- */}

      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica 5, 6 y 7
      </h1>
      <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center">
        Fomulario Tipos de Campos
      </h3>

      <div className="w-full max-w-5xl">
        <FormularioRegistro />
      </div>
      <hr className="w-full max-w-md border-slate-700 my-2" />

      {/* --- PRÁCTICA 8 --- */}

      <h1 className="text-3xl font-bold text-slate-400 mb-2">
        Práctica #8
      </h1>
      <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center">
        Consumo de API con Fetch
      </h3>

      <div className="w-full max-w-lg">
        <BotonConsultarUsuario />
      </div>
    </main>
  );
}