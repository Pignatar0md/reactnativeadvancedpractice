import { useCallback, useEffect, useState } from 'react';
import { userService } from '../services/userService';
import { User } from '../types/user';
import { isValidEmail } from '../utils/validation';

interface UseUserProfileReturn {
  user: User | null;
  email: string;
  street: string;
  loading: boolean;
  saving: boolean;
  error: string | null;
  setEmail: (email: string) => void;
  setStreet: (street: string) => void;
  saveChanges: () => Promise<{ success: boolean; message: string }>;
}

export const useUserProfile = (userId: string): UseUserProfileReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [street, setStreet] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    userService
      .getUserById(userId, controller.signal)
      .then((data) => {
        setUser(data);
        setEmail(data.email ?? '');
        setStreet(data.address?.street ?? "");
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Error al cargar usuario');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [userId]);

  const saveChanges = useCallback(async () => {
    if (!isValidEmail(email)) {
      return { success: false, message: 'El email no es válido' };
    }

    setSaving(true);
    try {
      const updatedUser = await userService.updateUser(userId, {
        email,
        address: { street },
      });
      setUser(updatedUser);
      return { success: true, message: 'Perfil actualizado correctamente' };
    } catch (err) {
      return { success: false, message: 'No se pudo guardar la configuración' };
    } finally {
      setSaving(false);
    }
  }, [userId, email, street]);

  return {
    user,
    email,
    street,
    loading,
    saving,
    error,
    setEmail,
    setStreet,
    saveChanges,
  };
};