import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerTitle: "" }}>
      <Stack.Screen name="index" options={{ headerTitle: "Inicio" }} />
      <Stack.Screen name="profile/edit" options={{ headerTitle: "Completar perfil" }} />
    </Stack>
  );
}
