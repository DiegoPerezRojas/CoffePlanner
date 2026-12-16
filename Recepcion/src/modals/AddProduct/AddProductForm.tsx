// AddProductForm.tsx
// Formulario "Añadir producto" con funcionalidad:
//  - Cuadro de imagen: abre la galería y muestra la imagen elegida
//  - Botón de cerrar (arriba a la derecha): llama a onClose para salir del modal
//  - Cada campo tiene su propio estado; todos se envían con "Guardar Producto"
//  - "Producto con Stock": "Añadir" muestra el campo de stock, "Eliminar" lo quita
//  - Categoría: selector desplegable
//  - Alérgenos: abre el selector de alérgenos dentro del propio formulario

import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert, Image, ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { appColors } from '../../styles/theme';
import AllergenSelectorModal from '../Allergens/AllergenSelectorModal';
import { addProductFormStyles as styles } from './AddProductForm.style';

// Datos que el formulario entrega al guardar
export type NewProductData = {
  imageUri: string | null;
  name: string;
  description: string;
  price: string;
  categoryName: string | null;
  isAvailable: boolean;
  stockQuantity: number | null; // null si el producto no controla stock
  allergenNames: string[];
};

type AddProductFormProps = {
  onClose: () => void; // Cierra el modal que contiene el formulario
  onSaveProduct: (newProductData: NewProductData) => void; // Recibe los datos al guardar
  availableCategoryNames?: string[]; // Opciones del selector de categoría
  availableAllergenNames?: string[]; // Opciones del selector de alérgenos
};

// Valores por defecto de los selectores (sustituir por los reales)
const defaultCategoryNames = ['Café', 'Infusiones', 'Postres'];
const defaultAllergenNames = ['Gluten', 'Lácteos', 'Soja', 'Huevo', 'Frutos secos', 'Pescado'];

