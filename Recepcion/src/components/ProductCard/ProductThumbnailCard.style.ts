// ProductThumbnailCard.style.ts
// Estilos de la tarjeta pequeña de producto (miniatura con botón "+").

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const productThumbnailCardStyles = StyleSheet.create({
  cardContainer: {
    width: 90,
    height: 90,
    borderRadius: appRadius.medium,
    overflow: 'hidden',
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Imagen que ocupa toda la tarjeta (placeholder)
  productImagePlaceholder: {
    flex: 1,
    backgroundColor: appColors.borderGray,
  },
  // Franja inferior con nombre y botón de añadir
  footerBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: appSpacing.extraSmall,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  productNameText: {
    flex: 1,
    fontSize: 7,
    color: appColors.textDark,
  },
  // Botón circular "+"
  addCircleButton: {
    width: 16,
    height: 16,
    borderRadius: appRadius.circle,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: appColors.textDark,
  },
  addCircleButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 14,
  },
});
