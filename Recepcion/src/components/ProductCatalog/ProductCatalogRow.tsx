// ProductCatalogRow.tsx
// Fila del catálogo: imagen, nombre, precio, cantidad, descripción y acciones.
//  - Cada dato tiene una barra de color arriba con su título y el valor debajo
//  - "Vista Previa" va en la misma fila de títulos, con la misma altura que las barras
//  - Si un texto es largo, salta de línea y la fila crece en vertical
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

// Celda de datos: barra de color con el título arriba y el valor debajo
type CatalogDataCellProps = {
  cellStyle: StyleProp<ViewStyle>; // Define el ancho relativo de la celda
  headerText: string; // Título que va en la barra de color
  valueText: string; // Valor que va debajo (sin límite de líneas: la fila crece en alto)
};

function CatalogDataCell({ cellStyle, headerText, valueText }: CatalogDataCellProps) {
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
        <Text style={styles.cellValueText}>{valueText}</Text>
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
      />

      {/* Acciones: "Vista Previa" a la altura de los títulos y "Modificar" a la de los valores */}
      <View style={styles.actionsCell}>
        <View style={styles.actionsHeaderArea}>
          <TouchableOpacity onPress={onPreviewPress} hitSlop={previewHitSlop}>
            <Text style={styles.previewTitleText}>Vista Previa</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsValueArea}>
          <TouchableOpacity style={styles.modifyButton} onPress={onModifyPress}>
            <Text style={styles.modifyButtonText}>Modificar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}