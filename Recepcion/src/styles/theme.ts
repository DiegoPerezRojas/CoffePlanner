// theme.ts
// Valores visuales compartidos por todas las pantallas de CoffeePlanner.

// Paleta de colores de la aplicación
export const appColors = {
  primaryColor: '#056CF2 ',
  primaryColor2: '#6F4E37', // Color principal (marca)
  secondary: '#A3D952',
  accentOrange: '#E8A26B', // Etiquetas / barras de estado

  screenBackground: '#F2F2F2', // Fondo general de pantalla
  panelBackgroundLightGray: '#D9D9D9', // Fondo de paneles y tarjetas
  loginCardPink: '#F8D7DA', // Tarjeta del login
  border: '#172995',
  borderGray: '#C9C9C9', // Bordes finos


  successGreen: '#6CC070', // Botones de confirmación
  dangerRed: '#E5484D', // Avisos / perfil / urgencias

  overlayDark: 'rgba(0,0,0,0.55)', // Fondo oscurecido tras un modal

  text: '#2E2E2E',
  textSecondary: '',
  textDark: '#1E1E1E', // Texto principal
  textMuted: '#7A7A7A', // Texto secundario
};

// Escala de espaciados para mantener coherencia
export const appSpacing = {
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  extraLarge: 24,
};

// Radios de borde reutilizables
export const appRadius = {
  small: 4,
  medium: 8,
  large: 16,
  circle: 999,
};
export const Typography = {
  title: 28,
  subtitle: 22,
  heading: 18,
  body: 16,
  small: 14,
  caption: 12,
};
