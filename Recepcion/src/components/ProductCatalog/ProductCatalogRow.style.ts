// ProductCatalogRow.style.ts
// Estilos de una fila del catálogo de productos (formato tabla).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

// Alto común de la fila de títulos: barras de color y "Vista Previa" miden lo mismo
const catalogHeaderRowHeight = 30;

// Barras separadoras verticales entre celdas: color y grosor
const catalogSeparatorColor = '#000000';
const catalogSeparatorWidth = 2;

// Barra vertical que separa cada celda de la anterior
const catalogCellSeparator = {
  borderLeftWidth: catalogSeparatorWidth,
  borderLeftColor: catalogSeparatorColor,
} as const;

export const productCatalogRowStyles = StyleSheet.create({
  // Sin altura fija: si un texto es largo, salta de línea y la fila crece en vertical
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 110,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderTopWidth: 2,
    borderTopColor: '#000000',
    borderColor: appColors.borderGray,
    backgroundColor: appColors.CardBackground,
    marginTop: 15,
  },
  // Celda de la imagen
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

  // Celdas de datos con proporciones distintas y barra vertical a su izquierda
  nameCell: { flex: 2, ...catalogCellSeparator },
  priceCell: { flex: 1, ...catalogCellSeparator },
  stockCell: { flex: 1, ...catalogCellSeparator },
  descriptionCell: { flex: 3, ...catalogCellSeparator },

  // Barra de color con el título de cada dato
  columnHeaderBand: {
    height: catalogHeaderRowHeight,
    justifyContent: 'center',
    paddingHorizontal: appSpacing.small,
    backgroundColor: appColors.accentOrange,
  },
  columnHeaderText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: appColors.CardBackground,
  },
  // Zona del valor, sobre fondo blanco y centrada en vertical
  cellValueArea: {
    flex: 1,
    justifyContent: 'center',
    padding: appSpacing.small,
    backgroundColor: appColors.CardBackground,
  },
  cellValueText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: appColors.textDark,
  },

  // Celda de acciones: misma estructura que las demás (título arriba, contenido debajo)
  actionsCell: { flex: 1.5, ...catalogCellSeparator },
  // "Vista Previa" va en la fila de títulos, con la misma altura que las barras
  actionsHeaderArea: {
    height: catalogHeaderRowHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewTitleText: {
    fontSize: 20,
    fontFamily: 'Inter_800ExtraBold',
    color: appColors.textDark,
  },
  // Botón "Modificar" a la altura de los valores
  actionsValueArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: appSpacing.small,
  },
  modifyButton: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: appRadius.circle,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  modifyButtonText: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: appColors.text,
  },
});