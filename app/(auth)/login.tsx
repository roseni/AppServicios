import { Link, useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Text, TextInput, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { control, handleSubmit } = useForm({ defaultValues: { email: "", password: "" } });
  const { login } = useAuth();
  const router = useRouter();

  const onSubmit = async (v: any) => {
    await login(v.email, v.password);
    // Redirección la maneja el Gate del root layout
  };

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Controller
        control={control}
        name="email"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput placeholder="Email" autoCapitalize="none" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
        )}
      />
      <Controller
        control={control}
        name="password"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput placeholder="Contraseña" secureTextEntry value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
        )}
      />
      <Button title="Entrar" onPress={handleSubmit(onSubmit)} />
      <Link href="/(auth)/forgot" asChild><Text style={{ color: "blue", marginTop: 10 }}>¿Olvidaste tu contraseña?</Text></Link>
      <Link href="/(auth)/register" asChild><Text style={{ color: "blue", marginTop: 10 }}>Crear cuenta</Text></Link>
    </View>
  );
}
