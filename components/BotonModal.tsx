'use client';

import { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody } from 'flowbite-react';
import { HiOutlineExclamationCircle } from 'react-icons/hi2';

export default function BotonModal() {
    const [openModal, setOpenModal] = useState<boolean>(false);

    return (
        <div className="flex flex-col items-center gap-4 p-4 border border-slate-700 rounded-xl bg-slate-800/50 w-80">
            <h3 className="text-lg font-semibold text-slate-300">Modal de Confirmación</h3>

            <Button
                color="white"
                onClick={() => setOpenModal(true)}
                className="w-full font-bold active:scale-95 transition-all"
            >
                Abrir Modal
            </Button>

            <Modal
                    show={openModal}
                    size="md"
                    popup
                    onClose={() => setOpenModal(false)}
                    theme={{
                        content: {
                            inner: "relative flex max-h-[90dvh] flex-col rounded-lg bg-slate-800 shadow",
                        },
                    }}
                    
                > 
                <ModalBody>
                    <div className="text-center">
                        <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-slate-400" />
                        <h3 className="mb-5 text-lg font-normal text-slate-500 dark:text-slate-400">
                            ¿Estás segura de que quieres continuar con esta acción?
                        </h3>
                        <div className="flex justify-center gap-4">
                            <Button color="white" onClick={() => setOpenModal(false)}>
                                Sí, continuar
                            </Button>
                            <Button color="gray" onClick={() => setOpenModal(false)}>
                                Cancelar
                            </Button>
                        </div>
                    </div>
                
                </ModalBody>
            </Modal>
        </div>
    );
}