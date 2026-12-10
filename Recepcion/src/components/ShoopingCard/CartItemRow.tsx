// CartItemRow.tsx
// Línea del carrito: imagen, nombre, detalle, precio y cantidad.

import { Text, View } from 'react-native';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { cartItemRowStyles as styles } from './CartItemRow.style';

type CartItemRowProps = {
  productNameText: string;
  productDetailText: string; // Ej.: "Mediano · sin azúcar"
  productPriceText: string; // Ej.: "3,20 €"
  quantityValue: number;
};

export default function CartItemRow({
  productNameText,
  productDetailText,
  productPriceText,
  quantityValue,
}: CartItemRowProps) {
  return (
    <View style={styles.rowContainer}>
      {/* Imagen */}
      <View style={styles.productImagePlaceholder} />

      {/* Nombre, detalle y precio */}
      <View style={styles.productInfoColumn}>
        <Text style={styles.productNameText}>{productNameText}</Text>
        <Text style={styles.productDetailText}>{productDetailText}</Text>
        <Text style={styles.productPriceText}>{productPriceText}</Text>
      </View>

      {/* Cantidad */}
      <View style={styles.quantityColumn}>
        <QuantitySelector quantityValue={quantityValue} showLabel={false} />
        <Text style={styles.quantityCaptionText}>Cantidad</Text>
      </View>
    </View>
  );
}
