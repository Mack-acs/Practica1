'use client';
import { Card, CardHeader, CardBody, CardFooter } from 'reactstrap';
import { Usuario } from '@/types/usuario';

interface TarjetaUsuarioProps {
  user: Usuario;
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#0f172a',
  border: '1px solid #1e293b',
  borderRadius: '1rem',
  boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
  overflow: 'hidden',
  maxWidth: '420px',
  margin: '0 auto',
};

const headerStyle: React.CSSProperties = {
  backgroundColor: '#064e3b',
  color: '#6ee7b7',
  fontWeight: 700,
  fontSize: '1.25rem',
  padding: '1rem 1.5rem',
  border: 'none',
};

const bodyStyle: React.CSSProperties = {
  color: '#e2e8f0',
  padding: '1.5rem',
};

const footerStyle: React.CSSProperties = {
  backgroundColor: '#1e293b',
  color: '#94a3b8',
  padding: '1rem 1.5rem',
  border: 'none',
};

export default function TarjetaUsuario({ user }: TarjetaUsuarioProps) {
  return (
    <Card style={cardStyle}>
      <CardHeader style={headerStyle}>
        {user.name.firstname} {user.name.lastname}
      </CardHeader>

      <CardBody style={bodyStyle}>
        <p><strong style={{ color: '#6ee7b7' }}>Usuario:</strong> {user.username}</p>
        <p><strong style={{ color: '#6ee7b7' }}>Email:</strong> {user.email}</p>
        <p><strong style={{ color: '#6ee7b7' }}>Teléfono:</strong> {user.phone}</p>
      </CardBody>

      <CardFooter style={footerStyle}>
        <strong style={{ color: '#6ee7b7' }}>Dirección:</strong>{' '}
        {user.address.street} #{user.address.number}, {user.address.city}, CP {user.address.zipcode}
      </CardFooter>
    </Card>
  );
}