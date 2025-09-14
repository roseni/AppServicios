import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerTitle: "", headerShadowVisible: false }}>
      <Stack.Screen name="login" options={{ headerTitle: "Iniciar sesión" }} />
      <Stack.Screen name="register" options={{ headerTitle: "Crear cuenta" }} />
      <Stack.Screen name="forgot" options={{ headerTitle: "Recuperar credenciales" }} />
      <Stack.Screen name="reset" options={{ headerTitle: "Restablecer contraseña" }} />
    </Stack>
  );
}
