// DashboardOrderCard.style.ts
// Estilos de la tarjeta de pedido del dashboard (compacta y expandida).

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const dashboardOrderCardStyles = StyleSheet.create({
  cardContainer: {
    padding: appSpacing.small,
    borderRadius: appRadius.medium,
    backgroundColor: '#3A3A3A',
  },
  // Ancho distinto según la variante
  compactWidth: { width: 100 },
  expandedWidth: { width: 170 },
  // Fila: id + icono de abrir
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderIdText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  openIconText: {
    fontSize: 11,
    color: '#FFFFFF',
  },
  // Bloque con la hora grande y la etiqueta naranja
  pickupTimeBlock: {
    alignItems: 'center',
    marginVertical: appSpacing.small,
  },
  pickupTimeLabelText: {
    fontSize: 6,
    color: appColors.borderGray,
  },
  pickupTimeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statusBadge: {
    paddingVertical: 1,
    paddingHorizontal: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: appColors.accentOrange,
  },
  statusBadgeText: {
    fontSize: 7,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  // Lista de productos
  productsTitleText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: appSpacing.small,
    marginBottom: appSpacing.extraSmall,
  },
  productLineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productLineText: {
    fontSize: 8,
    color: '#FFFFFF',
  },
  totalPriceText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: appSpacing.extraSmall,
  },
  // Botón verde "Marcar como realizado"
  markAsDoneButton: {
    marginTop: appSpacing.small,
    paddingVertical: 4,
    alignItems: 'center',
    borderRadius: appRadius.small,
    backgroundColor: appColors.successGreen,
  },
  markAsDoneButtonText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
