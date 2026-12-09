// LoginScreen.style.ts
// Estilos de la pantalla de inicio de sesión.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const loginScreenStyles = StyleSheet.create({
  // Pantalla completa dividida en dos mitades
  screenContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: appColors.screenBackground,
  },
  // Mitad izquierda: logotipo grande de la marca
  brandingHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: appColors.screenBackground,
  },
  largeLogoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: appRadius.medium,
    backgroundColor: appColors.panelBackgroundLightGray,
    marginBottom: appSpacing.medium,
  },
  largeBrandNameText: {
    fontSize: 22,
    fontWeight: '700',
    color: appColors.primaryColor,
  },
  // Mitad derecha: fondo gris con la tarjeta de login
  formHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Tarjeta rosa con el formulario
  loginCard: {
    width: '80%',
    padding: appSpacing.large,
    borderRadius: appRadius.medium,
    backgroundColor: appColors.loginCardPink,
  },
  welcomeTitleText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    color: appColors.textDark,
    marginBottom: appSpacing.large,
  },
  // Campo de texto (correo / contraseña)
  inputField: {
    height: 36,
    paddingHorizontal: appSpacing.medium,
    marginBottom: appSpacing.medium,
    borderRadius: appRadius.small,
    borderWidth: 1,
    borderColor: appColors.borderGray,
    backgroundColor: appColors.screenBackground,
    fontSize: 13,
  },
  // Botón "Ingresa"
  submitButton: {
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: appRadius.small,
    backgroundColor: appColors.panelBackgroundLightGray,
    marginTop: appSpacing.small,
  },
  submitButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: appColors.textDark,
  },
  // Texto inferior con enlace de registro
  registerPromptText: {
    marginTop: appSpacing.medium,
    textAlign: 'center',
    fontSize: 11,
    color: appColors.textMuted,
  },
});
