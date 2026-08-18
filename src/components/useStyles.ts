import { StyleSheet } from "react-native";

export default function useStyles() {
  return StyleSheet.create({
    container: { flex: 1, width: 400 },
    searchInput: {
      borderWidth: 1,
      borderColor: '#ddd',
      borderRadius: 8,
      padding: 12,
      margin: 12,
    },
    sortRow: {
      flexDirection: 'row',
      gap: 8,
      paddingHorizontal: 12,
      marginBottom: 8,
    },
    sortButton: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 16,
      backgroundColor: '#f0f0f0',
    },
    sortButtonActive: { backgroundColor: '#007AFF' },
    sortButtonText: { color: '#333' },
    sortButtonTextActive: { color: '#fff', fontWeight: '600' },
    itemContainer: {
      padding: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    itemRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    itemTitle: { fontSize: 16, fontWeight: '500' },
    itemPrice: { fontSize: 16, color: '#007AFF' },
    itemCategory: { fontSize: 13, color: '#888', marginTop: 4 },
    footerLoading: { paddingVertical: 20, alignItems: 'center' },
    emptyContainer: { padding: 40, alignItems: 'center' },
    emptyText: { color: '#888' },
  })
}