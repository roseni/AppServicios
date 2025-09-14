import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, Button, TextInput, View } from "react-native";
import { useAuth } from "../../../context/AuthContext";
import { api } from "../../../lib/api";

export default function EditProfileScreen() {
  const { user, refreshMe } = useAuth();
  const router = useRouter();
  const { control, handleSubmit } = useForm({
    defaultValues: { name: user?.name ?? "", phone: "", bio: "" },
  });

  const onSubmit = async (v: any) => {
    await api.put("/users/profile", v);
    await refreshMe();
    Alert.alert("Guardado", "Perfil actualizado");
    router.replace("/(app)");
  };

  return (
    <View style={{ padding: 20, gap: 12 }}>
      <Controller control={control} name="name" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Nombre" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="phone" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Teléfono" keyboardType="phone-pad" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Controller control={control} name="bio" render={({ field:{onChange, value} }) => (
        <TextInput placeholder="Bio" value={value} onChangeText={onChange} style={{ borderWidth:1, padding:10, borderRadius:8 }} />
      )}/>
      <Button title="Guardar" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
