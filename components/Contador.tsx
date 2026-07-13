'use client'; // Lleva 'use client' porque este bloque interactúa con el usuario

import { useState } from 'react'; //Se extrae desde react 

export default function Contador() {
    const [contador, setContador] = useState<number>(0);

    return (
        <div className="flex flex-col items-center gap-2 p-4 border border-slate-700 rounded-xl bg-slate-800/50">
            <h2 className="text-2xl font-bold text-emerald-400">
                Contador: {contador}
            </h2>
            <button
                onClick={() => setContador(contador + 1)}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-lg transition-all active:scale-95"
            >
                Aumentar
            </button>
        </div>
    );
}