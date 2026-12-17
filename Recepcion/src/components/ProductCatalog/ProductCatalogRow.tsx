// ProductCatalogRow.tsx
// Fila del catálogo: imagen, nombre, precio, cantidad, descripción y acciones.
//  - Cada dato tiene una barra azul arriba con su título y el valor debajo, sobre fondo blanco
//  - Si se pasa productImageUri se muestra la imagen; si no, un recuadro gris
//  - "Vista Previa" llama a onPreviewPress y "Modificar" llama a onModifyPress
//  - Si no se pasan funciones, los botones no hacen nada (modo solo visual)

import { Image, StyleProp, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import { productCatalogRowStyles as styles } from './ProductCatalogRow.style';

type ProductCatalogRowProps = {
  productImageUri?: string | null; // Ruta de la imagen del producto (opcional)
  productNameText: string;
  productPriceText: string; // Ej.: "98,00€"
  productStockText: string; // Ej.: "120 u"
  productDescriptionText: string;
  onPreviewPress?: () => void; // Al pulsar "Vista Previa"
  onModifyPress?: () => void; // Al pulsar "Modificar"
};

// Zona extra alrededor de "Vista Previa" para que sea más fácil pulsarla
const previewHitSlop = { top: 6, bottom: 6, left: 6, right: 6 };

// Celda de datos: barra azul con el título arriba y el valor debajo
type CatalogDataCellProps = {
  cellStyle: StyleProp<ViewStyle>; // Define el ancho relativo de la celda
  headerText: string; // Título que va en la barra azul
  valueText: string; // Valor que va debajo
  valueMaxLines?: number; // Líneas máximas del valor (por defecto 1)
};

function CatalogDataCell({ cellStyle, headerText, valueText, valueMaxLines = 1 }: CatalogDataCellProps) {
  return (
    <View style={cellStyle}>
      {/* Barra con el título */}
      <View style={styles.columnHeaderBand}>
        <Text style={styles.columnHeaderText} numberOfLines={1}>
          {headerText}
        </Text>
      </View>

      {/* Valor sobre fondo blanco */}
      <View style={styles.cellValueArea}>
        <Text style={styles.cellValueText} numberOfLines={valueMaxLines}>
          {valueText}
        </Text>
      </View>
    </View>
  );
}

export default function ProductCatalogRow({
  productImageUri,
  productNameText,
  productPriceText,
  productStockText,
  productDescriptionText,
  onPreviewPress,
  onModifyPress,
}: ProductCatalogRowProps) {
  return (
    <View style={styles.rowContainer}>
      {/* Imagen: la del producto o un recuadro gris si no hay */}
      <View style={styles.imageCell}>
        {productImageUri ? (
          <Image source={{ uri: productImageUri }} style={styles.productImage} resizeMode="cover" />
        ) : (
          <View style={styles.productImagePlaceholder} />
        )}
      </View>

      {/* Celdas de datos: nombre, precio, cantidad en stock y descripción */}
      <CatalogDataCell cellStyle={styles.nameCell} headerText="nombre producto" valueText={productNameText} />
      <CatalogDataCell cellStyle={styles.priceCell} headerText="Precio" valueText={productPriceText} />
      <CatalogDataCell cellStyle={styles.stockCell} headerText="Cantidad" valueText={productStockText} />
      <CatalogDataCell
        cellStyle={styles.descriptionCell}
        headerText="Descripción"
        valueText={productDescriptionText}
        valueMaxLines={2}
      />

      {/* Acciones: vista previa y modificar */}
      <View style={styles.actionsCell}>
        <TouchableOpacity onPress={onPreviewPress} hitSlop={previewHitSlop}>
          <Text style={styles.previewTitleText}>Vista Previa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.modifyButton} onPress={onModifyPress}>
          <Text style={styles.modifyButtonText}>Modificar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}