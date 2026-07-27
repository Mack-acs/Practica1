export interface RegistrationFormData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    age: number;
    isMale: boolean;
    role: string;
    acceptsNotifications: boolean;
    notes: string;
    registrationDate: string;
}

export interface FormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    age?: string;
    role?: string;
    registrationDate?: string;
}

export interface RegistroGuardado extends RegistrationFormData {
    id: string;
}

export const initialFormData: RegistrationFormData = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    age: 0,
    isMale: true,
    role: '',
    acceptsNotifications: false,
    notes: '',
    registrationDate: '',
};