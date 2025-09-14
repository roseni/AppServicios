import React from "react";
import { Button, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const { user, logout } = useAuth();
  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Text>Bienvenido, {user?.name ?? user?.email}</Text>
      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}
