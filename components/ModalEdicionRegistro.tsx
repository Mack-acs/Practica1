'use client';
import { useEffect, useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, Form } from 'reactstrap';
import { RegistroGuardado, FormErrors } from '@/types/registro';
import { validateField, validateForm, getToday } from '@/utils/validacionesRegistro';
import CamposFormularioRegistro from './CamposFormularioRegistro';

interface ModalEdicionRegistroProps {
  isOpen: boolean;
  registro: RegistroGuardado | null;
  onClose: () => void;
  onGuardar: (registroActualizado: RegistroGuardado) => void;
}

export default function ModalEdicionRegistro({
  isOpen,
  registro,
  onClose,
  onGuardar,
}: ModalEdicionRegistroProps) {
  const [formData, setFormData] = useState<RegistroGuardado | null>(registro);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const today = getToday();

  useEffect(() => {
    setFormData(registro);
    setErrors({});
    setTouched({});
  }, [registro]);

  if (!formData) return null;

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((previousData) =>
      previousData
        ? { ...previousData, [name]: name === 'age' ? Number(value.replace(/[^0-9]/g, '')) || 0 : value }
        : previousData
    );
    setErrors((previousErrors) => ({ ...previousErrors, [name]: validateField(name, value) }));
    setTouched((previousTouched) => ({ ...previousTouched, [name]: true }));
  };

  const handleGenderChange = (isMale: boolean) => {
    setFormData((previousData) => (previousData ? { ...previousData, isMale } : previousData));
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;
    setFormData((previousData) =>
      previousData ? { ...previousData, acceptsNotifications: checked } : previousData
    );
  };

  const handleGuardar = () => {
    if (!formData) return;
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
    onGuardar(formData);
  };

  return (
    <Modal isOpen={isOpen} toggle={onClose} centered size="lg" contentClassName="border-0">
      <div style={{ backgroundColor: '#0f172a', borderRadius: '0.5rem' }}>
        <ModalHeader
          toggle={onClose}
          style={{ backgroundColor: '#0f172a', color: '#6ee7b7', borderBottom: '1px solid #1e293b' }}
        >
          Editar Registro
        </ModalHeader>
        <ModalBody style={{ color: '#e2e8f0' }}>
          <Form noValidate>
            <CamposFormularioRegistro
              formData={formData}
              errors={errors}
              touched={touched}
              today={today}
              onChange={handleInputChange}
              onGenderChange={handleGenderChange}
              onCheckboxChange={handleCheckboxChange}
              idPrefix="edit-"
            />
          </Form>
        </ModalBody>
        <ModalFooter style={{ backgroundColor: '#0f172a', borderTop: '1px solid #1e293b' }}>
          <Button onClick={onClose} style={{ backgroundColor: '#475569', borderColor: '#475569' }}>
            Cancelar
          </Button>
          <Button onClick={handleGuardar} style={{ backgroundColor: '#10b981', borderColor: '#10b981' }}>
            Guardar Cambios
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
}