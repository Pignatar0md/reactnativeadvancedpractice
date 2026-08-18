import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { Item } from "./SearchableList";
import useStyles from "./useStyles";

interface ListItemProps {
  item: Item;
  onPress: (id: string) => void;
}

const ListItemComponent = ({ item, onPress }: ListItemProps) => {
  const styles = useStyles()

  return (
    <Pressable style={styles.itemContainer} onPress={() => onPress(item.id)}>
      <View style={styles.itemRow}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <Text style={styles.itemCategory}>{item.category}</Text>
    </Pressable>
  );
};
// memo() con comparación default (shallow) alcanza acá porque
// 'item' es un objeto que solo cambia de referencia si el dato
// realmente cambió (ver useMemo en filteredAndSortedData más abajo,
// que es lo que garantiza que los objetos "iguales" mantengan
// la misma referencia entre renders).
export const ListItem = memo(ListItemComponent);
