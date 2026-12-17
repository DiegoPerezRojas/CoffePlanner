// CartItemRow.style.ts
// Estilos de una línea del carrito de la compra.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const cartItemRowStyles = StyleSheet.create({
  // Card más grande: más padding y altura mínima
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 140,
    padding: appSpacing.large,
  },
  // Imagen del producto, más grande
  productImagePlaceholder: {
    width: 110,
    height: 100,
    borderRadius: appRadius.medium,
    backgroundColor: appColors.textMuted,
    marginRight: appSpacing.large,
  },
  // Ancho mínimo para que los selectores de todas las filas queden alineados;
  // flexShrink permite cortar con "…" si el texto no cabe
  productInfoColumn: {
    flexShrink: 1,
    minWidth: 240,
    marginRight: appSpacing.large,
  },
  productNameText: {
    fontSize: 20,
    fontFamily: "Inter_600SemiBold",
    color: appColors.textDark,
  },
  productDetailText: {
    fontSize: 20,
    color: appColors.textMuted,
    fontFamily: "Inter_300Light"
  },
  productPriceText: {
    fontSize: 20,
    fontFamily: "Inter_900Black",
    color: appColors.textDark,
  },
  // Columna del selector de cantidad
  quantityColumn: {
    alignItems: 'center',
  },
  quantityCaptionText: {
    fontSize: 20,
    color: appColors.textMuted,
  },
});