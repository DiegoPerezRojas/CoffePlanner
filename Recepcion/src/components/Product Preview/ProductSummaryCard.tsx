// ProductSummaryCard.tsx
// Tarjeta mediana de producto: imagen, nombre, precio, descripción,
// tamaños, cantidad y botón "Añadir al carrito". Solo visual.

import { Text, TouchableOpacity, View } from 'react-native';
import SizeChipsRow from '../Chips/SizeChipsRow';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { productSummaryCardStyles as styles } from './ProductSummaryCard.style';

type ProductSummaryCardProps = {
  productNameText: string;
  productPriceText: string; // Ej.: "100,30 €"
  productDescriptionText: string;
  cartTotalText: string; // Ej.: "200,20€"
  quantityValue?: number;
};

export default function ProductSummaryCard({
  productNameText,
  productPriceText,
  productDescriptionText,
  cartTotalText,
  quantityValue = 1,
}: ProductSummaryCardProps) {
  return (
    <View style={styles.cardContainer}>
      {/* Imagen del producto */}
      <View style={styles.productImageBand} />

      {/* Nombre y precio */}
      <View style={styles.nameAndPriceRow}>
        <Text style={styles.productNameText}>{productNameText}</Text>
        <Text style={styles.productPriceText}>{productPriceText}</Text>
      </View>

      {/* Descripción */}
      <Text style={styles.productDescriptionText}>{productDescriptionText}</Text>

      {/* Tamaños disponibles */}
      <View style={styles.blockSpacing}>
        <Text style={styles.sectionLabelText}>Tamaño</Text>
        <SizeChipsRow />
      </View>

      {/* Cantidad */}
      <View style={styles.blockSpacing}>
        <QuantitySelector quantityValue={quantityValue} textColor="#FFFFFF" />
      </View>

      {/* Botón de añadir al carrito con el total */}
      <TouchableOpacity style={styles.addToCartButton}>
        <Text style={styles.addToCartButtonText}>Añadir al carrito . {cartTotalText}</Text>
      </TouchableOpacity>
    </View>
  );
}
