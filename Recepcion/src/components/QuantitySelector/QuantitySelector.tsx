// QuantitySelector.tsx
// Selector de cantidad con iconos (− 1 +).
//  - El icono "−" llama a onDecrease y el icono "+" llama a onIncrease
//  - El valor lo controla el componente padre mediante quantityValue
//  - Si no se pasan funciones, los iconos no hacen nada (modo solo visual)

import { Image, Text, TouchableOpacity, View } from 'react-native';
import { quantitySelectorStyles as styles } from './QuantitySelector.style';

type QuantitySelectorProps = {
  quantityValue: number; // Cantidad que se muestra en el centro
  textColor?: string; // Color del texto (útil sobre fondos oscuros)
  showLabel?: boolean; // Mostrar u ocultar la palabra "Cantidad"
  iconSize?: number; // Ancho y alto de los iconos − y +
  valueFontSize?: number; // Tamaño del número central
  onDecrease?: () => void; // Al pulsar "−"
  onIncrease?: () => void; // Al pulsar "+"
  isDecreaseDisabled?: boolean; // Atenúa y bloquea "−" (por ejemplo, en la cantidad mínima)
};

// Zona extra alrededor de los iconos para que sea más fácil pulsarlos
const iconHitSlop = { top: 8, bottom: 8, left: 8, right: 8 };

export default function QuantitySelector({
  quantityValue,
  textColor = '#1E1E1E',
  showLabel = true,
  iconSize = 2,
  valueFontSize = 15,
  onDecrease,
  onIncrease,
  isDecreaseDisabled = false,
}: QuantitySelectorProps) {
  return (
    <View style={styles.selectorRow}>
      {/* Etiqueta opcional */}
      {showLabel && <Text style={[styles.labelText, { color: textColor }]}>Cantidad</Text>}

      {/* Botón de restar */}
      <TouchableOpacity
        style={styles.iconButton}
        onPress={onDecrease}
        disabled={isDecreaseDisabled}
        hitSlop={iconHitSlop}
      >
        <Image
          source={require('../../../assets/icons/minus_icon.png')}
          style={{ width: iconSize, height: iconSize, opacity: isDecreaseDisabled ? 0.3 : 1 }}
          resizeMode="contain"
        />
      </TouchableOpacity>

      {/* Valor actual */}
      <Text style={[styles.quantityValueText, { color: textColor, fontSize: valueFontSize }]}>
        {quantityValue}
      </Text>

      {/* Botón de sumar */}
      <TouchableOpacity style={styles.iconButton} onPress={onIncrease} hitSlop={iconHitSlop}>
        <Image
          source={require('../../../assets/icons/plus_icon.png')}
          style={{ width: iconSize, height: iconSize }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
}