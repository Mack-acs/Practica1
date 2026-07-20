'use client';

import { useState } from 'react';
import {
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    FormFeedback,
} from 'reactstrap';

interface RegistrationFormData {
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

interface FormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    age?: string;
    role?: string;
    registrationDate?: string;
}

const initialFormData: RegistrationFormData = {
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

// --- Estilos reutilizables, tema oscuro + emerald ---
const cardStyle: React.CSSProperties = {
    backgroundColor: '#0f172a',
    border: '1px solid #1e293b',
    borderRadius: '1rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
    padding: '2rem',
};

const labelStyle: React.CSSProperties = {
    color: '#6ee7b7',
    fontWeight: 600,
    marginBottom: '0.4rem',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
};

const inputStyle: React.CSSProperties = {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    color: '#f1f5f9',
    borderRadius: '0.5rem',
    padding: '0.6rem 0.9rem',
};

const fieldGroupStyle: React.CSSProperties = { marginBottom: '1.5rem' };

const checkLabelStyle: React.CSSProperties = { color: '#e2e8f0' };

export default function FormularioRegistro() {
    const [formData, setFormData] = useState<RegistrationFormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleInputChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: name === 'age' ? Number(value) : value,
        }));
    };
    const handleTextOnlyChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;
        const filteredValue = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
        setFormData((previousData) => ({
        ...previousData,
        [name]: filteredValue,
        }));
    };

    const handleGenderChange = (isMale: boolean) => {
        setFormData((previousData) => ({ ...previousData, isMale }));
    };

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { checked } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            acceptsNotifications: checked,
        }));
    };

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'El nombre es obligatorio.';
        if (!formData.lastName.trim()) newErrors.lastName = 'El apellido es obligatorio.';
        if (!formData.email.trim()) {
            newErrors.email = 'El email es obligatorio.';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Ingresa un email válido.';
        }
        if (!formData.password.trim()) {
            newErrors.password = 'La contraseña es obligatoria.';
        } else if (formData.password.length < 4) {
            newErrors.password = 'Debe tener al menos 4 caracteres.';
        }
        if (!formData.age || formData.age <= 0) {
            newErrors.age = 'La edad debe ser mayor a 0.';
        } else if (formData.age > 120) {
            newErrors.age = 'Ingresa una edad válida.';
        }
        if (!formData.role) newErrors.role = 'Selecciona un rol.';
        if (!formData.registrationDate) newErrors.registrationDate = 'La fecha de registro es obligatoria.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const toggleModal = () => {
        if (!isModalOpen && !validateForm()) return;
        setIsModalOpen((previousState) => !previousState);
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setErrors({});
    };

    return (
        <>
            <div style={cardStyle}>

                <Form noValidate>
                    <FormGroup style={fieldGroupStyle}>
                        <Label for="firstName" style={labelStyle}>Nombre</Label>
                        <Input
                            id="firstName"
                            name="firstName"
                            type="text"
                            value={formData.firstName}
                            onChange={handleTextOnlyChange}
                            placeholder="Escribe tu nombre"
                            invalid={!!errors.firstName}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.firstName}</FormFeedback>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="lastName" style={labelStyle}>Apellido</Label>
                        <Input
                            id="lastName"
                            name="lastName"
                            type="text"
                            value={formData.lastName}
                            onChange={handleTextOnlyChange}
                            placeholder="Escribe tu apellido"
                            invalid={!!errors.lastName}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.lastName}</FormFeedback>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="email" style={labelStyle}>Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="correo@ejemplo.com"
                            invalid={!!errors.email}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.email}</FormFeedback>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="password" style={labelStyle}>Contraseña</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="••••••••"
                            invalid={!!errors.password}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.password}</FormFeedback>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="age" style={labelStyle}>Edad</Label>
                        <Input
                            id="age"
                            name="age"
                            type="number"
                            value={formData.age}
                            onChange={handleInputChange}
                            min={1}
                            max={120}
                            invalid={!!errors.age}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.age}</FormFeedback>
                    </FormGroup>

                    <FormGroup tag="fieldset" style={fieldGroupStyle}>
                        <legend style={{ ...labelStyle, fontSize: '0.95rem', border: 'none' }}>Género</legend>
                        <FormGroup check style={{ marginBottom: '0.25rem' }}>
                            <Input
                                name="gender"
                                type="radio"
                                checked={formData.isMale === true}
                                onChange={() => handleGenderChange(true)}
                            />
                            <Label check style={checkLabelStyle}>Masculino</Label>
                        </FormGroup>
                        <FormGroup check>
                            <Input
                                name="gender"
                                type="radio"
                                checked={formData.isMale === false}
                                onChange={() => handleGenderChange(false)}
                            />
                            <Label check style={checkLabelStyle}>Femenino</Label>
                        </FormGroup>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="role" style={labelStyle}>Rol</Label>
                        <Input
                            id="role"
                            name="role"
                            type="select"
                            value={formData.role}
                            onChange={handleInputChange}
                            invalid={!!errors.role}
                            className="registro-input"
                            style={inputStyle}
                        >
                            <option value="">Selecciona un rol</option>
                            <option value="admin">Administrador</option>
                            <option value="user">Usuario</option>
                            <option value="guest">Invitado</option>
                        </Input>
                        <FormFeedback>{errors.role}</FormFeedback>
                    </FormGroup>

                    <FormGroup check style={fieldGroupStyle}>
                        <Input
                            id="acceptsNotifications"
                            name="acceptsNotifications"
                            type="checkbox"
                            checked={formData.acceptsNotifications}
                            onChange={handleCheckboxChange}
                        />
                        <Label check for="acceptsNotifications" style={checkLabelStyle}>
                            Acepto recibir notificaciones
                        </Label>
                    </FormGroup>

                    <FormGroup style={fieldGroupStyle}>
                        <Label for="notes" style={labelStyle}>Notas</Label>
                        <Input
                            id="notes"
                            name="notes"
                            type="textarea"
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder="Escribe alguna nota adicional"
                            rows={3}
                            className="registro-input"
                            style={inputStyle}
                        />
                    </FormGroup>

                    <FormGroup style={{ marginBottom: '2rem' }}>
                        <Label for="registrationDate" style={labelStyle}>Fecha de Registro</Label>
                        <Input
                            id="registrationDate"
                            name="registrationDate"
                            type="date"
                            value={formData.registrationDate}
                            onChange={handleInputChange}
                            invalid={!!errors.registrationDate}
                            className="registro-input"
                            style={inputStyle}
                        />
                        <FormFeedback>{errors.registrationDate}</FormFeedback>
                    </FormGroup>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <Button
                            onClick={toggleModal}
                            style={{
                                backgroundColor: '#10b981',
                                borderColor: '#10b981',
                                fontWeight: 600,
                                padding: '0.6rem 1.75rem',
                                borderRadius: '0.5rem',
                            }}
                        >
                            Mostrar
                        </Button>
                        <Button
                            onClick={handleReset}
                            style={{
                                backgroundColor: '#475569',
                                borderColor: '#475569',
                                fontWeight: 600,
                                padding: '0.6rem 1.75rem',
                                borderRadius: '0.5rem',
                            }}
                        >
                            Reiniciar
                        </Button>
                    </div>
                </Form>
            </div>
            <style jsx global>{`
            .registro-input::placeholder {
                color: #64748b;
                opacity: 1;
            }
            .registro-input:focus {
                border-color: #10b981 !important;
                box-shadow: 0 0 0 0.2rem rgba(16, 185, 129, 0.25) !important;
                background-color: #1e293b !important;
                color: #f1f5f9 !important;
            }
        `}</style>

            <Modal isOpen={isModalOpen} toggle={toggleModal} centered contentClassName="border-0">
                <div style={{ backgroundColor: '#0f172a', borderRadius: '0.5rem' }}>
                    <ModalHeader
                        toggle={toggleModal}
                        style={{ backgroundColor: '#0f172a', color: '#6ee7b7', borderBottom: '1px solid #1e293b' }}
                        close={
                            <button
                                onClick={toggleModal}
                                style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.25rem' }}
                            >
                                ×
                            </button>
                        }
                    >
                        Información Registrada
                    </ModalHeader>
                    <ModalBody style={{ color: '#e2e8f0' }}>
                        <p><strong style={{ color: '#6ee7b7' }}>Nombre:</strong> {formData.firstName}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Apellido:</strong> {formData.lastName}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Email:</strong> {formData.email}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Contraseña:</strong> {formData.password}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Edad:</strong> {formData.age}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Género:</strong> {formData.isMale ? 'Masculino' : 'Femenino'}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Rol:</strong> {formData.role}</p>
                        <p>
                            <strong style={{ color: '#6ee7b7' }}>Acepta notificaciones:</strong>{' '}
                            {formData.acceptsNotifications ? 'Sí' : 'No'}
                        </p>
                        <p><strong style={{ color: '#6ee7b7' }}>Notas:</strong> {formData.notes || 'Ninguna'}</p>
                        <p><strong style={{ color: '#6ee7b7' }}>Fecha de registro:</strong> {formData.registrationDate}</p>
                    </ModalBody>
                    <ModalFooter style={{ backgroundColor: '#0f172a', borderTop: '1px solid #1e293b' }}>
                        <Button
                            onClick={toggleModal}
                            style={{ backgroundColor: '#475569', borderColor: '#475569' }}
                        >
                            Cerrar
                        </Button>
                    </ModalFooter>
                </div>
            </Modal>
        </>
    );
}