// app/_layout.tsx
import { Redirect, Stack } from "expo-router";
import React from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Decide a dónde mandar según el estado de auth
function AuthGate() {
  const { user, loading } = useAuth();

  // Mientras carga el estado (por ejemplo, leyendo AsyncStorage)
  if (loading) return null;

  // Si no hay sesión → login
  if (!user) return <Redirect href="/login" />;

  // Si es usuario nuevo o falta completar perfil → editar perfil
  if (!user.profile_completed) return <Redirect href="/profile/edit" />;

  // Si todo OK, nos quedamos en la ruta actual (home / tabs, etc.)
  return null;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      {/* No uses <SplashScreen /> como JSX; si la necesitas, usa su API en AuthContext */}
      <Stack screenOptions={{ headerShown: false }} />
      <AuthGate />
    </AuthProvider>
  );
}
