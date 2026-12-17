// QuantitySelector.style.ts
// Estilos del selector de cantidad (− 1 +), compartido por varias tarjetas.

import { StyleSheet } from 'react-native';
import { appSpacing } from '../../styles/theme';

export const quantitySelectorStyles = StyleSheet.create({
  // Fila: etiqueta "Cantidad" + controles
  selectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelText: {
    fontSize: 20,
    marginRight: appSpacing.medium,
    fontFamily: "Inter_300Light"
  },
  // Número central (el tamaño se puede cambiar con la prop valueFontSize)
  quantityValueText: {
    fontSize: 12,
    fontFamily: "Inter_800ExtraBold",
    marginHorizontal: appSpacing.extraSmall,
  },
  iconButton: {
    margin: 7

  }
});