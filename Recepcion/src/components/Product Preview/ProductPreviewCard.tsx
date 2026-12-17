// ProductPreviewCard.tsx
// Vista previa de un producto.

import { Image, Text, TouchableOpacity, View } from 'react-native';
import SizeChipsRow from '../Chips/SizeChipsRow';
import QuantitySelector from '../QuantitySelector/QuantitySelector';
import { productPreviewCardStyles as styles } from './ProductPreviewCard.style';

type ProductPreviewCardProps = {
  productNameText: string;
  productPriceText: string;
  productDescriptionText: string;
  cartTotalText: string;
  productImageUri?: string | null;
  quantityValue?: number;
  selectedSizeName?: string;
  isEditable?: boolean;
  onSizePress?: (sizeName: string) => void;
  onDecreaseQuantity?: () => void;
  onIncreaseQuantity?: () => void;
  onAddToCartPress?: () => void;
};

// Icono de edición
function EditIcon({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;

  return <Text style={styles.fieldEditIconText}>✎</Text>;
}

export default function ProductPreviewCard({
  productNameText,
  productPriceText,
  productDescriptionText,
  cartTotalText,
  productImageUri = null,
  quantityValue = 1,
  selectedSizeName,
  isEditable = false,
  onSizePress,
  onDecreaseQuantity,
  onIncreaseQuantity,
  onAddToCartPress,
}: ProductPreviewCardProps) {
  return (
    <View style={styles.cardContainer}>

      {/* Imagen del producto */}
      <View style={styles.productImageBand}>
        {productImageUri && (
          <Image
            source={{ uri: productImageUri }}
            style={styles.productImage}
            resizeMode="contain"
          />
        )}

        {isEditable && (
          <Text style={styles.imageEditIconText}>✎</Text>
        )}
      </View>

      {/* Nombre y precio */}
      <View style={styles.nameAndPriceRow}>
        <View style={styles.fieldWithIconRow}>
          <Text style={styles.productNameText}>
            {productNameText}
          </Text>
          <EditIcon isVisible={isEditable} />
        </View>

        <View style={styles.fieldWithIconRow}>
          <Text style={styles.productPriceText}>
            {productPriceText}
          </Text>
          <EditIcon isVisible={isEditable} />
        </View>
      </View>

      {/* Descripción */}
      <View style={styles.descriptionRow}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            style={styles.productDescriptionText}
            numberOfLines={undefined}
            ellipsizeMode="clip"
          >
            {productDescriptionText}
          </Text>
        </View>

        <EditIcon isVisible={isEditable} />
      </View>

      {/* Tamaños */}
      <View style={styles.sizeSection}>
        <View style={styles.sizeLabelRow}>
          <Text style={styles.sectionLabelText}>
            Tamaño
          </Text>
          <EditIcon isVisible={isEditable} />
        </View>

        <SizeChipsRow
          selectedSizeName={selectedSizeName}
          onSizePress={onSizePress}
        />
      </View>

      {/* Cantidad */}
      <View style={styles.quantitySection}>
        <QuantitySelector
          quantityValue={quantityValue}
          textColor="#FFFFFF"
          iconSize={28}
          valueFontSize={28}
          onDecrease={onDecreaseQuantity}
          onIncrease={onIncreaseQuantity}
          isDecreaseDisabled={quantityValue <= 1}
        />
      </View>

      {/* Añadir al carrito */}
      <TouchableOpacity
        style={styles.addToCartButton}
        onPress={onAddToCartPress}
      >
        <Text style={styles.addToCartButtonText}>
          Añadir al carrito . {cartTotalText}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
