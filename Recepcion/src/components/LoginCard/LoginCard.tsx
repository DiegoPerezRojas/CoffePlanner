import { router } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { loginScreenStyles } from "./LoginCard.style";

export function LoginCard() {
    return (
        <View style={loginScreenStyles.loginCard}>
            <Text style={loginScreenStyles.welcomeTitleText}>
                Bienvenido a CoffeePlanner
            </Text>

            <TextInput
                style={loginScreenStyles.inputField}
                placeholder="nombre@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TextInput
                style={loginScreenStyles.inputField}
                placeholder="Contraseña"
                secureTextEntry
            />
            <Text style={loginScreenStyles.linkText}>
                ¿Has olvidado la contraseña?
            </Text>

            <TouchableOpacity style={loginScreenStyles.submitButton}>
                <Text style={loginScreenStyles.submitButtonText}
                    onPress={() => router.push("/register")
                    }
                >
                    Ingresa
                </Text>
            </TouchableOpacity>

            <Text style={loginScreenStyles.registerPromptText}>
                ¿No tienes cuenta?{" "}
                <Text style={loginScreenStyles.linkText}
                    onPress={() => router.push("/newPassword")}>
                    Regístrate
                </Text>
            </Text>

        </View>
    );
}
