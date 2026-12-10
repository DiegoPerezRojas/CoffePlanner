// AllergenSelectorModal.style.ts
// Estilos de la ventana de selección de alérgenos.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const allergenSelectorModalStyles = StyleSheet.create({
  // Tarjeta blanca que se superpone al formulario
  modalCard: {
    padding: appSpacing.medium,
    borderRadius: appRadius.medium,
    backgroundColor: '#FFFFFF',
  },
  // Título + botón cerrar
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitleText: {
    fontSize: 11,
    fontWeight: '700',
    color: appColors.textDark,
  },
  closeIconText: {
    fontSize: 12,
  },
  subtitleText: {
    fontSize: 7,
    color: appColors.textDark,
    marginBottom: appSpacing.small,
  },
  // Contenedor de chips (varias líneas si hace falta)
  chipsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  allergenChip: {
    paddingVertical: 3,
    paddingHorizontal: appSpacing.medium,
    marginRight: appSpacing.small,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.circle,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Chip seleccionado: naranja con check
  allergenChipSelected: {
    backgroundColor: appColors.accentOrange,
  },
  allergenChipText: {
    fontSize: 8,
    fontWeight: '600',
    color: appColors.textDark,
  },
  selectedCountText: {
    marginTop: appSpacing.small,
    fontSize: 6,
    color: appColors.textMuted,
  },
});
