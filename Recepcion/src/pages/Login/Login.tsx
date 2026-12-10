import { LoginCard } from "@/components/LoginCard/LoginCard";
import { Image, View } from "react-native";
import { loginScreenStyles } from "./Login.styles";

export default function LoginScreen() {
  return (
    <View style={loginScreenStyles.screenContainer}>
      <View style={loginScreenStyles.brandingHalf}>
        <Image
          source={require("../../../assets/icons/Icono_SinFondo.png")}
          style={loginScreenStyles.Logo}
          resizeMode="contain" />

        <Image
          source={require("../../../assets/images/Login_Image1.png")}
          style={loginScreenStyles.Image1}
          resizeMode="contain"
        />
        <View style={loginScreenStyles.Sphere1} />
        <View style={loginScreenStyles.Sphere2} />

      </View>

      <View style={loginScreenStyles.formHalf}>
        <Image
          source={require("../../../assets/images/Login_Image2.png")}
          style={loginScreenStyles.Image2}
          resizeMode="contain"

        />
        <LoginCard />
      </View>
    </View>
  );
}