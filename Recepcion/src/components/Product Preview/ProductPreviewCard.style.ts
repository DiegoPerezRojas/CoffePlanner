// ProductPreviewCard.style.ts
// Estilos de la tarjeta grande de vista previa de producto.

import { StyleSheet } from 'react-native';
import { appColors } from '../../styles/theme';

export const productPreviewCardStyles = StyleSheet.create({
  // Tarjeta gris oscuro
  cardContainer: {
    width: 340,
    padding: 16,
    borderRadius: 28,
    backgroundColor: '#4A4A48',
  },

  // Banda blanca con la imagen
  productImageBand: {
    height: 180,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    marginBottom: 14,
  },

  productImage: {
    width: '100%',
    height: '100%',
  },

  imageEditIconText: {
    position: 'absolute',
    top: 8,
    right: 12,
    fontSize: 18,
    color: appColors.textDark,
  },

  // Nombre y precio
  nameAndPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  fieldWithIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  productNameText: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    flexShrink: 1,
  },

  productPriceText: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },

  fieldEditIconText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 6,
  },

  // Descripción
  descriptionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '90%',
    textAlign: "center",
    marginLeft: 0,
    marginTop: 4,
    marginBottom: 18,
  },

  productDescriptionText: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#E6E6E6',
    lineHeight: 21,
  },

  // Secciones
  sectionLabelText: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },

  sizeSection: {
    marginBottom: 14,
  },

  sizeLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  quantitySection: {
    marginBottom: 16,
  },

  // Botón añadir al carrito
  addToCartButton: {
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#9C8F8F',
  },

  addToCartButtonText: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: '#FFFFFF',
  },
});
