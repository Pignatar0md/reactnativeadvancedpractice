import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useUserProfile } from '../../hooks/useUserProfile';
import { userService } from '../../services/userService';
import { User } from '../../types/user';

// Mock del servicio de usuario
jest.mock('../services/userService');

const mockUser: User = {
  id: 'usr-123',
  email: 'marcelo@example.com',
  createdAt: '2025-01-15T10:00:00.000Z',
  settings: {
    notifications: true,
  },
};

describe('useUserProfile Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debe cargar los datos del usuario al montarse correctamente', async () => {
    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);

    const { result } = renderHook(() => useUserProfile('usr-123'));

    // Estado inicial durante la carga
    expect(result.current.loading).toBe(true);
    expect(result.current.user).toBeNull();

    // Esperar a que finalice la petición asíncrona
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.email).toBe('marcelo@example.com');
    expect(result.current.notificationsEnabled).toBe(true);
    expect(result.current.error).toBeNull();
    expect(userService.getUserById).toHaveBeenCalledWith('usr-123', expect.any(AbortSignal));
  });

  test('debe manejar errores cuando falla la carga del usuario', async () => {
    (userService.getUserById as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    const { result } = renderHook(() => useUserProfile('usr-123'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.user).toBeNull();
    expect(result.current.error).toBe('Error al cargar usuario');
  });

  test('debe rechazar la actualización si el email es inválido', async () => {
    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);

    const { result } = renderHook(() => useUserProfile('usr-123'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Cambiar email a uno no válido
    act(() => {
      result.current.setEmail('invalid-email');
    });

    let saveResponse;
    await act(async () => {
      saveResponse = await result.current.saveChanges();
    });

    expect(saveResponse).toEqual({
      success: false,
      message: 'El email no es válido',
    });
    expect(userService.updateUser).not.toHaveBeenCalled();
  });

  test('debe actualizar el perfil correctamente cuando los datos son válidos', async () => {
    const updatedUser: User = {
      ...mockUser,
      email: 'nuevo@example.com',
      settings: { notifications: false },
    };

    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);
    (userService.updateUser as jest.Mock).mockResolvedValueOnce(updatedUser);

    const { result } = renderHook(() => useUserProfile('usr-123'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // Modificar estados
    act(() => {
      result.current.setEmail('nuevo@example.com');
      result.current.setNotificationsEnabled(false);
    });

    let saveResponse;
    await act(async () => {
      saveResponse = await result.current.saveChanges();
    });

    expect(saveResponse).toEqual({
      success: true,
      message: 'Perfil actualizado correctamente',
    });
    expect(userService.updateUser).toHaveBeenCalledWith('usr-123', {
      email: 'nuevo@example.com',
      settings: { notifications: false },
    });
    expect(result.current.user).toEqual(updatedUser);
  });
});