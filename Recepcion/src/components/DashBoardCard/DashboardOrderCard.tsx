// DashboardOrderCard.tsx
// Tarjeta de pedido para el dashboard. Dos variantes:
//  - compacta (por defecto): id, hora y resumen
//  - expandida (isExpanded): añade lista de productos y botón "Marcar como realizado"

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { dashboardOrderCardStyles as styles } from './DashboardOrderCard.style';

type OrderProductLine = {
  productNameText: string;
  quantityText: string; // Ej.: "x1"
};

type DashboardOrderCardProps = {
  orderIdText: string; // Ej.: "CP-1048"
  pickupTimeText: string; // Ej.: "09:30"
  statusText?: string; // Ej.: "Pendiente"
  totalPriceText: string; // Ej.: "5,80 €"
  productLines: OrderProductLine[];
  isExpanded?: boolean;
};

export default function DashboardOrderCard({
  orderIdText,
  pickupTimeText,
  statusText = 'Pendiente',
  totalPriceText,
  productLines,
  isExpanded = false,
}: DashboardOrderCardProps) {
  return (
    <View
      style={[
        styles.cardContainer,
        isExpanded ? styles.expandedWidth : styles.compactWidth,
      ]}
    >
      {/* Id del pedido e icono de abrir */}
      <View style={styles.headerRow}>
        <Text style={styles.orderIdText}>{orderIdText}</Text>
        <Text style={styles.openIconText}>⧉</Text>
      </View>

      {/* Hora de recogida y estado */}
      <View style={styles.pickupTimeBlock}>
        <Text style={styles.pickupTimeLabelText}>HORA DE RECOGIDA</Text>
        <Text style={styles.pickupTimeText}>{pickupTimeText}</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusBadgeText}>{statusText}</Text>
        </View>
      </View>

      {/* Título solo en la variante expandida */}
      {isExpanded && <Text style={styles.productsTitleText}>Productos</Text>}

      {/* Líneas de productos */}
      {productLines.map((productLine, lineIndex) => (
        <View key={lineIndex} style={styles.productLineRow}>
          <Text style={styles.productLineText}>{productLine.productNameText}</Text>
          <Text style={styles.productLineText}>{productLine.quantityText}</Text>
        </View>
      ))}

      {/* Total */}
      <Text style={styles.totalPriceText}>{totalPriceText}</Text>

      {/* Botón solo en la variante expandida */}
      {isExpanded && (
        <TouchableOpacity style={styles.markAsDoneButton}>
          <Text style={styles.markAsDoneButtonText}>✓ Marcar como realizado</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
