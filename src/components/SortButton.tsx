import { memo } from "react";
import { Pressable, Text } from "react-native";
import { SortDirection } from "./SearchableList";
import useStyles from "./useStyles";

interface SortButtonProps {
  label: string;
  active: boolean;
  direction: SortDirection;
  onPress: () => void;
}

const SortButtonComponent = ({ label, active, direction, onPress }: SortButtonProps) => {
  const styles = useStyles()
  return (
    <Pressable style={[styles.sortButton, active && styles.sortButtonActive]} onPress={onPress}>
      <Text style={active ? styles.sortButtonTextActive : styles.sortButtonText}>
        {label} {active ? (direction === 'asc' ? '↑' : '↓') : ''}
      </Text>
    </Pressable>
  );
};

export const SortButton = memo(SortButtonComponent);
