// ProductPreviewCardTestScreen.tsx
// Pantalla de prueba: tamaño, cantidad y total funcionan con estado local.

import ProductPreviewCard from '@/components/Product Preview/ProductPreviewCard';
import { useState } from 'react';
import { View } from 'react-native';

const unitPrice = 100.3; // Precio unitario de ejemplo

export default function ProductPreviewCardTestScreen() {
  const [quantityValue, setQuantityValue] = useState(1);
  const [selectedSizeName, setSelectedSizeName] = useState<string | undefined>(undefined);

  const totalText = `${(unitPrice * quantityValue).toFixed(2).replace('.', ',')}€`;

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#CCCCCC' }}>
      <ProductPreviewCard
        productNameText="Cafe con leche"
        productPriceText="100,30 €"
        productDescriptionText="DescripcióndwdwdddddddddddddddDescripcióndwdwddddddddddddddddd"
        cartTotalText={totalText}
        productImageUri="https://picsum.photos/400/300"
        quantityValue={quantityValue}
        selectedSizeName={selectedSizeName}
        onSizePress={setSelectedSizeName}
        onDecreaseQuantity={() => setQuantityValue((q) => Math.max(1, q - 1))}
        onIncreaseQuantity={() => setQuantityValue((q) => q + 1)}
        onAddToCartPress={() => console.log('Añadido', quantityValue, selectedSizeName)}
      />
    </View>
  );
}