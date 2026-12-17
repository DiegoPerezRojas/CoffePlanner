// CartItemRow.tsx
// Línea del carrito: imagen, nombre, detalle, precio y cantidad.
//  - La cantidad la controla el padre (quantityValue) y se cambia con
//    onIncreaseQuantity / onDecreaseQuantity
//  - La cantidad mínima es 1: al llegar a ella, ⊖ queda atenuado y bloqueado
//  - Nombre, detalle y precio se muestran siempre en una sola línea

import { Text, View } from 'react-native';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { cartItemRowStyles as styles } from './CartItemRow.style';

// Cantidad mínima que puede tener una línea del carrito
const minimumCartQuantity = 1;

// Tamaño de los iconos − y + del selector y del número, dentro del carrito
const quantityIconSize = 25;
const quantityValueFontSize = 30;

type CartItemRowProps = {
  productNameText: string;
  productDetailText: string; // Ej.: "Mediano · sin azúcar"
  productPriceText: string; // Ej.: "3,20 €"
  quantityValue: number;
  onIncreaseQuantity?: () => void; // El padre suma 1 a la cantidad
  onDecreaseQuantity?: () => void; // El padre resta 1 a la cantidad
};

export default function CartItemRow({
  productNameText,
  productDetailText,
  productPriceText,
  quantityValue,
  onIncreaseQuantity,
  onDecreaseQuantity,
}: CartItemRowProps) {
  return (
    <View style={styles.rowContainer}>
      {/* Imagen */}
      <View style={styles.productImagePlaceholder} />

      {/* Nombre, detalle y precio: una línea cada uno, con "…" si no caben */}
      <View style={styles.productInfoColumn}>
        <Text style={styles.productNameText} numberOfLines={1} ellipsizeMode="tail">
          {productNameText}
        </Text>
        <Text style={styles.productDetailText} numberOfLines={1} ellipsizeMode="tail">
          {productDetailText}
        </Text>
        <Text style={styles.productPriceText} numberOfLines={1} ellipsizeMode="tail">
          {productPriceText}
        </Text>
      </View>

      {/* Cantidad */}
      <View style={styles.quantityColumn}>
        <QuantitySelector
          quantityValue={quantityValue}
          showLabel={false}
          iconSize={quantityIconSize}
          valueFontSize={quantityValueFontSize}
          isDecreaseDisabled={quantityValue <= minimumCartQuantity}
          onDecrease={onDecreaseQuantity}
          onIncrease={onIncreaseQuantity}
        />
        <Text style={styles.quantityCaptionText} numberOfLines={1}>
          Cantidad
        </Text>
      </View>
    </View>
  );
}