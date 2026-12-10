// LoginScreen.style.ts
// Estilos de la pantalla de inicio de sesión.

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const loginScreenStyles = StyleSheet.create({
  // Pantalla completa dividida en dos mitades
  screenContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: appColors.CardBackground,
  },
  // Mitad izquierda: logotipo grande de la marca
  brandingHalf: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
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
    backgroundColor: appColors.backgroundColor,
  },
  Logo: {
    height:400,
    marginTop:'-25%'

  },
  Image1: {
    position: "absolute",
    top: '65%',
    right: -100,
    height: 300,
  },
  Image2: {
    position: "absolute",
    top: '-5%',
    right: -10,
    height: 350,
  },
  Sphere1: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#056CF2",
    bottom: -110,
    left: -50,
    opacity: 0.8,
  },
  Sphere2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#A3D952",
    bottom: -80,
    right: -70,
    opacity: 0.5,

  }
});
