import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, TextInput, View } from "react-native";
import { api } from "../lib/api";

export default function ForgotScreen() {
  const { control, handleSubmit } = useForm({ defaultValues: { email: "" } });
  const router = useRouter();

  const onSubmit = async ({ email }: any) => {
    await api.post("/passwords/request-reset", { email });
    Alert.alert("Revisa tu correo", "Te enviamos el código de recuperación.");
    router.push("/(auth)/reset");
  };

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Controller control={control} name="email" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Email" autoCapitalize="none" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Button title="Enviar código" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
