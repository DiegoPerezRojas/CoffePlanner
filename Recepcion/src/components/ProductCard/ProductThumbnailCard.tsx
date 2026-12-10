// ProductThumbnailCard.tsx
// Tarjeta compacta de producto: imagen, nombre y botón "+" para añadir.

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { productThumbnailCardStyles as styles } from './ProductThumbnailCard.style';

type ProductThumbnailCardProps = {
  productNameText: string;
};

export default function ProductThumbnailCard({ productNameText }: ProductThumbnailCardProps) {
  return (
    <View style={styles.cardContainer}>
      {/* Imagen del producto (sustituir por <Image />) */}
      <View style={styles.productImagePlaceholder} />

      {/* Franja inferior con nombre y botón */}
      <View style={styles.footerBar}>
        <Text style={styles.productNameText} numberOfLines={2}>
          {productNameText}
        </Text>
        <TouchableOpacity style={styles.addCircleButton}>
          <Text style={styles.addCircleButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
