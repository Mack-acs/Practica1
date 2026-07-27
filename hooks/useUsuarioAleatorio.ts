'use client';
import { useState } from 'react';
import { Usuario } from '@/types/usuario';

const MIN_USER_ID = 1;
const MAX_USER_ID = 20;

export function useUsuarioAleatorio() {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomUser = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const randomId = Math.floor(Math.random() * MAX_USER_ID) + MIN_USER_ID;
      const response = await fetch(`https://fakestoreapi.com/users/${randomId}`);

      if (!response.ok) {
        throw new Error('No se pudo obtener la información del usuario.');
      }

      const data: Usuario = await response.json();
      setUser(data);
    } catch {
      setError('Ocurrió un error al consultar el API. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return { user, isLoading, error, fetchRandomUser };
}