// HeaderBar.style.ts
// Estilos de la cabecera superior compartida por todas las pantallas.

import { appColors, appRadius, appSpacing } from '@/styles/theme';
import { StyleSheet } from 'react-native';

export const headerBarStyles = StyleSheet.create({
  // Contenedor principal: logo a la izquierda, navegación y perfil a la derecha
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: appSpacing.large,
    paddingVertical: appSpacing.small,
    backgroundColor: appColors.backgroundColor,
    borderBottomWidth: 1.5,
    borderBottomColor: appColors.secondary,
    height: '12%'
  },
  // Grupo del logotipo + nombre de la app
  brandGroup: {
    width: '30%',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: appSpacing.extraLarge, // sube este valor si quieres más margen
  },
  // Cuadrado que representa el logo (sustituir por <Image />)
  brandLogoPlaceholder: {
    width: 75,
    height: 75,
    marginRight: appSpacing.small,
  },
  brandNameText: {
    flexShrink: 1,
    fontSize: 38,
    fontFamily: "Inter_400Regular",
    color: appColors.primaryColor,
    marginStart: '3%'
  },
  navigationGroup: {
    width: '70%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '5%'
  },
  navigationLinksContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginLeft: '7%'
  },
  navigationItemText: {
    fontSize: 25,
    fontFamily: 'Inter_700Bold',
    color: appColors.textDark,
    cursor: "pointer"
  },
  // Enlace de la sección activa
  navigationItemActiveText: {
    color: appColors.secondary,
    textDecorationLine: 'underline',
  },
  // Círculo del perfil de usuario (borde rojo como en el diseño)
  profileCircle: {
    width: 55,
    height: 55,
    borderRadius: appRadius.circle,
    borderWidth: 2.5,
    borderColor: appColors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginEnd: '4%'
  },
  profileCircleText: {
    fontSize: 30,
  },
});
