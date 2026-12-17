// ProductCatalogRow.style.ts
// Estilos de una fila del catálogo de productos (formato tabla).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

// Azul de la barra de títulos y del botón "Modificar".
// Si el azul de tu tema es otra clave, cámbiala solo aquí.
const catalogAccentBlue = appColors.primaryColor;

// Fondo blanco de la fila y de los valores
const catalogWhite = '#FFFFFF';

export const productCatalogRowStyles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 110,
    borderWidth: 1,
    borderColor: appColors.borderGray,
    backgroundColor: catalogWhite,
  },
  // Celda de la imagen (más ancha que antes)
  imageCell: {
    width: 100,
    padding: appSpacing.small,
  },
  // Recuadro gris cuando el producto no tiene imagen
  productImagePlaceholder: {
    flex: 1,
    borderRadius: appRadius.small,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Imagen real del producto
  productImage: {
    flex: 1,
    borderRadius: appRadius.small,
  },
  // Celdas de datos con proporciones distintas
  nameCell: { flex: 2, borderLeftWidth: 1, borderColor: appColors.borderGray },
  priceCell: { flex: 1, borderLeftWidth: 1, borderColor: appColors.borderGray },
  stockCell: { flex: 1, borderLeftWidth: 1, borderColor: appColors.borderGray },
  descriptionCell: { flex: 3, borderLeftWidth: 1, borderColor: appColors.borderGray },

  // Barra azul con el título de cada dato
  columnHeaderBand: {
    paddingVertical: appSpacing.small,
    paddingHorizontal: appSpacing.small,
    backgroundColor: catalogAccentBlue,
  },
  columnHeaderText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: catalogWhite,
  },
  // Zona del valor, sobre fondo blanco y centrada en vertical
  cellValueArea: {
    flex: 1,
    justifyContent: 'center',
    padding: appSpacing.small,
    backgroundColor: catalogWhite,
  },
  cellValueText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: appColors.textDark,
  },

  // Celda de acciones (sin barra de título)
  actionsCell: {
    flex: 1.5,
    padding: appSpacing.small,
    borderLeftWidth: 1,
    borderColor: appColors.borderGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewTitleText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: appColors.textDark,
    marginBottom: appSpacing.small,
  },
  // Botón azul con texto blanco
  modifyButton: {
    paddingVertical: 6,
    paddingHorizontal: appSpacing.large,
    borderRadius: appRadius.small,
    backgroundColor: catalogAccentBlue,
  },
  modifyButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: catalogWhite,
  },
});