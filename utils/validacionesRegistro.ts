import { RegistrationFormData, FormErrors } from '@/types/registro';

const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const getToday = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const validateField = (name: string, value: string): string => {
    const today = getToday();
    switch (name) {
        case 'firstName':
        case 'lastName':
            if (!value.trim()) return 'Este campo es obligatorio.';
            if (!nameRegex.test(value)) return 'Este campo solo acepta letras.';
            return '';

        case 'email':
            if (!value.trim()) return 'El email es obligatorio.';
            if (!emailRegex.test(value)) return 'Este campo debe tener formato de correo (ej: nombre@dominio.com).';
            return '';

        case 'age': {
            if (!value) return 'La edad es obligatoria.';
            if (!/^\d+$/.test(value)) return 'Este campo solo acepta números.';
            const ageNumber = Number(value);
            if (ageNumber <= 0) return 'La edad debe ser mayor a 0.';
            if (ageNumber > 100) return 'La edad no puede ser mayor a 100.';
            return '';
        }

        case 'registrationDate':
            if (!value) return 'La fecha de registro es obligatoria.';
            if (value < today) return 'Este campo no acepta fechas anteriores a hoy.';
            return '';

        default:
            return '';
    }
};

export const validateForm = (formData: RegistrationFormData): FormErrors => {
    const today = getToday();
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
        newErrors.firstName = 'El nombre es obligatorio.';
    } else if (!nameRegex.test(formData.firstName)) {
        newErrors.firstName = 'El nombre solo debe contener letras.';
    }

    if (!formData.lastName.trim()) {
        newErrors.lastName = 'El apellido es obligatorio.';
    } else if (!nameRegex.test(formData.lastName)) {
        newErrors.lastName = 'El apellido solo debe contener letras.';
    }

    if (!formData.email.trim()) {
        newErrors.email = 'El email es obligatorio.';
    } else if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Ingresa un email válido.';
    }

    if (!formData.age || formData.age <= 0) {
        newErrors.age = 'La edad debe ser mayor a 0.';
    } else if (formData.age > 100) {
        newErrors.age = 'La edad no puede ser mayor a 100.';
    }

    if (!formData.role) {
        newErrors.role = 'Selecciona un rol.';
    }

    if (!formData.registrationDate) {
        newErrors.registrationDate = 'La fecha de registro es obligatoria.';
    } else if (formData.registrationDate < today) {
        newErrors.registrationDate = 'La fecha no puede ser anterior a hoy.';
    }

    return newErrors;
};