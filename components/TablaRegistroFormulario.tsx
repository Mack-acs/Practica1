'use client';
import { Trash2, Pencil } from 'lucide-react';
import { RegistroGuardado } from '@/types/registro';

interface TablaRegistrosFormularioProps {
  registros: RegistroGuardado[];
  onEliminar: (id: string) => void;
  onEditar: (registro: RegistroGuardado) => void;
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#0f172a',
  border: '1px solid #1e293b',
  borderRadius: '1rem',
  boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  overflowX: 'hidden',
  marginTop: '2rem',
};

const thStyle: React.CSSProperties = {
  color: '#6ee7b7',
  fontWeight: 700,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.03em',
  padding: '1rem 1.25rem',
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

const tdStyle: React.CSSProperties = {
  padding: '1rem 1.25rem',
  color: '#e2e8f0',
  verticalAlign: 'middle',
};

const rowBorderStyle: React.CSSProperties = {
  borderTop: '1px solid #1e293b',
};

const badgeStyle: React.CSSProperties = {
  width: '2rem',
  height: '2rem',
  borderRadius: '9999px',
  backgroundColor: '#064e3b',
  color: '#6ee7b7',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: '0.85rem',
};

const accionBtnStyle: React.CSSProperties = {
  backgroundColor: '#10b981',
  border: 'none',
  color: '#022c22',
  borderRadius: '0.5rem',
  padding: '0.5rem 0.75rem',
  fontWeight: 700,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.4rem',
};

const eliminarBtnStyle: React.CSSProperties = {
  ...accionBtnStyle,
  backgroundColor: '#ef4444',
  color: '#fff',
};

export default function TablaRegistrosFormulario({
  registros,
  onEliminar,
  onEditar,
}: TablaRegistrosFormularioProps) {
  if (registros.length === 0) {
    return (
      <div style={{ ...cardStyle, padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#94a3b8', margin: 0 }}>Aún no hay registros guardados.</p>
      </div>
    );
  }

  return (
    <div style={{ ...cardStyle, overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #1e293b' }}>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Nombre</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Edad</th>
            <th style={thStyle}>Género</th>
            <th style={thStyle}>Rol</th>
            <th style={thStyle}>Fecha</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((registro, index) => (
            <tr key={registro.id} style={index === 0 ? undefined : rowBorderStyle}>
              <td style={tdStyle}>
                <div style={badgeStyle}>{index + 1}</div>
              </td>
              <td style={{ ...tdStyle, fontWeight: 700 }}>
                {registro.firstName} {registro.lastName}
              </td>
              <td style={tdStyle}>{registro.email}</td>
              <td style={tdStyle}>{registro.age}</td>
              <td style={tdStyle}>{registro.isMale ? 'Masculino' : 'Femenino'}</td>
              <td style={tdStyle}>{registro.role}</td>
              <td style={tdStyle}>{registro.registrationDate}</td>
              <td style={tdStyle}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={accionBtnStyle} onClick={() => onEditar(registro)} title="Editar">
                    <Pencil size={16} />
                  </button>
                  <button style={eliminarBtnStyle} onClick={() => onEliminar(registro.id)} title="Eliminar">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}