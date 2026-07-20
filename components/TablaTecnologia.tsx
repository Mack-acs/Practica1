'use client';

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faDatabase, faLayerGroup } from '@fortawesome/free-solid-svg-icons';
import {
  faReact,
  faJs,
  faNodeJs,
  faPython,
  faLaravel,
  faPhp,
  faDocker,
  faGitAlt,
  faGithub,
  faBootstrap,
  faHtml5,
  faCss3,
  faMicrosoft,
} from '@fortawesome/free-brands-svg-icons';
import tecnologiasData from '@/data/tecnologias.json';

interface Tecnologia {
  id: number;
  nombre: string;
  descripcion: string;
  icono: string;
  imagen: string;
}

const iconos: Record<string, IconDefinition> = {
  react: faReact,
  nextjs: faLayerGroup,
  typescript: faLayerGroup,
  javascript: faJs,
  nodejs: faNodeJs,
  python: faPython,
  django: faLayerGroup,
  laravel: faLaravel,
  php: faPhp,
  mysql: faDatabase,
  postgresql: faDatabase,
  mongodb: faDatabase,
  docker: faDocker,
  git: faGitAlt,
  github: faGithub,
  tailwind: faLayerGroup,
  bootstrap: faBootstrap,
  html5: faHtml5,
  css3: faCss3,
  csharp: faMicrosoft,
};

export default function TablaTecnologias() {
  const [modalAbierto, setModalAbierto] = useState<boolean>(false);
  const [seleccionado, setSeleccionado] = useState<Tecnologia | null>(null);

  const tecnologias = tecnologiasData as Tecnologia[];

  const abrirModal = (tecnologia: Tecnologia) => {
    setSeleccionado(tecnologia);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setSeleccionado(null);
  };

  return (
    <div className="w-full max-w-4xl">
      <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center">
        Catálogo de Tecnologías
      </h3>

      {/* --- TABLA NATIVA CON TAILWIND --- */}
      <div className="border border-slate-700 rounded-xl overflow-x-auto bg-slate-800/40 shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="bg-emerald-500/10 text-emerald-400 text-xs uppercase tracking-wider px-6 py-4 border-b-2 border-emerald-500/30">#</th>
              <th className="bg-emerald-500/10 text-emerald-400 text-xs uppercase tracking-wider px-6 py-4 border-b-2 border-emerald-500/30">Nombre</th>
              <th className="bg-emerald-500/10 text-emerald-400 text-xs uppercase tracking-wider px-6 py-4 border-b-2 border-emerald-500/30">Descripción</th>
              <th className="bg-emerald-500/10 text-emerald-400 text-xs uppercase tracking-wider px-6 py-4 border-b-2 border-emerald-500/30">Icono</th>
              <th className="bg-emerald-500/10 text-emerald-400 text-xs uppercase tracking-wider px-6 py-4 border-b-2 border-emerald-500/30">Acción</th>
            </tr>
          </thead>
          <tbody>
            {tecnologias.map((tecnologia, i) => (
              <tr key={tecnologia.id} className="border-b border-slate-700/50 hover:bg-emerald-500/10 transition-colors">
                <td className="px-6 py-4 align-middle">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/15 text-emerald-400 text-sm font-bold">
                    {i + 1}
                  </span>
                </td>
                <td className="px-6 py-4 align-middle text-white font-semibold whitespace-nowrap">
                  {tecnologia.nombre}
                </td>
                <td className="px-6 py-4 align-middle text-slate-300 text-sm">
                  {tecnologia.descripcion}
                </td>
                <td className="px-6 py-4 align-middle">
                  <FontAwesomeIcon icon={iconos[tecnologia.icono]} className="text-emerald-400 text-xl" />
                </td>
                <td className="px-6 py-4 align-middle">
                  {/* BOTÓN NATIVO NATIVO */}
                  <button 
                    onClick={() => abrirModal(tecnologia)}
                    className="bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-all shadow-md"
                  >
                    Ver imagen
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MODAL NATIVO CON TAILWIND --- */}
      {modalAbierto && seleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          {/* Contenedor del Modal */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden relative">
            
            {/* Cabecera del Modal */}
            <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-800/50">
              <h4 className="text-lg font-bold text-white">
                {seleccionado.nombre}
              </h4>
              <button 
                onClick={cerrarModal} 
                className="text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg p-1.5 transition-colors"
              >
                {/* Ícono SVG nativo para la "X" */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>

            {/* Cuerpo del Modal */}
            <div className="p-6 text-center flex flex-col items-center">
              <div className="bg-white/5 p-4 rounded-xl mb-4 w-full flex justify-center">
                <img
                  src={seleccionado.imagen}
                  alt={seleccionado.nombre}
                  className="max-h-32 object-contain"
                />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {seleccionado.descripcion}
              </p>
            </div>
            
            {/* Pie del Modal (Opcional, botón de cerrar abajo) */}
            <div className="p-4 border-t border-slate-800 flex justify-end">
              <button 
                onClick={cerrarModal}
                className="bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}