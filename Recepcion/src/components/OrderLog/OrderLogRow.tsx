// OrderLogRow.tsx
// Fila del histórico de pedidos: id, fecha/hora, estado, resumen y precio.

import React from 'react';
import { View, Text } from 'react-native';
import { orderLogRowStyles as styles } from './OrderLogRow.style';

type OrderLogRowProps = {
  orderIdText: string; // Ej.: "CP-1048"
  orderDateText: string; // Ej.: "12 nov 2026"
  orderTimeText: string; // Ej.: "10:15"
  orderStatusText: string; // Ej.: "Cancelado"
  itemsSummaryText: string; // Ej.: "1 Café con leche, 1 Croissant"
  totalPriceText: string; // Ej.: "5,80 €"
  pickupInfoText: string; // Ej.: "Recogido a las 10:30"
};

export default function OrderLogRow({
  orderIdText,
  orderDateText,
  orderTimeText,
  orderStatusText,
  itemsSummaryText,
  totalPriceText,
  pickupInfoText,
}: OrderLogRowProps) {
  return (
    <View style={styles.rowContainer}>
      {/* Parte superior: id, fecha y estado */}
      <View style={styles.topRow}>
        <Text style={styles.orderIdText}>{orderIdText}</Text>

        <View style={styles.dateTimeColumn}>
          <Text style={styles.dateText}>{orderDateText}</Text>
          <Text style={styles.timeText}>{orderTimeText}</Text>
        </View>

        <View style={styles.statusBadge}>
          <Text style={styles.statusBadgeText}>{orderStatusText}</Text>
        </View>
      </View>

      {/* Resumen de productos */}
      <Text style={styles.itemsSummaryText}>{itemsSummaryText}</Text>

      {/* Parte inferior: precio, recogida y enlace a detalle */}
      <View style={styles.bottomRow}>
        <Text style={styles.totalPriceText}>{totalPriceText}</Text>
        <Text style={styles.pickupInfoText}>{pickupInfoText}</Text>
        <Text style={styles.viewDetailsText}>Ver detalle ›</Text>
      </View>
    </View>
  );
}
