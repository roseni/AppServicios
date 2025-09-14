import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, TextInput, View } from "react-native";
import { api } from "../lib/api";

export default function ResetScreen() {
  const { control, handleSubmit } = useForm({ defaultValues: { email:"", code:"", new_password:"" } });

  const onSubmit = async (v: any) => {
    await api.post("/passwords/reset", v);
    Alert.alert("Listo", "Contraseña actualizada. Inicia sesión.");
  };

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Controller control={control} name="email" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Email" autoCapitalize="none" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="code" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Código recibido" autoCapitalize="characters" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="new_password" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Nueva contraseña" secureTextEntry value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Button title="Restablecer" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
