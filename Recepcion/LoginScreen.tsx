// LoginScreen.tsx
// Pantalla de inicio de sesión. Solo diseño: sin validación ni navegación.

import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { loginScreenStyles } from './LoginScreen.style';

export default function LoginScreen() {
  return (
    <View style={loginScreenStyles.screenContainer}>
      {/* Mitad izquierda: logotipo y nombre de la marca */}
      <View style={loginScreenStyles.brandingHalf}>
        <View style={loginScreenStyles.largeLogoPlaceholder} />
        <Text style={loginScreenStyles.largeBrandNameText}>CoffeePlanner</Text>
      </View>

      {/* Mitad derecha: tarjeta con el formulario */}
      <View style={loginScreenStyles.formHalf}>
        <View style={loginScreenStyles.loginCard}>
          <Text style={loginScreenStyles.welcomeTitleText}>Bienvenido a CoffeePlanner</Text>

          {/* Campo: correo electrónico */}
          <TextInput
            style={loginScreenStyles.inputField}
            placeholder="ejemplo@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Campo: contraseña */}
          <TextInput
            style={loginScreenStyles.inputField}
            placeholder="contraseña"
            secureTextEntry
          />

          {/* Botón de entrada (sin acción) */}
          <TouchableOpacity style={loginScreenStyles.submitButton}>
            <Text style={loginScreenStyles.submitButtonText}>Ingresa</Text>
          </TouchableOpacity>

          {/* Enlace de registro */}
          <Text style={loginScreenStyles.registerPromptText}>
            ¿No tienes cuenta? Regístrate
          </Text>
        </View>
      </View>
    </View>
  );
}
