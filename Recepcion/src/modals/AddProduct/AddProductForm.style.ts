// AddProductForm.style.ts
// Estilos del formulario "Añadir producto".

import { Dimensions, StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

const screenWidth = Dimensions.get('window').width;

export const addProductFormStyles = StyleSheet.create({
  formContainer: {
    width: screenWidth * 0.9,
    alignSelf: 'center',
    padding: appSpacing.medium,
    borderRadius: appRadius.medium,
    backgroundColor: appColors.panelBackgroundLightGray
  },

  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: appSpacing.small,
  },

  formTitleText: {
    fontSize: 22,
    color: appColors.textDark,
    fontFamily: "Inter_400Regular"
  },

  closeIcon: {
    height: 32,
    width: 55,
    color: appColors.textDark,
  },

  // Zona de imagen: ahora es pulsable y centra su contenido
  imageUploadArea: {
    height: 210,
    width: 650,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: appSpacing.medium,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: appColors.textMuted,
    borderRadius: appRadius.small,
    backgroundColor: '#FFFFFF',
  },

  // Texto cuando todavía no hay imagen
  imageUploadPlaceholderText: {
    fontSize: 14,
    color: appColors.textMuted,
    fontFamily: "Inter_400Regular"
  },

  // Imagen elegida: ocupa todo el cuadro
  selectedImagePreview: {
    width: '100%',
    height: '100%',
  },

  columnsRow: {
    flexDirection: 'row',
  },

  // zIndex alto: la lista de categorías debe quedar por encima de las otras columnas
  leftColumn: { flex: 1.2, marginRight: appSpacing.medium, zIndex: 20 },
  middleColumn: { flex: 1.2, marginRight: appSpacing.medium },
  // Stock arriba y botón de guardar abajo
  rightColumn: { flex: 1, justifyContent: 'space-between' },

  fieldLabelText: {
    fontSize: 14,
    color: appColors.textDark,
    marginBottom: 3,
    marginTop: 8,
    fontFamily: "Inter_600SemiBold"
  },

  textInputField: {
    height: 28,
    width: '90%',
    paddingHorizontal: appSpacing.small,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    fontFamily: "Inter_400Regular"
  },

  descriptionInputField: {
    height: 60,
    width: '90%',
    paddingHorizontal: appSpacing.small,
    paddingTop: 5,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: '#FFFFFF',
    fontSize: 10,
    textAlignVertical: 'top',
  },

  // Contenedor del selector: sirve de referencia para colocar la lista flotante
  categoryDropdownWrapper: {
    width: '90%',
    zIndex: 20,
  },

  // Selector de categoría: texto a la izquierda, flecha a la derecha
  categoryDropdownField: {
    height: 28,
    width: '100%',
    paddingHorizontal: appSpacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
  },

  categorySelectedText: {
    fontSize: 14,
    color: appColors.textDark,
    fontFamily: "Inter_400Regular"
  },

  categoryPlaceholderText: {
    fontSize: 14,
    color: appColors.textMuted,
    fontFamily: "Inter_400Regular"
  },

  // Lista de opciones flotante: "pestaña" por encima del resto del formulario
  categoryOptionsList: {
    position: 'absolute',
    bottom: 32,   // se abre hacia arriba (selector 28 + 4 de separación); usa top: 32 para abrir hacia abajo
    left: 0,
    right: 0,
    maxHeight: 150,
    borderRadius: appRadius.small,
    borderWidth: 1,
    borderColor: appColors.borderGray,
    backgroundColor: '#FFFFFF',
    zIndex: 20,
    elevation: 20, // necesario en Android para que quede por encima
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  categoryOptionItem: {
    paddingVertical: 8,
    paddingHorizontal: appSpacing.small,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: appColors.borderGray,
  },

  categoryOptionText: {
    fontSize: 14,
    color: appColors.textDark,
    fontFamily: "Inter_400Regular"
  },

  // Botón verde "Añadir": misma altura, ancho y margen que los campos de texto
  addStockBadge: {
    height: 28,
    width: '70%',
    marginBottom: appSpacing.small,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: appRadius.circle,
    backgroundColor: appColors.successGreen,
  },

  // Botón rojo "Eliminar" (sustituye a "Añadir" cuando el stock está activo)
  removeStockBadge: {
    height: 28,
    width: '70%',
    marginBottom: appSpacing.small,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: appRadius.circle,
    backgroundColor: appColors.dangerRed,
  },

  stockBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  helperText: {
    marginTop: 4,
    fontFamily: "Inter_200ExtraLight",
    color: appColors.textMuted,
    marginBottom: appSpacing.small,
  },

  // "Producto disponible": fila más alta y con textos e interruptor mayores
  availabilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: appSpacing.medium,
    marginBottom: appSpacing.small,
    paddingRight: appSpacing.large,
  },

  availabilityTitleText: {
    fontSize: 13,
    color: appColors.textDark,
    fontFamily: "Inter_600SemiBold"
  },

  availabilityHelperText: {
    fontSize: 13,
    color: appColors.textMuted,
    fontFamily: "Inter_400Regular"
  },

  // El interruptor se agranda con scale
  availabilitySwitch: {
    transform: [{ scale: 1.3 }],
  },

  allergensButton: {
    height: 30,
    marginTop: appSpacing.small,
    flexDirection: 'row',      // texto e imagen en la misma línea
    alignItems: 'center',      // centrados en vertical
    justifyContent: 'space-around',  // centrados en horizontal
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
  },
  allergenIcon: {
    height:25,
    marginRight:20
  },

  allergensButtonText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold"
  },

  // Botón de guardar más alto (paddingVertical 6 -> 24)
  saveProductButton: {
    width: '85%',
    alignSelf: 'center',
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: appRadius.large,
    backgroundColor: appColors.successGreen,
  },

  saveProductButtonText: {
    fontSize: 25,
    fontFamily: "Inter_600SemiBold",
    color: '#FFFFFF',
    textAlign: 'center',
  },

  // Capa donde se coloca el selector de alérgenos (encima del formulario, abajo)
  allergenOverlay: {
    position: 'absolute',
    left: appSpacing.medium,
    right: appSpacing.medium,
    bottom: appSpacing.medium,
    zIndex: 10,
    elevation: 10,
  },
});