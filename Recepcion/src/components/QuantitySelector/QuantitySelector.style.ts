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
    fontSize: 10,
    marginRight: appSpacing.medium,
  },
  // Botón redondo "−" o "+"
  stepperButtonText: {
    fontSize: 14,
    marginHorizontal: appSpacing.extraSmall,
  },
  quantityValueText: {
    fontSize: 12,
    fontWeight: '700',
    marginHorizontal: appSpacing.extraSmall,
  },
});
