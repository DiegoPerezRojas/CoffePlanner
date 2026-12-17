// ProductCatalogRowTestScreen.tsx
// Pantalla TEMPORAL para probar ProductCatalogRow.
// Muestra una lista de filas y, arriba, qué botón se ha pulsado.
// Se puede borrar cuando el catálogo esté conectado a la pantalla real.

import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
// Ajusta esta ruta a donde esté tu ProductCatalogRow
import ProductCatalogRow from '@/components/ProductCatalog/ProductCatalogRow';

// Productos de ejemplo (el tercero tiene textos largos para probar el recorte)
const sampleCatalogProducts = [
  {
    id: 1,
    name: 'Café con leche',
    price: '2,50€',
    stock: '120 u',
    description: 'Café espresso con leche vaporizada',
    imageUri: null as string | null,
  },
  {
    id: 2,
    name: 'Croissant',
    price: '1,80€',
    stock: '45 u',
    description: 'Croissant de mantequilla recién horneado',
    imageUri: null as string | null,
  },
  {
    id: 3,
    name: 'Tarta de queso con frutos rojos',
    price: '4,90€',
    stock: '8 u',
    description:
      'Tarta de queso cremosa con base de galleta y mermelada artesana de frutos rojos del bosque',
    imageUri: null as string | null,
  },
];

export default function ProductCatalogRowTestScreen() {
  // Guarda la última acción pulsada para verla en pantalla
  const [lastActionText, setLastActionText] = useState('Todavía no has pulsado ningún botón');

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#FFFFFF' }}>
      {/* Resultado de la última pulsación */}
      <Text style={{ marginBottom: 16, fontSize: 16 }}>{lastActionText}</Text>

      {/* Filas del catálogo */}
      <ScrollView>
        {sampleCatalogProducts.map((catalogProduct) => (
          <ProductCatalogRow
            key={catalogProduct.id}
            productImageUri={catalogProduct.imageUri}
            productNameText={catalogProduct.name}
            productPriceText={catalogProduct.price}
            productStockText={catalogProduct.stock}
            productDescriptionText={catalogProduct.description}
            onPreviewPress={() => setLastActionText(`Vista previa de: ${catalogProduct.name}`)}
            onModifyPress={() => setLastActionText(`Modificar: ${catalogProduct.name}`)}
          />
        ))}
      </ScrollView>
    </View>
  );
}