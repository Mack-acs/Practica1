'use client';
import { Form, Button } from 'reactstrap';
import { useFormularioRegistro } from '@/hooks/useFormularioRegistro';
import CamposFormularioRegistro from './CamposFormularioRegistro';
import ModalDetalleRegistro from './ModalDetalleRegistro';
import ModalEdicionRegistro from './ModalEdicionRegistro';
import TablaRegistrosFormulario from './TablaRegistroFormulario';

const cardStyle: React.CSSProperties = {
  backgroundColor: '#0f172a',
  border: '1px solid #1e293b',
  borderRadius: '1rem',
  boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  padding: '2rem',
};

export default function FormularioRegistro() {
  const {
    formData, errors, touched, today, registros,
    isDetalleModalOpen, isEditModalOpen, registroEditando,
    handleInputChange, handleGenderChange, handleCheckboxChange,
    handleReset, handleGuardar, cerrarModalDetalle,
    eliminarRegistro, abrirEdicion, cerrarEdicion, guardarEdicion,
  } = useFormularioRegistro();

  return (
    <>
      <div style={cardStyle}>
        <Form noValidate>
          <CamposFormularioRegistro
            formData={formData}
            errors={errors}
            touched={touched}
            today={today}
            onChange={handleInputChange}
            onGenderChange={handleGenderChange}
            onCheckboxChange={handleCheckboxChange}
          />

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button
              onClick={handleGuardar}
              style={{ backgroundColor: '#10b981', borderColor: '#10b981', fontWeight: 600, padding: '0.6rem 1.75rem', borderRadius: '0.5rem' }}
            >
              Guardar
            </Button>
            <Button
              onClick={handleReset}
              style={{ backgroundColor: '#475569', borderColor: '#475569', fontWeight: 600, padding: '0.6rem 1.75rem', borderRadius: '0.5rem' }}
            >
              Reiniciar
            </Button>
          </div>
        </Form>
      </div>

      <TablaRegistrosFormulario registros={registros} onEliminar={eliminarRegistro} onEditar={abrirEdicion} />

      <ModalDetalleRegistro isOpen={isDetalleModalOpen} onClose={cerrarModalDetalle} formData={formData} />

      <ModalEdicionRegistro
        isOpen={isEditModalOpen}
        registro={registroEditando}
        onClose={cerrarEdicion}
        onGuardar={guardarEdicion}
      />
    </>
  );
}