'use client';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
import { RegistrationFormData } from '@/types/registro';

interface ModalDetalleRegistroProps {
  isOpen: boolean;
  onClose: () => void;
  formData: RegistrationFormData;
}

export default function ModalDetalleRegistro({ isOpen, onClose, formData }: ModalDetalleRegistroProps) {
  return (
    <Modal isOpen={isOpen} toggle={onClose} centered contentClassName="border-0">
      <div style={{ backgroundColor: '#0f172a', borderRadius: '0.5rem' }}>
        <ModalHeader
          toggle={onClose}
          style={{ backgroundColor: '#0f172a', color: '#6ee7b7', borderBottom: '1px solid #1e293b' }}
          close={
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.25rem' }}
            >
              ×
            </button>
          }
        >
          Registro Guardado
        </ModalHeader>
        <ModalBody style={{ color: '#e2e8f0' }}>
          <p><strong style={{ color: '#6ee7b7' }}>Nombre:</strong> {formData.firstName}</p>
          <p><strong style={{ color: '#6ee7b7' }}>Apellido:</strong> {formData.lastName}</p>
          <p><strong style={{ color: '#6ee7b7' }}>Email:</strong> {formData.email}</p>
          <p><strong style={{ color: '#6ee7b7' }}>Contraseña:</strong> {'•'.repeat(formData.password.length)}</p>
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
          <Button onClick={onClose} style={{ backgroundColor: '#475569', borderColor: '#475569' }}>
            Cerrar
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
}