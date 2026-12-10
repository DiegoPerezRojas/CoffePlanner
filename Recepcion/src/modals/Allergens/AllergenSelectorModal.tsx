// AllergenSelectorModal.tsx
// Tarjeta para elegir los alérgenos de un producto. Solo visual: los chips
// seleccionados llegan por props y no se pueden cambiar.
// Pensada para colocarse sobre el formulario "Añadir producto".

import React from 'react';
import { View, Text } from 'react-native';
import { allergenSelectorModalStyles as styles } from './AllergenSelectorModal.style';

type AllergenSelectorModalProps = {
  availableAllergenNames?: string[]; // Alérgenos que se muestran
  selectedAllergenNames?: string[]; // Alérgenos marcados
};

export default function AllergenSelectorModal({
  availableAllergenNames = ['Gluten', 'Lácteos', 'Soja'],
  selectedAllergenNames = ['Gluten', 'Lácteos', 'Soja'],
}: AllergenSelectorModalProps) {
  return (
    <View style={styles.modalCard}>
      {/* Título y botón de cerrar */}
      <View style={styles.titleRow}>
        <Text style={styles.modalTitleText}>Alérgenos</Text>
        <Text style={styles.closeIconText}>⊗</Text>
      </View>

      <Text style={styles.subtitleText}>
        Selecciona todos los alérgenos que contiene el producto.
      </Text>

      {/* Chips de alérgenos */}
      <View style={styles.chipsWrapper}>
        {availableAllergenNames.map((allergenName) => {
          const isSelected = selectedAllergenNames.includes(allergenName);
          return (
            <View
              key={allergenName}
              style={[styles.allergenChip, isSelected && styles.allergenChipSelected]}
            >
              <Text style={styles.allergenChipText}>
                {isSelected ? '✓ ' : ''}
                {allergenName}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Contador */}
      <Text style={styles.selectedCountText}>
        {selectedAllergenNames.length} alérgenos seleccionados
      </Text>
    </View>
  );
}
