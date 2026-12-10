// QuantitySelector.tsx
// Selector visual de cantidad. No modifica ningún valor: solo dibuja.

import React from 'react';
import { View, Text } from 'react-native';
import { quantitySelectorStyles as styles } from './QuantitySelector.style';

type QuantitySelectorProps = {
  quantityValue: number; // Cantidad que se muestra en el centro
  textColor?: string; // Color del texto (útil sobre fondos oscuros)
  showLabel?: boolean; // Mostrar u ocultar la palabra "Cantidad"
};

export default function QuantitySelector({
  quantityValue,
  textColor = '#1E1E1E',
  showLabel = true,
}: QuantitySelectorProps) {
  return (
    <View style={styles.selectorRow}>
      {/* Etiqueta opcional */}
      {showLabel && <Text style={[styles.labelText, { color: textColor }]}>Cantidad</Text>}

      {/* Botón de restar */}
      <Text style={[styles.stepperButtonText, { color: textColor }]}>⊖</Text>

      {/* Valor actual */}
      <Text style={[styles.quantityValueText, { color: textColor }]}>{quantityValue}</Text>

      {/* Botón de sumar */}
      <Text style={[styles.stepperButtonText, { color: textColor }]}>⊕</Text>
    </View>
  );
}
