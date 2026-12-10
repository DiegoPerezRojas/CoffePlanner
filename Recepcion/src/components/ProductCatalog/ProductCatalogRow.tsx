// ProductCatalogRow.tsx
// Fila del catálogo: imagen, nombre, precio, cantidad, descripción y acciones.

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { productCatalogRowStyles as styles } from './ProductCatalogRow.style';

type ProductCatalogRowProps = {
  productNameText: string;
  productPriceText: string; // Ej.: "98,00€"
  productStockText: string; // Ej.: "120 u"
  productDescriptionText: string;
};

export default function ProductCatalogRow({
  productNameText,
  productPriceText,
  productStockText,
  productDescriptionText,
}: ProductCatalogRowProps) {
  return (
    <View style={styles.rowContainer}>
      {/* Imagen */}
      <View style={styles.imageCell}>
        <View style={styles.productImagePlaceholder} />
      </View>

      {/* Nombre */}
      <View style={styles.nameCell}>
        <Text style={styles.columnHeaderText}>nombre producto</Text>
        <Text style={styles.cellValueText}>{productNameText}</Text>
      </View>

      {/* Precio */}
      <View style={styles.priceCell}>
        <Text style={styles.columnHeaderText}>Precio</Text>
        <Text style={styles.cellValueText}>{productPriceText}</Text>
      </View>

      {/* Cantidad en stock */}
      <View style={styles.stockCell}>
        <Text style={styles.columnHeaderText}>Cantidad</Text>
        <Text style={styles.cellValueText}>{productStockText}</Text>
      </View>

      {/* Descripción */}
      <View style={styles.descriptionCell}>
        <Text style={styles.columnHeaderText}>Descripción</Text>
        <Text style={styles.cellValueText} numberOfLines={2}>
          {productDescriptionText}
        </Text>
      </View>

      {/* Acciones: vista previa y modificar */}
      <View style={styles.actionsCell}>
        <Text style={styles.previewTitleText}>Vista Previa</Text>
        <TouchableOpacity style={styles.modifyButton}>
          <Text style={styles.modifyButtonText}>Modificar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
