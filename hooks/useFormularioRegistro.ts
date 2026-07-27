'use client';
import { useState } from 'react';
import {
    RegistrationFormData,
    FormErrors,
    RegistroGuardado,
    initialFormData,
} from '@/types/registro';
import { validateField, validateForm, getToday } from '@/utils/validacionesRegistro';

export function useFormularioRegistro() {
    const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [registros, setRegistros] = useState<RegistroGuardado[]>([]);
    const [isDetalleModalOpen, setIsDetalleModalOpen] = useState<boolean>(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
    const [registroEditando, setRegistroEditando] = useState<RegistroGuardado | null>(null);

    const today = getToday();

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: name === 'age' ? Number(value.replace(/[^0-9]/g, '')) || 0 : value,
        }));
        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: validateField(name, value),
        }));
        setTouched((previousTouched) => ({ ...previousTouched, [name]: true }));
    };

    const handleGenderChange = (isMale: boolean) => {
        setFormData((previousData) => ({ ...previousData, isMale }));
    };

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { checked } = event.target;
        setFormData((previousData) => ({ ...previousData, acceptsNotifications: checked }));
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setErrors({});
        setTouched({});
    };

    const handleGuardar = () => {
        const newErrors = validateForm(formData);
        setErrors(newErrors);
        setTouched({
            firstName: true,
            lastName: true,
            email: true,
            password: true,
            age: true,
            role: true,
            registrationDate: true,
        });

        if (Object.keys(newErrors).length > 0) return;

        const nuevoRegistro: RegistroGuardado = { ...formData, id: crypto.randomUUID() };
        setRegistros((previosRegistros) => [...previosRegistros, nuevoRegistro]);
        setIsDetalleModalOpen(true);
    };

    const cerrarModalDetalle = () => {
        setIsDetalleModalOpen(false);
        handleReset();
    };

    const eliminarRegistro = (id: string) => {
        setRegistros((previosRegistros) => previosRegistros.filter((registro) => registro.id !== id));
    };

    const abrirEdicion = (registro: RegistroGuardado) => {
        setRegistroEditando(registro);
        setIsEditModalOpen(true);
    };

    const cerrarEdicion = () => {
        setIsEditModalOpen(false);
        setRegistroEditando(null);
    };

    const guardarEdicion = (registroActualizado: RegistroGuardado) => {
        setRegistros((previosRegistros) =>
            previosRegistros.map((registro) =>
                registro.id === registroActualizado.id ? registroActualizado : registro
            )
        );
        cerrarEdicion();
    };

    return {
        formData,
        errors,
        touched,
        today,
        registros,
        isDetalleModalOpen,
        isEditModalOpen,
        registroEditando,
        handleInputChange,
        handleGenderChange,
        handleCheckboxChange,
        handleReset,
        handleGuardar,
        cerrarModalDetalle,
        eliminarRegistro,
        abrirEdicion,
        cerrarEdicion,
        guardarEdicion,
    };
}