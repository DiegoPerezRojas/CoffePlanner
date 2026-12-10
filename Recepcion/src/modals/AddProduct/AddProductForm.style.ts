// AddProductForm.style.ts
// Estilos del formulario "Añadir producto" (variantes con y sin stock).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const addProductFormStyles = StyleSheet.create({
  // Panel gris que contiene el formulario
  formContainer: {
    padding: appSpacing.medium,
    borderRadius: appRadius.small,
    backgroundColor: appColors.panelBackgroundLightGray,
  },
  // Título + botón de cerrar
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: appSpacing.small,
  },
  formTitleText: {
    fontSize: 11,
    color: appColors.textDark,
  },
  closeIconText: {
    fontSize: 16,
    color: appColors.textDark,
  },
  // Zona blanca de imagen (borde punteado)
  imageUploadArea: {
    height: 70,
    marginBottom: appSpacing.medium,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: appColors.textMuted,
    backgroundColor: '#FFFFFF',
  },
  // Cuerpo con tres columnas
  columnsRow: {
    flexDirection: 'row',
  },
  leftColumn: { flex: 1.2, marginRight: appSpacing.medium },
  middleColumn: { flex: 1.2, marginRight: appSpacing.medium },
  rightColumn: { flex: 1, justifyContent: 'flex-end' },
  // Etiquetas y campos
  fieldLabelText: {
    fontSize: 7,
    color: appColors.textDark,
    marginBottom: 2,
  },
  textInputField: {
    height: 20,
    paddingHorizontal: appSpacing.small,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
    fontSize: 8,
  },
  descriptionInputField: {
    height: 40,
    paddingHorizontal: appSpacing.small,
    paddingTop: 4,
    marginBottom: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: '#FFFFFF',
    fontSize: 6,
    textAlignVertical: 'top',
  },
  categoryDropdownField: {
    height: 20,
    paddingHorizontal: appSpacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
  },
  // Fila "Producto con Stock" + botón verde Añadir
  stockToggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  stockOptionTitleText: {
    fontSize: 8,
    color: appColors.textDark,
  },
  addStockBadge: {
    paddingHorizontal: appSpacing.small,
    paddingVertical: 1,
    borderRadius: appRadius.small,
    backgroundColor: appColors.successGreen,
  },
  addStockBadgeText: {
    fontSize: 7,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  // Etiqueta roja "Cancelar" de la variante con stock
  cancelStockBadge: {
    paddingHorizontal: appSpacing.small,
    paddingVertical: 1,
    borderRadius: appRadius.small,
    backgroundColor: appColors.dangerRed,
  },
  helperText: {
    fontSize: 6,
    color: appColors.textMuted,
    marginBottom: appSpacing.small,
  },
  // Fila "Producto disponible" con interruptor
  availabilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  allergensButton: {
    height: 18,
    marginTop: appSpacing.small,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: appRadius.circle,
    backgroundColor: '#FFFFFF',
  },
  allergensButtonText: {
    fontSize: 7,
    fontWeight: '700',
  },
  // Botón verde "Guardar Producto"
  saveProductButton: {
    paddingVertical: appSpacing.medium,
    alignItems: 'center',
    borderRadius: appRadius.small,
    backgroundColor: appColors.successGreen,
  },
  saveProductButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
