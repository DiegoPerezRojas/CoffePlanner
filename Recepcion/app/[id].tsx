// AddProductModalTestScreen.tsx
// Pantalla TEMPORAL para probar el modal de "Añadir producto".
// Se puede borrar cuando el modal esté conectado a la pantalla real.

import { useState } from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
// Ajusta esta ruta a donde esté tu AddProductForm
import AddProductForm, { NewProductData } from '@/modals/AddProduct/AddProductForm';

export default function AddProductModalTestScreen() {
  // Controla si el modal está abierto
  const [isAddProductModalVisible, setIsAddProductModalVisible] = useState(false);
  // Guarda el último producto recibido para poder verlo en pantalla
  const [lastSavedProductData, setLastSavedProductData] = useState<NewProductData | null>(null);

  // Recibe los datos del formulario (aquí iría el guardado real)
  const handleSaveProduct = (newProductData: NewProductData) => {
    console.log('Producto recibido:', newProductData);
    setLastSavedProductData(newProductData);
    setIsAddProductModalVisible(false); // cierra el modal tras guardar
  };

  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: '#FFFFFF' }}>
      {/* Botón para abrir el modal */}
      <TouchableOpacity
        onPress={() => setIsAddProductModalVisible(true)}
        style={{ padding: 16, backgroundColor: '#6CC070', borderRadius: 8, alignSelf: 'flex-start' }}
      >
        <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Abrir "Añadir producto"</Text>
      </TouchableOpacity>

      {/* Datos recibidos al guardar */}
      <ScrollView style={{ marginTop: 24 }}>
        <Text style={{ fontFamily: 'monospace' }}>
          {lastSavedProductData
            ? JSON.stringify(lastSavedProductData, null, 2)
            : 'Todavía no se ha guardado ningún producto'}
        </Text>
      </ScrollView>

      {/* Modal con el formulario */}
      <Modal
        visible={isAddProductModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsAddProductModalVisible(false)} // botón "atrás" de Android
      >
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.55)' }}>
          <AddProductForm
            onClose={() => setIsAddProductModalVisible(false)}
            onSaveProduct={handleSaveProduct}
          />
        </View>
      </Modal>
    </View>
  );
}





/**
 * 
 * @returns 
 * 
 * 
 * export default function Home() {
  return (
   <AddProductForm/>
  )
  /*
    <ProductCatalogRow
              productNameText="Lore Lopsum hasye"
              productPriceText="98,00€"
              productStockText="120 u"
              productDescriptionText="Lorem ipsum dolor sit amet consectetur. Enim eu cursus sag"
            />*/
