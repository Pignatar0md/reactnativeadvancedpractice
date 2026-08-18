
// import { useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native'; // Nota: react-native

// export const UserProfileScreen = ({ userId }: { userId: string }) => {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [user, setUser] = useState<any>(null);
//   const [email, setEmail] = useState('');
//   const [notificationsEnabled, setNotificationsEnabled] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   // 1. Efecto que hace fetch directo sin AbortController ni manejo limpio de res.ok
//   useEffect(() => {
//     setLoading(true);
//     fetch(`https://api.example.com/users/${userId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setUser(data);
//         setEmail(data.email || '');
//         setNotificationsEnabled(data.settings?.notifications ?? false);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError('Error al cargar usuario');
//         setLoading(false);
//       });
//   }, [userId]);

//   // 2. Lógica de validación mezclada con la actualización
//   const handleSave = async () => {
//     // Validación de email
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       Alert.alert('Error', 'El email no es válido');
//       return;
//     }

//     setSaving(true);
//     try {
//       const response = await fetch(`https://api.example.com/users/${userId}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           email,
//           settings: { notifications: notificationsEnabled },
//         }),
//       });

//       const updated = await response.json();
//       setUser(updated);
//       Alert.alert('Éxito', 'Perfil actualizado correctamente');
//     } catch (err) {
//       Alert.alert('Error', 'No se pudo guardar la configuración');
//     } finally {
//       setSaving(false);
//     }
//   };

//   // 3. Formateo de fecha de registro directamente en el render
//   const formatDate = (dateString: string) => {
//     if (!dateString) return '';
//     const date = new Date(dateString);
//     return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
//   };

//   if (loading) {
//     return (
//       <View style={styles.center} testID="loading-indicator">
//         <ActivityIndicator size="large" color="#0000ff" />
//       </View>
//     );
//   }

//   if (error) {
//     return (
//       <View style={styles.center}>
//         <Text style={styles.errorText}>{error}</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Perfil de Usuario</Text>

//       {user && (
//         <Text style={styles.subtitle}>
//           Miembro desde: {formatDate(user.createdAt)}
//         </Text>
//       )}

//       <View style={styles.field}>
//         <Text style={styles.label}>Correo Electrónico:</Text>
//         <TextInput
//           style={styles.input}
//           value={email}
//           onChangeText={setEmail}
//           placeholder="correo@ejemplo.com"
//           keyboardType="email-address"
//           autoCapitalize="none"
//           testID="email-input"
//         />
//       </View>

//       <View style={styles.field}>
//         <TouchableOpacity
//           style={[styles.checkbox, notificationsEnabled && styles.checkboxActive]}
//           onPress={() => setNotificationsEnabled(!notificationsEnabled)}
//           testID="notifications-toggle"
//         >
//           <Text style={styles.checkboxText}>
//             {notificationsEnabled ? '🔔 Notificaciones Activadas' : '🔕 Notificaciones Desactivadas'}
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <TouchableOpacity
//         style={[styles.button, saving && styles.buttonDisabled]}
//         onPress={handleSave}
//         disabled={saving}
//         testID="save-button"
//       >
//         {saving ? (
//           <ActivityIndicator color="#ffffff" />
//         ) : (
//           <Text style={styles.buttonText}>Guardar Cambios</Text>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, backgroundColor: '#fff' },
//   center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
//   subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
//   field: { marginBottom: 20 },
//   label: { fontSize: 16, marginBottom: 5 },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, fontSize: 16 },
//   checkbox: { padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, alignItems: 'center' },
//   checkboxActive: { backgroundColor: '#e6f0ff', borderColor: '#0066cc' },
//   checkboxText: { fontSize: 14 },
//   button: { backgroundColor: '#0066cc', padding: 15, borderRadius: 5, alignItems: 'center' },
//   buttonDisabled: { backgroundColor: '#99ccff' },
//   buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
//   errorText: { color: 'red', fontSize: 16 },
// });

import { useUserProfile } from '@/hooks/useUserProfile';
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import useStyles from './useStyles';

export const UserProfileScreen = ({ userId }: { userId: string }) => {
  const {
    user,
    email,
    street,
    loading,
    saving,
    error,
    setEmail,
    setStreet,
    saveChanges,
  } = useUserProfile(userId);
  const styles = useStyles();

  const handleSave = async () => {
    const result = await saveChanges();
    Alert.alert(result.success ? 'Éxito' : 'Error', result.message);
  };

  if (loading) {
    return (
      <View style={styles.center} testID="loading-indicator">
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>

      {user && (
        <Text style={styles.subtitle}>
          Nombre: {user.name}
        </Text>
      )}

      <View style={styles.field}>
        <Text style={styles.label}>Correo Electrónico:</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          testID="email-input"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Calle y domicilio:</Text>
        <TextInput
          style={styles.input}
          value={street}
          onChangeText={setStreet}
          placeholder="Berry street 45"
          autoCapitalize="none"
          testID="street-input"
        />
        {/* <TouchableOpacity
          style={[styles.checkbox, notificationsEnabled && styles.checkboxActive]}
          onPress={() => setNotificationsEnabled(!notificationsEnabled)}
          testID="notifications-toggle"
        >
          <Text style={styles.checkboxText}>
            {notificationsEnabled ? '🔔 Notificaciones Activadas' : '🔕 Notificaciones Desactivadas'}
          </Text>
        </TouchableOpacity> */}
      </View>

      <TouchableOpacity
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={saving}
        testID="save-button"
      >
        {saving ? (
          <ActivityIndicator color="#ffffff" testID="saving-indicator" />
        ) : (
          <Text style={styles.buttonText}>Guardar Cambios</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};