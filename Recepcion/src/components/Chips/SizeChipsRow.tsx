
// SizeChipsRow.tsx
// Fila de chips con los tamaños disponibles de un producto.

import { Text, TouchableOpacity, View } from 'react-native';
import { sizeChipsRowStyles as styles } from './SizeChipsRow.style';

type SizeChipsRowProps = {
  sizeOptionNames?: string[];
  selectedSizeName?: string;
  onSizePress?: (sizeName: string) => void;
};

export default function SizeChipsRow({
  sizeOptionNames = ['Pequeño', 'Mediano', 'Grande'],
  selectedSizeName,
  onSizePress,
}: SizeChipsRowProps) {
  return (
    <View style={styles.chipsRow}>
      {sizeOptionNames.map((sizeName) => (
        <TouchableOpacity
          key={sizeName}
          style={[
            styles.sizeChip,
            sizeName === selectedSizeName && styles.sizeChipSelected,
          ]}
          onPress={() => onSizePress?.(sizeName)}
          activeOpacity={0.7}
        >
          <Text style={styles.sizeChipText}>{sizeName}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
