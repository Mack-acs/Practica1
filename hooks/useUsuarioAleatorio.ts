'use client';
import { useState } from 'react';
import { Usuario } from '@/types/usuario';

export function useUsuarioAleatorio() {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRandomUser = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://fakestoreapi.com/users');

      if (!response.ok) {
        throw new Error('No se pudo obtener la información del usuario.');
      }

      const allUsers: Usuario[] = await response.json();
      const randomIndex = Math.floor(Math.random() * allUsers.length);
      const randomUser = allUsers[randomIndex];

      setUser(randomUser);
    } catch {
      setError('Ocurrió un error al consultar el API. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return { user, isLoading, error, fetchRandomUser };
}