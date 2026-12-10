// CartItemRow.style.ts
// Estilos de una línea del carrito de la compra.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const cartItemRowStyles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: appSpacing.small,
  },
  // Imagen cuadrada del producto
  productImagePlaceholder: {
    width: 36,
    height: 36,
    borderRadius: appRadius.small,
    backgroundColor: appColors.textMuted,
    marginRight: appSpacing.small,
  },
  productInfoColumn: {
    width: 110,
  },
  productNameText: {
    fontSize: 9,
    fontWeight: '700',
    color: appColors.textDark,
  },
  productDetailText: {
    fontSize: 7,
    color: appColors.textMuted,
  },
  productPriceText: {
    fontSize: 8,
    fontWeight: '700',
    color: appColors.textDark,
  },
  // Columna del selector de cantidad
  quantityColumn: {
    alignItems: 'center',
  },
  quantityCaptionText: {
    fontSize: 6,
    color: appColors.textMuted,
  },
});
