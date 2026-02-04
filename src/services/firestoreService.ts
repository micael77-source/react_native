import { db } from '../config/firebaseConfig';
import { collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit } from 'firebase/firestore';

// Interface para exemplo de dados (ajuste conforme necessário)
export interface Usuario {
  id?: string;
  nome: string;
  email: string;
  telefone: string;
  data: string;
  cpf?: string;
  uid?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Nome da coleção no Firestore
const COLLECTION_NAME = 'usuarios';

// Função auxiliar para tratamento de erros
const handleError = (error: any, operation: string) => {
  console.error(`Erro em ${operation}:`, error);
  return Promise.reject(new Error(`Falha ao ${operation}: ${error.message}`));
};

// CREATE: Adicionar um novo usuário
export const createUsuario = async (usuario: Omit<Usuario, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date();
    const newUsuario = {
      ...usuario,
      createdAt: now,
      updatedAt: now,
    };
    const docRef = await addDoc(collection(db, COLLECTION_NAME), newUsuario);
    console.log('Usuário criado com ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    return handleError(error, 'criar usuário');
  }
};

// READ: Obter um usuário por ID
export const getUsuario = async (id: string): Promise<Usuario | null> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      if (data) {
        return { id: docSnap.id, ...data } as Usuario;
      } else {
        return { id: docSnap.id } as Usuario;
      }
    } else {
      console.log('Usuário não encontrado');
      return null;
    }
  } catch (error) {
    return handleError(error, 'obter usuário');
  }
};

// READ: Obter todos os usuários (com limite opcional)
export const getAllUsuarios = async (limitCount?: number): Promise<Usuario[]> => {
  try {
    let q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    if (limitCount) {
      q = query(q, limit(limitCount));
    }
    const querySnapshot = await getDocs(q);
    const usuarios: Usuario[] = [];
    querySnapshot.forEach((doc) => {
      usuarios.push({ id: doc.id, ...doc.data() } as Usuario);
    });
    return usuarios;
  } catch (error) {
    return handleError(error, 'obter todos os usuários');
  }
};

// UPDATE: Atualizar um usuário
export const updateUsuario = async (id: string, updates: Partial<Omit<Usuario, 'id' | 'createdAt'>>): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const updatedData = {
      ...updates,
      updatedAt: new Date(),
    };
    await updateDoc(docRef, updatedData);
    console.log('Usuário atualizado:', id);
  } catch (error) {
    handleError(error, 'atualizar usuário');
  }
};

// DELETE: Deletar um usuário
export const deleteUsuario = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
    console.log('Usuário deletado:', id);
  } catch (error) {
    handleError(error, 'deletar usuário');
  }
};

// DELETE: Deletar todos os usuários (cuidado: operação destrutiva)
export const deleteAllUsuarios = async (): Promise<void> => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
    console.log('Todos os usuários deletados');
  } catch (error) {
    handleError(error, 'deletar todos os usuários');
  }
};