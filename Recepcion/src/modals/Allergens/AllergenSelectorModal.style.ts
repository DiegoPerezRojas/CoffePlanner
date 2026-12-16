// AllergenSelectorModal.style.ts
// Estilos de la tarjeta de selección de alérgenos (según el diseño).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const allergenSelectorModalStyles = StyleSheet.create({
  // Tarjeta clara con esquinas muy redondeadas; el contador queda abajo
  modalCard: {
    minHeight: 245,
    paddingHorizontal: appSpacing.large,
    paddingVertical: appSpacing.large,
    borderRadius: 28,
    backgroundColor: '#FDFBFA',
  },

  // Título a la izquierda y botón de cerrar a la derecha
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  modalTitleText: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    color: appColors.textDark,
  },

  // Icono de cerrar (círculo con aspa)
  closeIcon: {
    width: 36,
    height: 36,
  },

  subtitleText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: appColors.textDark,
    marginBottom: 20,
  },

  // Chips en fila, con salto de línea y separación entre ellos
  chipsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    paddingHorizontal: 12,
  },

  // Chip sin seleccionar: blanco con borde gris
  allergenChip: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: appRadius.circle,
    borderWidth: 1,
    borderColor: appColors.borderGray,
    backgroundColor: '#FFFFFF',
  },

  // Chip seleccionado: relleno marrón claro y borde naranja
  allergenChipSelected: {
    backgroundColor: '#D9987A',
    borderColor: '#E8672A',
  },

  allergenChipText: {
    fontSize: 18,
    fontFamily: 'Inter_400Regular',
    color: appColors.textDark,
  },

  // Contador pegado al fondo de la tarjeta (marginTop: 'auto')
  selectedCountText: {
    marginTop: 'auto',
    paddingTop: 12,
    paddingLeft: 14,
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: appColors.textMuted,
  },

  // El número del contador va en verde
  selectedCountNumberText: {
    color: appColors.successGreen,
  },
});