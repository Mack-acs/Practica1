'use client';

import { useState } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const imagenes = [
    'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=800',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800',
];

export default function MiCarousel() {
    const [indice, setIndice] = useState<number>(0);

    const anterior = () => {
        setIndice(indice === 0 ? imagenes.length - 1 : indice - 1);
    };

    const siguiente = () => {
        setIndice(indice === imagenes.length - 1 ? 0 : indice + 1);
    };

    return (
        <div className="flex flex-col items-center gap-3 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
            <h3 className="text-lg font-semibold text-emerald-400">Galería de Imágenes</h3>

            <div className="relative h-56 w-full overflow-hidden rounded-lg">
                <img
                    src={imagenes[indice]}
                    alt={`Imagen ${indice + 1}`}
                    className="h-full w-full object-cover transition-all duration-300"
                />

                {/* Flecha izquierda */}
                <button
                    onClick={anterior}
                    className="absolute top-1/2 left-2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full bg-emerald-500/30 hover:bg-emerald-500/50 transition-colors"
                    aria-label="Anterior"
                >
                    <HiChevronLeft className="h-6 w-6 text-emerald-400" />
                </button>

                {/* Flecha derecha */}
                <button
                    onClick={siguiente}
                    className="absolute top-1/2 right-2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full bg-emerald-500/30 hover:bg-emerald-500/50 transition-colors"
                    aria-label="Siguiente"
                >
                    <HiChevronRight className="h-6 w-6 text-emerald-400" />
                </button>
            </div>

            {/* Indicadores (puntitos) */}
            <div className="flex gap-2">
                {imagenes.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndice(i)}
                        className={`h-2 w-2 rounded-full transition-colors ${i === indice ? 'bg-emerald-400' : 'bg-slate-600'
                            }`}
                        aria-label={`Ir a imagen ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}