import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import { UserProfileScreen } from './UserProfileScreen';
import { userService } from './services/userService';
import { User } from './types/user';
// Mock del servicio de API
jest.mock('./services/userService');
// Spy para capturar alertas nativas
const alertSpy = jest.spyOn(Alert, 'alert');

const mockUser: User = {
  id: 'usr-123',
  email: 'marcelo@example.com',
  createdAt: '2025-01-15T10:00:00.000Z',
  settings: {
    notifications: true,
  },
};

describe('UserProfileScreen Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debe mostrar indicador de carga y luego renderizar los datos del usuario', async () => {
    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);

    render(<UserProfileScreen userId="usr-123" />);
    // 1. Estado inicial de carga
    expect(screen.getByTestId('loading-indicator')).toBeOnTheScreen();
    // 2. Esperar a que cargue la interfaz
    await waitFor(() => {
      expect(screen.queryByTestId('loading-indicator')).not.toBeOnTheScreen();
    });
    // 3. Verificar que los elementos y datos están presentes
    expect(screen.getByText('Perfil de Usuario')).toBeOnTheScreen();
    expect(screen.getByText('Miembro desde: 15/1/2025')).toBeOnTheScreen();
    expect(screen.getByTestId('email-input')).toHaveProp('value', 'marcelo@example.com');
    expect(screen.getByText('🔔 Notificaciones Activadas')).toBeOnTheScreen();
  });

  test('debe mostrar mensaje de error si la carga inicial falla', async () => {
    (userService.getUserById as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    render(<UserProfileScreen userId="usr-123" />);

    await waitFor(() => {
      expect(screen.getByText('Error al cargar usuario')).toBeOnTheScreen();
    });
  });

  test('debe mostrar una alerta de error si el usuario intenta guardar un correo inválido', async () => {
    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);

    render(<UserProfileScreen userId="usr-123" />);

    await waitFor(() => {
      expect(screen.getByTestId('email-input')).toBeOnTheScreen();
    });

    // Cambiar input a un formato inválido
    fireEvent.changeText(screen.getByTestId('email-input'), 'correo-invalido');
    fireEvent.press(screen.getByTestId('save-button'));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Error', 'El email no es válido');
    });

    expect(userService.updateUser).not.toHaveBeenCalled();
  });

  test('debe permitir cambiar notificaciones, modificar email y guardar cambios con éxito', async () => {
    const updatedUser: User = {
      ...mockUser,
      email: 'nuevo@example.com',
      settings: { notifications: false },
    };

    (userService.getUserById as jest.Mock).mockResolvedValueOnce(mockUser);
    (userService.updateUser as jest.Mock).mockResolvedValueOnce(updatedUser);

    render(<UserProfileScreen userId="usr-123" />);

    await waitFor(() => {
      expect(screen.getByTestId('email-input')).toBeOnTheScreen();
    });
    // 1. Alternar notificaciones
    fireEvent.press(screen.getByTestId('notifications-toggle'));
    expect(screen.getByText('🔕 Notificaciones Desactivadas')).toBeOnTheScreen();
    // 2. Modificar el TextInput del email
    fireEvent.changeText(screen.getByTestId('email-input'), 'nuevo@example.com');
    // 3. Presionar botón guardar
    fireEvent.press(screen.getByTestId('save-button'));
    // 4. Verificar que se llame al servicio y muestre la alerta de éxito
    await waitFor(() => {
      expect(userService.updateUser).toHaveBeenCalledWith('usr-123', {
        email: 'nuevo@example.com',
        settings: { notifications: false },
      });
      expect(alertSpy).toHaveBeenCalledWith('Éxito', 'Perfil actualizado correctamente');
    });
  });
});