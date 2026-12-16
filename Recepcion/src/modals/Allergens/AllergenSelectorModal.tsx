// AllergenSelectorModal.tsx
// Tarjeta para elegir los alérgenos de un producto.
//  - Los chips se pueden pulsar (onToggleAllergen)
//  - La cruz cierra la tarjeta (onClose)
//  - El contador de abajo cambia según los alérgenos seleccionados
// La lista de seleccionados vive en el componente padre (AddProductForm).

import { Image, Text, TouchableOpacity, View } from 'react-native';
import { allergenSelectorModalStyles as styles } from './AllergenSelectorModal.style';

type AllergenSelectorModalProps = {
  availableAllergenNames?: string[]; // Alérgenos que se muestran
  selectedAllergenNames?: string[]; // Alérgenos marcados
  onToggleAllergen?: (allergenName: string) => void; // Al pulsar un chip
  onClose?: () => void; // Al pulsar la cruz
};

export default function AllergenSelectorModal({
  availableAllergenNames = ['Gluten', 'Lácteos', 'Soja'],
  selectedAllergenNames = [],
  onToggleAllergen,
  onClose,
}: AllergenSelectorModalProps) {
  // Cantidad de alérgenos marcados: se recalcula en cada render
  const selectedAllergenCount = selectedAllergenNames.length;

  // Texto que sigue al número (singular / plural)
  const selectedCountLabelText =
    selectedAllergenCount === 1 ? ' alérgeno seleccionado' : ' alérgenos seleccionados';

  return (
    <View style={styles.modalCard}>
      {/* Título y botón de cerrar */}
      <View style={styles.titleRow}>
        <Text style={styles.modalTitleText}>Alérgenos</Text>
        <TouchableOpacity onPress={onClose}>
          <Image
            source={require('../../../assets/icons/cross-icon.png')}
            style={styles.closeIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitleText}>
        Selecciona todos los alérgenos que contiene el producto.
      </Text>

      {/* Chips de alérgenos: pulsables */}
      <View style={styles.chipsWrapper}>
        {availableAllergenNames.map((allergenName) => {
          const isSelected = selectedAllergenNames.includes(allergenName);
          return (
            <TouchableOpacity
              key={allergenName}
              style={[styles.allergenChip, isSelected && styles.allergenChipSelected]}
              onPress={() => onToggleAllergen?.(allergenName)}
            >
              <Text style={styles.allergenChipText}>
                {isSelected ? '✓ ' : ''}
                {allergenName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Contador: número en verde y resto en gris */}
      <Text style={styles.selectedCountText}>
        <Text style={styles.selectedCountNumberText}>{selectedAllergenCount}</Text>
        {selectedCountLabelText}
      </Text>
    </View>
  );
}