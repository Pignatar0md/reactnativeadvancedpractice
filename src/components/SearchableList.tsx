import { LegendList } from '@legendapp/list/react-native';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { ListItem } from './ListItem';
import { SearchBar } from './SearchBar';
import { SortButton } from './SortButton';
import useStyles from './useStyles';

export interface Item {
  id: string;
  title: string;
  category: string;
  price: number;
}

export type SortDirection = 'asc' | 'desc';
type SortField = 'title' | 'price';

interface SearchableListProps {
  data: Item[] | [];
  pageSize?: number;
  onEndReachedThreshold?: number;
}

export default function SearchableList({
  data,
  pageSize = 20,
  onEndReachedThreshold = 0.5,
}: SearchableListProps) {
  const [searchText, setSearchText] = useState('');
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [loadingMore, setLoadingMore] = useState(false);
  const styles = useStyles()
  // --- FILTRADO + ORDENADO ---
  // useMemo evita recalcular esto en CADA render del componente.
  // Sin esto, si el usuario tipea en un input no relacionado, o
  // si el padre re-renderiza por cualquier motivo, se volvería a
  // filtrar y ordenar TODO el array de datos innecesariamente.
  //
  // Solo se recalcula cuando data, searchText, sortField o
  // sortDirection realmente cambian (las dependencias del array).
  const filteredAndSortedData = useMemo(() => {
    const lowerSearch = searchText.toLowerCase().trim();

    const filtered = lowerSearch
      ? data.filter(
        (item) =>
          item.title.toLowerCase().includes(lowerSearch) ||
          item.category.toLowerCase().includes(lowerSearch)
      )
      : data;
    // Copiamos con [...filtered] antes de sort porque .sort() muta
    // el array original — mutar 'data' directamente sería un bug
    // serio (rompería la referencia que el padre espera inmutable).
    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'title') {
        comparison = a.title.localeCompare(b.title);
      } else {
        comparison = a.price - b.price;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }, [data, searchText, sortField, sortDirection]);
  // --- PAGINADO (client-side, sobre el resultado ya filtrado) ---
  // También memoizado: solo se recorta de nuevo si cambia el
  // array filtrado/ordenado, o si visibleCount avanza (scroll).
  const paginatedData = useMemo(() => {
    return filteredAndSortedData.slice(0, visibleCount);
  }, [filteredAndSortedData, visibleCount]);
  // --- HANDLERS con useCallback ---
  // Por qué useCallback acá: estas funciones se pasan como props
  // a ListItem (memo) y a SearchBar (memo). Sin useCallback, cada
  // render del padre crea una función NUEVA (nueva referencia),
  // lo que rompe la memoización de los hijos — memo() compara
  // referencias, y "() => {}" nueva en cada render siempre es
  // una referencia distinta, aunque haga lo mismo.
  const handleSearchChange = useCallback((text: string) => {
    setSearchText(text);
    setVisibleCount(pageSize); // reset de paginado al buscar de nuevo
  }, [pageSize]);

  const handleItemPress = useCallback((id: string) => {
    console.log('Item presionado:', id);
    // acá iría navegación, por ejemplo
  }, []);

  const toggleSort = useCallback((field: SortField) => {
    setSortField((prevField) => {
      if (prevField === field) {
        // mismo campo: invertir dirección
        setSortDirection((prevDir) => (prevDir === 'asc' ? 'desc' : 'asc'));
        return prevField;
      }
      // campo nuevo: arrancar en ascendente
      setSortDirection('asc');
      return field;
    });
  }, []);

  const handleEndReached = useCallback(() => {
    if (loadingMore || visibleCount >= filteredAndSortedData.length) return;

    setLoadingMore(true);
    // Simulamos una carga incremental; en un caso real esto podría
    // ser un fetch a la próxima página del backend en vez de un
    // slice local.
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + pageSize, filteredAndSortedData.length));
      setLoadingMore(false);
    }, 700);
  }, [loadingMore, visibleCount, filteredAndSortedData.length, pageSize]);

  // --- renderItem con useCallback ---
  // LegendList (como FlatList) llama a renderItem por cada fila.
  // Si esta función se recrea en cada render del padre, rompe la
  // optimización interna de recycling de LegendList.
  const renderItem = useCallback(
    ({ item }: { item: Item }) => <ListItem item={item} onPress={handleItemPress} />,
    [handleItemPress]
  );

  const keyExtractor = useCallback((item: Item) => item.id, []);

  const renderFooter = useCallback(() => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoading}>
        <ActivityIndicator size="small" />
      </View>
    );
  }, [loadingMore]);

  const renderEmpty = useCallback(() => {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {searchText ? `Sin resultados para "${searchText}"` : 'No hay items'}
        </Text>
      </View>
    );
  }, [searchText]);

  return (
    <View style={styles.container}>
      <SearchBar value={searchText} onChangeText={handleSearchChange} />

      <View style={styles.sortRow}>
        <SortButton
          label="Título"
          active={sortField === 'title'}
          direction={sortDirection}
          onPress={() => toggleSort('title')}
        />
        <SortButton
          label="Precio"
          active={sortField === 'price'}
          direction={sortDirection}
          onPress={() => toggleSort('price')}
        />
      </View>

      <LegendList
        data={paginatedData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={handleEndReached}
        onEndReachedThreshold={onEndReachedThreshold}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        estimatedItemSize={70}
        recycleItems
      />
    </View>
  );
}
