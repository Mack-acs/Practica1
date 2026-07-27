'use client';
import { Button, Spinner } from 'reactstrap';
import { useUsuarioAleatorio } from '@/hooks/useUsuarioAleatorio';
import TarjetaUsuario from './TarjetaUsuario';

export default function BotonConsultarUsuario() {
  const { user, isLoading, error, fetchRandomUser } = useUsuarioAleatorio();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '100%' }}>
      <Button
        onClick={fetchRandomUser}
        disabled={isLoading}
        style={{
          backgroundColor: '#10b981',
          borderColor: '#10b981',
          fontWeight: 600,
          padding: '0.6rem 1.75rem',
          borderRadius: '0.5rem',
        }}
      >
        {isLoading ? <Spinner size="sm" /> : 'Consultar Usuario Aleatorio'}
      </Button>

      {error && <p style={{ color: '#f87171' }}>{error}</p>}

      {user && <TarjetaUsuario user={user} />}
    </div>
  );
}