export default function AddProductForm({
  onClose,
  onSaveProduct,
  availableCategoryNames = defaultCategoryNames,
  availableAllergenNames = defaultAllergenNames,
}: AddProductFormProps) {
  // ---------- Estados: uno por cada cuadro del formulario ----------
  const [selectedImageUri, setSelectedImageUri] = useState<string | null>(null);
  const [productNameInput, setProductNameInput] = useState('');
  const [productDescriptionInput, setProductDescriptionInput] = useState('');
  const [productPriceInput, setProductPriceInput] = useState('');
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);
  const [isCategoryListOpen, setIsCategoryListOpen] = useState(false);
  const [isStockEnabled, setIsStockEnabled] = useState(false);
  const [productStockInput, setProductStockInput] = useState('');
  const [isProductAvailable, setIsProductAvailable] = useState(false); // true = nuevo producto disponible por defecto
  const [selectedAllergenNames, setSelectedAllergenNames] = useState<string[]>([]);
  const [isAllergenSelectorVisible, setIsAllergenSelectorVisible] = useState(false);

  // ---------- Acciones ----------

  // Abre la galería, pide permiso y guarda la imagen elegida
  const pickProductImageFromGallery = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert('Permiso necesario', 'Permite el acceso a la galería para elegir una imagen.');
      return;
    }

    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    // Si el usuario no cancela, se guarda la ruta de la imagen
    if (!pickerResult.canceled) {
      setSelectedImageUri(pickerResult.assets[0].uri);
    }
  };

  // Guarda la categoría elegida y cierra el desplegable
  const selectCategory = (categoryName: string) => {
    setSelectedCategoryName(categoryName);
    setIsCategoryListOpen(false);
  };

  // "Añadir": muestra el campo de stock
  const enableStockField = () => {
    setIsStockEnabled(true);
  };

  // "Eliminar": oculta el campo de stock y borra su valor
  const removeStockField = () => {
    setIsStockEnabled(false);
    setProductStockInput('');
  };

  // Marca o desmarca un alérgeno
  const toggleAllergenSelection = (allergenName: string) => {
    setSelectedAllergenNames((currentAllergenNames) =>
      currentAllergenNames.includes(allergenName)
        ? currentAllergenNames.filter((currentName) => currentName !== allergenName)
        : [...currentAllergenNames, allergenName]
    );
  };

  // Reúne todos los estados y los entrega al componente padre
  const saveProduct = () => {
    onSaveProduct({
      imageUri: selectedImageUri,
      name: productNameInput.trim(),
      description: productDescriptionInput.trim(),
      price: productPriceInput,
      categoryName: selectedCategoryName,
      isAvailable: isProductAvailable,
      stockQuantity: isStockEnabled ? Number(productStockInput) : null,
      allergenNames: selectedAllergenNames,
    });
  };

  // Texto del contador de alérgenos (singular / plural)
  const allergenCounterText =
    selectedAllergenNames.length === 1
      ? '1 alérgeno seleccionado'
      : `${selectedAllergenNames.length} alérgenos seleccionados`;

  return (
    <View style={styles.formContainer}>
      {/* Título y botón de cerrar */}
      <View style={styles.titleRow}>
        <Text style={styles.formTitleText}>Añadir producto</Text>
        <TouchableOpacity onPress={onClose}>
          <Image
            source={require('../../../assets/icons/cross-icon.png')}
            style={styles.closeIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Zona de imagen: al pulsar abre la galería */}
      <TouchableOpacity style={styles.imageUploadArea} onPress={pickProductImageFromGallery}>
        {selectedImageUri ? (
          <Image
            source={{ uri: selectedImageUri }}
            style={styles.selectedImagePreview}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.imageUploadPlaceholderText}>Toca para añadir una imagen</Text>
        )}
      </TouchableOpacity>

      <View style={styles.columnsRow}>
        {/* Columna izquierda: nombre, descripción y categoría */}
        <View style={styles.leftColumn}>
          <Text style={styles.fieldLabelText}>Nombre del producto</Text>
          <TextInput
            style={styles.textInputField}
            placeholder="Producto"
            value={productNameInput}
            onChangeText={setProductNameInput}
          />

          <Text style={styles.fieldLabelText}>Descripción</Text>
          <TextInput
            style={styles.descriptionInputField}
            placeholder="Texto"
            multiline
            value={productDescriptionInput}
            onChangeText={setProductDescriptionInput}
          />

          {/* Categoría: selector desplegable */}
          <Text style={styles.fieldLabelText}>Categoría</Text>
          <View style={styles.categoryDropdownWrapper}>
            <TouchableOpacity
              style={styles.categoryDropdownField}
              onPress={() => setIsCategoryListOpen((isOpen) => !isOpen)}
            >
              <Text
                style={selectedCategoryName ? styles.categorySelectedText : styles.categoryPlaceholderText}
              >
                {selectedCategoryName ?? 'Selecciona una categoría'}
              </Text>
              <Text>{isCategoryListOpen ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {/* Lista flotante de opciones, por encima del resto del formulario */}
            {isCategoryListOpen && (
              <ScrollView style={styles.categoryOptionsList} nestedScrollEnabled>
                {availableCategoryNames.map((categoryName) => (
                  <TouchableOpacity
                    key={categoryName}
                    style={styles.categoryOptionItem}
                    onPress={() => selectCategory(categoryName)}
                  >
                    <Text style={styles.categoryOptionText}>{categoryName}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        </View>

        {/* Columna central: precio, disponibilidad y alérgenos */}
        <View style={styles.middleColumn}>
          <Text style={styles.fieldLabelText}>Precio (€)</Text>
          <TextInput
            style={styles.textInputField}
            placeholder="0,00 €"
            keyboardType="decimal-pad"
            value={productPriceInput}
            // Solo números, coma y punto
            onChangeText={(text) => setProductPriceInput(text.replace(/[^0-9.,]/g, ''))}
          />

          {/* Interruptor de disponibilidad (más grande) */}
          <View style={styles.availabilityRow}>
            <View>
              <Text style={styles.availabilityTitleText}>Producto disponible</Text>
              <Text style={styles.availabilityHelperText}>Visible para clientes</Text>
            </View>
            <Switch
              style={styles.availabilitySwitch}
              value={isProductAvailable}
              onValueChange={setIsProductAvailable}
              trackColor={{ false: appColors.borderGray, true: appColors.successGreen }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* Botón de alérgenos: abre el selector */}
          <TouchableOpacity
            style={styles.allergensButton}
            onPress={() => setIsAllergenSelectorVisible(true)}
          >
            <Text style={styles.allergensButtonText}>Alérgenos </Text>
            <Image
              source={require('../../../assets/icons/allergens-icon.png')}
              style={styles.allergenIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.helperText}>{allergenCounterText}</Text>
        </View>

        {/* Columna derecha: stock arriba y guardar abajo */}
        <View style={styles.rightColumn}>
          <View>
            {/* "Producto con Stock": etiqueta y botón alineados con Nombre y Precio */}
            <Text style={styles.fieldLabelText}>Producto con Stock</Text>
            <TouchableOpacity
              style={isStockEnabled ? styles.removeStockBadge : styles.addStockBadge}
              onPress={isStockEnabled ? removeStockField : enableStockField}
            >
              <Text style={styles.stockBadgeText}>{isStockEnabled ? 'Eliminar' : 'Añadir'}</Text>
            </TouchableOpacity>

            {/* Campo de stock: aparece al pulsar "Añadir", igual que los de la izquierda */}
            {isStockEnabled && (
              <>
                <Text style={styles.fieldLabelText}>Stock disponible</Text>
                <TextInput
                  style={styles.textInputField}
                  placeholder="13"
                  keyboardType="numeric"
                  value={productStockInput}
                  // Solo dígitos
                  onChangeText={(text) => setProductStockInput(text.replace(/[^0-9]/g, ''))}
                />
              </>
            )}
          </View>

          {/* Botón de guardar */}
          <TouchableOpacity style={styles.saveProductButton} onPress={saveProduct}>
            <Text style={styles.saveProductButtonText}>Guardar{'\n'}Producto</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Selector de alérgenos: se superpone al formulario, como en el diseño */}
      {isAllergenSelectorVisible && (
        <View style={styles.allergenOverlay}>
          <AllergenSelectorModal
            availableAllergenNames={availableAllergenNames}
            selectedAllergenNames={selectedAllergenNames}
            onToggleAllergen={toggleAllergenSelection}
            onClose={() => setIsAllergenSelectorVisible(false)}
          />
        </View>
      )}
    </View>
  );
}