// AddProductForm.tsx
// Formulario visual "Añadir producto". Dos variantes mediante hasStockEnabled:
//  - false: aparece "Producto con Stock" con el botón verde "Añadir"
//  - true : aparece el campo "Stock disponible" con la etiqueta roja "Cancelar"
// Sin lógica de guardado.

import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Switch } from 'react-native';
import { addProductFormStyles as styles } from './AddProductForm.style';

type AddProductFormProps = {
  hasStockEnabled?: boolean; // Variante con campo de stock
};

export default function AddProductForm({ hasStockEnabled = false }: AddProductFormProps) {
  return (
    <View style={styles.formContainer}>
      {/* Título y botón de cerrar */}
      <View style={styles.titleRow}>
        <Text style={styles.formTitleText}>Añadir producto</Text>
        <Text style={styles.closeIconText}>⊗</Text>
      </View>

      {/* Zona de imagen del producto */}
      <View style={styles.imageUploadArea} />

      <View style={styles.columnsRow}>
        {/* Columna izquierda: nombre, descripción y categoría */}
        <View style={styles.leftColumn}>
          <Text style={styles.fieldLabelText}>Nombre del producto</Text>
          <TextInput style={styles.textInputField} placeholder="Café rico" />

          <Text style={styles.fieldLabelText}>Descripción</Text>
          <TextInput
            style={styles.descriptionInputField}
            placeholder="Lorem ipsum dolor sit amet consectetur..."
            multiline
          />

          <Text style={styles.fieldLabelText}>Categoría</Text>
          <View style={styles.categoryDropdownField}>
            <Text>▲</Text>
          </View>
        </View>

        {/* Columna central: precio, stock, disponibilidad y alérgenos */}
        <View style={styles.middleColumn}>
          <Text style={styles.fieldLabelText}>Precio (€)</Text>
          <TextInput
            style={styles.textInputField}
            placeholder="13,00 €"
            keyboardType="numeric"
          />

          {hasStockEnabled ? (
            // Variante con campo de stock y etiqueta "Cancelar"
            <>
              <View style={styles.stockToggleRow}>
                <Text style={styles.fieldLabelText}>Stock disponible</Text>
                <View style={styles.cancelStockBadge}>
                  <Text style={styles.addStockBadgeText}>Cancelar</Text>
                </View>
              </View>
              <TextInput style={styles.textInputField} placeholder="13" keyboardType="numeric" />
            </>
          ) : (
            // Variante sin stock: texto y botón "Añadir"
            <View style={styles.stockToggleRow}>
              <Text style={styles.stockOptionTitleText}>Producto con Stock</Text>
              <View style={styles.addStockBadge}>
                <Text style={styles.addStockBadgeText}>Añadir</Text>
              </View>
            </View>
          )}

          {/* Interruptor de disponibilidad */}
          <View style={styles.availabilityRow}>
            <View>
              <Text style={styles.stockOptionTitleText}>Producto disponible</Text>
              <Text style={styles.helperText}>Visible para clientes</Text>
            </View>
            <Switch value={false} disabled />
          </View>

          {/* Botón de alérgenos */}
          <TouchableOpacity style={styles.allergensButton}>
            <Text style={styles.allergensButtonText}>Alérgenos ▦</Text>
          </TouchableOpacity>
          <Text style={styles.helperText}>0 alérgenos seleccionados</Text>
        </View>

        {/* Columna derecha: guardar */}
        <View style={styles.rightColumn}>
          <TouchableOpacity style={styles.saveProductButton}>
            <Text style={styles.saveProductButtonText}>Guardar{'\n'}Producto</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
