// LoginScreen.style.ts
// Estilos de la pantalla de inicio de sesión.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const loginScreenStyles = StyleSheet.create({

  // Tarjeta rosa con el formulario
  loginCard: {
    width: '80%',
    height: '60%',
    padding: appSpacing.large,
    borderRadius: 26,
    backgroundColor: appColors.CardBackground,
    justifyContent: 'center',
    // Sombra
    shadowColor: "#969595",
    shadowOffset: {
      width: 5,  // Desplazamiento hacia la derecha
      height: 5, // Desplazamiento hacia abajo
    },
    shadowOpacity: 0.4,
    shadowRadius: 2,

    // Sombra para Android
    elevation: 6,

  },
  welcomeTitleText: {
    fontSize: 38,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    color: appColors.textDark,
    marginBottom: '10%',
    padding: 4,
  },
  // Campo de texto (correo / contraseña)
  inputField: {
    height: 36,
    paddingHorizontal: appSpacing.medium,
    marginBottom: appSpacing.medium,
    borderRadius: appRadius.medium,
    borderWidth: 1,
    borderColor: appColors.border,
    backgroundColor: appColors.backgroundColor,
    fontSize: 18,
    fontFamily: "Inter_300Light,",
  },
  // Botón "Ingresa"
  submitButton: {
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: appRadius.circle,
    backgroundColor: appColors.backgroundColor,
    marginTop: appSpacing.small,

    fontFamily: "Inter_300Light,",
    fontSize: 14,
    color: appColors.text,
  },
  submitButtonText: {
    fontSize: 27,
    color: appColors.text,
    fontFamily: "Inter_700Bold"
  },
  // Texto inferior con enlace de registro
  registerPromptText: {
    marginTop: appSpacing.medium,
    textAlign: 'center',
    fontSize: 12,
    color: appColors.text,
    fontFamily: "Inter_400Regular",
  },
  linkText: {
    fontSize: 14,
    color: appColors.textSecondary,
    textAlign: 'center',
    cursor: "pointer",
    fontFamily: "Inter_400Regular",
  }
});
