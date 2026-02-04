import { useState, useEffect } from 'react';
import { Usuario, getAllUsuarios, createUsuario, updateUsuario, deleteUsuario, deleteAllUsuarios, getUsuario } from '../services/firestoreService';

interface UseFirestoreReturn {
  usuarios: Usuario[];
  loading: boolean;
  error: string | null;
  create: (usuario: Omit<Usuario, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  update: (id: string, updates: Partial<Omit<Usuario, 'id' | 'createdAt'>>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  removeAll: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const useFirestore = (): UseFirestoreReturn => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsuarios = await getAllUsuarios();
      setUsuarios(fetchedUsuarios);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (newUsuario: Omit<Usuario, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      const id = await createUsuario(newUsuario);
      // Adicionar o usuário à lista localmente para otimização
      const createdUsuario = await getUsuario(id);
      if (createdUsuario) {
        setUsuarios(prev => [createdUsuario, ...prev]);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id: string, updates: Partial<Omit<Usuario, 'id' | 'createdAt'>>) => {
    try {
      setError(null);
      await updateUsuario(id, updates);
      // Atualizar a lista localmente
      setUsuarios(prev => prev.map(usuario => usuario.id === id ? { ...usuario, ...updates } : usuario));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setError(null);
      await deleteUsuario(id);
      // Remover da lista localmente
      setUsuarios(prev => prev.filter(usuario => usuario.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteAll = async () => {
    try {
      setError(null);
      await deleteAllUsuarios();
      // Limpar a lista localmente
      setUsuarios([]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  return {
    usuarios,
    loading,
    error,
    create: handleCreate,
    update: handleUpdate,
    remove: handleDelete,
    removeAll: handleDeleteAll,
    refresh: fetchUsuarios,
  };
};