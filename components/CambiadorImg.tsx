'use client';

import { useState } from 'react';

export default function CambiadorImg() {
    // Estado booleano: true muestra la foto A, false muestra la foto B
    const [mostrarPrimera, setMostrarPrimera] = useState<boolean>(true);

    // links de las imágenes
    const fotoA = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400"; // Imagen 1
    const fotoB = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400"; // Imagen 2

    return (
        <div className="flex flex-col items-center gap-4 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
            <h3 className="text-lg font-semibold text-slate-300">Interactuar con Imagen</h3>

            {/* Renderizado condicional: si mostrarPrimera es true usa fotoA, si no usa fotoB */}
            <img
                src={mostrarPrimera ? fotoA : fotoB}
                alt="Imagen dinámica"
                className="w-full h-48 object-cover rounded-lg border border-slate-600 transition-all duration-300"
            />

            <button
                onClick={() => setMostrarPrimera(!mostrarPrimera)} // El signo ! invierte el valor (de true a false y viceversa) 
                className="w-full py-2 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold rounded-lg transition-all"
            >
                Cambiar Imagen
            </button>
        </div>
    );
}