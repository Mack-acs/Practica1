'use client';

interface BotonFondoProps {
    fondo: string;
    alternarFondo: () => void;
}

export default function BotonFondo({ fondo, alternarFondo }: BotonFondoProps) {
    return (
        <div className="flex flex-col items-center gap-2 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
            <h3 className="text-lg font-semibold text-slate-300">Ambiente del Sitio</h3>
            <p className="text-sm text-slate-400">Fondo actual: {fondo}</p>
            <button
                onClick={alternarFondo}
                className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 active:scale-95 text-slate-950 font-bold rounded-lg transition-all"
            >
                Cambiar Fondo General
            </button>
        </div>
    );
}