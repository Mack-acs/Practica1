'use client';

import { useState } from 'react';
import { Button, Toast } from 'flowbite-react';
import { HiInformationCircle, HiX } from 'react-icons/hi'; // Agregamos el icono de cerrar "HiX"


export default function BotonToast() {
    const [showToast, setShowToast] = useState<boolean>(false);

    return (
        <div className="flex flex-col items-center gap-4 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
            <h3 className="text-lg font-semibold text-slate-300">Notificaciones</h3>

            <Button
                color="info"
                onClick={() => setShowToast(!showToast)}
                className="w-full font-bold active:scale-95 transition-all"
            >
                {showToast ? 'Ocultar Notificación' : 'Mostrar Toast Azul'}
            </Button>

            {showToast && (
                <div className="fixed bottom-5 right-5 z-50 animate-fade-in">
                    <Toast>
                        <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-500 dark:bg-cyan-900 dark:text-cyan-300">
                            <HiInformationCircle className="h-5 w-5" />
                        </div>

                        <div className="ml-3 text-sm font-normal text-slate-700 dark:text-slate-300">
                            ¡Éxito! Toast de la Práctica 3 activo.
                        </div>

                        {/* Creamos nuestro propio botón de cerrar manual que nunca va a fallar */}
                        <button
                            onClick={() => setShowToast(false)}
                            className="ml-auto -mx-1.5 -my-1.5 bg-transparent text-slate-400 hover:text-slate-900 rounded-lg p-1.5 hover:bg-slate-100 inline-flex h-8 w-8 dark:hover:text-white dark:hover:bg-slate-700 transition-colors"
                            aria-label="Close"
                        >
                            <HiX className="h-5 w-5" />
                        </button>
                    </Toast>
                </div>
            )}
        </div>
    );
}