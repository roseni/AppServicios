import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, TextInput, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function RegisterScreen() {
  const { control, handleSubmit } = useForm({ defaultValues: { name:"", email:"", password:"" } });
  const { register } = useAuth();
  const onSubmit = async (v: any) => { await register(v); };
  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Controller control={control} name="name" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Nombre" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="email" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Email" autoCapitalize="none" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="password" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Contraseña" secureTextEntry value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Button title="Crear cuenta" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
