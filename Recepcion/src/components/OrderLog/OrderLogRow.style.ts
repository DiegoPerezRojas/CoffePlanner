// OrderLogRow.style.ts
// Estilos de una fila del histórico de pedidos ("Pedido Log").

import { StyleSheet } from 'react-native';
import { appColors, appRadius, appSpacing } from '../../styles/theme';

export const orderLogRowStyles = StyleSheet.create({
  rowContainer: {
    padding: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: '#3A3A3A',
  },
  // Fila superior: id a la izquierda, fecha en el centro, estado a la derecha
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderIdText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  dateTimeColumn: {
    alignItems: 'center',
  },
  dateText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timeText: {
    fontSize: 8,
    color: '#FFFFFF',
  },
  // Etiqueta de estado (por defecto roja: "Cancelado")
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: appSpacing.small,
    borderRadius: appRadius.small,
    backgroundColor: appColors.dangerRed,
  },
  statusBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  itemsSummaryText: {
    fontSize: 8,
    color: '#FFFFFF',
    marginTop: appSpacing.extraSmall,
    marginBottom: appSpacing.extraSmall,
  },
  // Línea fina separadora + fila inferior
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: appSpacing.extraSmall,
    borderTopWidth: 1,
    borderTopColor: appColors.textMuted,
  },
  totalPriceText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pickupInfoText: {
    fontSize: 7,
    color: '#FFFFFF',
  },
  viewDetailsText: {
    fontSize: 7,
    color: appColors.textMuted,
    textDecorationLine: 'underline',
  },
});
