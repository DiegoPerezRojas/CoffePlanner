// ProductSummaryCard.style.ts
// Estilos de la tarjeta mediana de producto (imagen, tamaños, cantidad y botón).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const productSummaryCardStyles = StyleSheet.create({
  // Panel oscuro que contiene todo
  cardContainer: {
    width: 180,
    padding: appSpacing.small,
    borderRadius: appRadius.medium,
    backgroundColor: '#3A3A3A',
  },
  // Banda blanca con la imagen del producto
  productImageBand: {
    height: 70,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: '#FFFFFF',
  },
  // Fila nombre + precio
  nameAndPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productNameText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  productPriceText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  productDescriptionText: {
    fontSize: 7,
    color: appColors.borderGray,
    marginBottom: appSpacing.small,
  },
  sectionLabelText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  // Espaciado entre bloques
  blockSpacing: {
    marginBottom: appSpacing.small,
  },
  // Botón gris "Añadir al carrito"
  addToCartButton: {
    paddingVertical: appSpacing.small,
    alignItems: 'center',
    borderRadius: appRadius.small,
    backgroundColor: '#9C8F8F',
  },
  addToCartButtonText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
