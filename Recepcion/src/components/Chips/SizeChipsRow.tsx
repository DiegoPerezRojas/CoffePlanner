// SizeChipsRow.tsx
// Fila de chips con los tamaños disponibles de un producto (solo visual).

import React from 'react';
import { View, Text } from 'react-native';
import { sizeChipsRowStyles as styles } from './SizeChipsRow.style';

type SizeChipsRowProps = {
  sizeOptionNames?: string[]; // Tamaños a pintar
  selectedSizeName?: string; // Tamaño resaltado (opcional)
};

export default function SizeChipsRow({
  sizeOptionNames = ['Pequeño', 'Mediano', 'Grande'],
  selectedSizeName,
}: SizeChipsRowProps) {
  return (
    <View style={styles.chipsRow}>
      {sizeOptionNames.map((sizeName) => (
        <View
          key={sizeName}
          style={[styles.sizeChip, sizeName === selectedSizeName && styles.sizeChipSelected]}
        >
          <Text style={styles.sizeChipText}>{sizeName}</Text>
        </View>
      ))}
    </View>
  );
}
