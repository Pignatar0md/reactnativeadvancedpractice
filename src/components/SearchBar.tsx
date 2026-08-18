import { memo } from "react";
import { TextInput } from "react-native";
import useStyles from "./useStyles";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBarComponent = ({ value, onChangeText }: SearchBarProps) => {
  const styles = useStyles()
  return (
    <TextInput
      style={styles.searchInput}
      placeholder="Buscar..."
      value={value}
      onChangeText={onChangeText}
      autoCapitalize="none"
    />
  );
};

export const SearchBar = memo(SearchBarComponent);