import { StyleSheet } from "react-native";

export default function useStyles() {
  return StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
    field: { marginBottom: 20 },
    label: { fontSize: 16, marginBottom: 5 },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, fontSize: 16 },
    checkbox: { padding: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 5, alignItems: 'center' },
    checkboxActive: { backgroundColor: '#e6f0ff', borderColor: '#0066cc' },
    checkboxText: { fontSize: 14 },
    button: { backgroundColor: '#0066cc', padding: 15, borderRadius: 5, alignItems: 'center' },
    buttonDisabled: { backgroundColor: '#99ccff' },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    errorText: { color: 'red', fontSize: 16 },
  })
}