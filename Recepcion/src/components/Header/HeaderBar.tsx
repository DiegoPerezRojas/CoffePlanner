// HeaderBar.tsx
// Cabecera superior reutilizable: logo, navegación y círculo de perfil.
// Solo parte visual: los enlaces no navegan a ninguna parte.

import { Image, Text, View } from 'react-native';
import { headerBarStyles } from './HeaderBar.style';

// Opciones de navegación que se muestran en la cabecera
const navigationSectionNames = ['Dashboard', 'Mis Productos', 'Pedidos', 'Back Office'];

type HeaderBarProps = {
  // Nombre de la sección que se resalta como "activa" (opcional)
  activeSectionName?: string;
};

export default function HeaderBar({ activeSectionName }: HeaderBarProps) {

  return (
    <View style={headerBarStyles.headerContainer}>
      {/* Logo y nombre: 30% del ancho */}
      <View style={headerBarStyles.brandGroup}>
        <Image
          source={require("../../../assets/icons/segunda-imagen.png")}
          style={headerBarStyles.brandLogoPlaceholder}
          resizeMode="contain"
        />
        <Text style={headerBarStyles.brandNameText}>CoffeePlanner</Text>
      </View>

      {/* Resto del ancho: enlaces + perfil */}
      <View style={headerBarStyles.navigationGroup}>
        {/* Enlaces: se reparten el espacio con space-around */}
        <View style={headerBarStyles.navigationLinksContainer}>
          {navigationSectionNames.map((sectionName) => (
            <Text
              key={sectionName}
              style={[
                headerBarStyles.navigationItemText,
                sectionName === activeSectionName && headerBarStyles.navigationItemActiveText,
              ]}
            >
              {sectionName}
            </Text>
          ))}
        </View>

        {/* Círculo de perfil */}
        <View style={headerBarStyles.profileCircle}>
          <Text style={headerBarStyles.profileCircleText}>👤</Text>
        </View>
      </View>
    </View>
  );
}
