// ProductCatalogRow.style.ts
// Estilos de una fila del catálogo de productos (formato tabla).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const productCatalogRowStyles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderWidth: 1,
    borderColor: appColors.borderGray,
    backgroundColor: appColors.backgroundColor,
  },
  // Celda de la imagen
  imageCell: {
    width: 36,
    padding: appSpacing.extraSmall,
  },
  productImagePlaceholder: {
    flex: 1,
    borderRadius: appRadius.small,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Celdas de datos con proporciones distintas
  nameCell: { flex: 2, padding: appSpacing.extraSmall, borderLeftWidth: 1, borderColor: appColors.borderGray },
  priceCell: { flex: 1, padding: appSpacing.extraSmall, borderLeftWidth: 1, borderColor: appColors.borderGray },
  stockCell: { flex: 1, padding: appSpacing.extraSmall, borderLeftWidth: 1, borderColor: appColors.borderGray },
  descriptionCell: { flex: 3, padding: appSpacing.extraSmall, borderLeftWidth: 1, borderColor: appColors.borderGray },
  // Celda de acciones
  actionsCell: {
    flex: 1.5,
    padding: appSpacing.extraSmall,
    borderLeftWidth: 1,
    borderColor: appColors.borderGray,
    alignItems: 'center',
  },
  columnHeaderText: {
    fontSize: 7,
    color: appColors.textMuted,
    marginBottom: 2,
  },
  cellValueText: {
    fontSize: 9,
    fontWeight: '700',
    color: appColors.textDark,
  },
  previewTitleText: {
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 2,
  },
  modifyButton: {
    paddingVertical: 2,
    paddingHorizontal: appSpacing.medium,
    borderRadius: appRadius.small,
    backgroundColor: appColors.borderGray,
  },
  modifyButtonText: {
    fontSize: 8,
    fontWeight: '600',
  },
});
