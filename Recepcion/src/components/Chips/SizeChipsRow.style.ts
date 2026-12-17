// SizeChipsRow.style.ts
// Estilos de la fila de chips de tamaño (Pequeño / Mediano / Grande).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const sizeChipsRowStyles = StyleSheet.create({
  chipsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // Chip individual (píldora clara)
  sizeChip: {
    paddingVertical: 2,
    paddingHorizontal: appSpacing.small,
    marginRight: appSpacing.small,
    borderRadius: appRadius.circle,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Chip seleccionado: naranja
  sizeChipSelected: {
    backgroundColor: appColors.accentOrange,
  },
  sizeChipText: {
    fontSize: 15,
    color: appColors.textDark,
  },
});
