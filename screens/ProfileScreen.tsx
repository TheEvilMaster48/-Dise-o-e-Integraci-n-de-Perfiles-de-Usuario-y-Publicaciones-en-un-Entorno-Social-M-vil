"use client";

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  // 🔹 Cargar perfil desde AsyncStorage
  const loadProfile = async () => {
    try {
      const stored = await AsyncStorage.getItem("currentUser");
      if (stored) {
        const user = JSON.parse(stored);
        setName(user.name);
        setEmail(user.email);
        setBio(user.bio);
        setPhoto(user.photo);
      }
    } catch (error) {
      console.error("Error cargando perfil:", error);
    }
  };

  // 🔹 Seleccionar foto de perfil
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setPhoto(base64Image);
    }
  };

  // 🔹 Guardar perfil
  const saveProfile = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert("Error", "El nombre y el email son obligatorios.");
      return;
    }

    const user = {
      id: Date.now().toString(),
      name,
      email,
      bio,
      photo,
    };

    try {
      await AsyncStorage.setItem("currentUser", JSON.stringify(user));

      if (Platform.OS === "web") {
        // 🔔 Mostrar toast en web
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
      } else {
        // 📱 Mostrar alerta nativa en móvil
        Alert.alert("Perfil Guardado", "Tu perfil se ha actualizado correctamente.");
      }
    } catch (error) {
      console.error("Error guardando perfil:", error);
      Alert.alert("Error", "No se pudo guardar el perfil.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.profileImage} />
          ) : (
            <View style={styles.placeholder}>
              <Ionicons name="person-circle-outline" size={100} color="#5DB9FF" />
            </View>
          )}
          <Ionicons name="camera" size={26} color="#5DB9FF" style={styles.cameraIcon} />
        </TouchableOpacity>

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Tu nombre"
          placeholderTextColor="#9FB3C8"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Correo electrónico"
          placeholderTextColor="#9FB3C8"
        />

        <Text style={styles.label}>Biografía</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          value={bio}
          onChangeText={setBio}
          placeholder="Escribe algo sobre ti"
          placeholderTextColor="#9FB3C8"
          multiline
        />

        <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
          <Text style={styles.saveButtonText}>Guardar Perfil</Text>
        </TouchableOpacity>
      </View>

      {/* 🔔 Toast de confirmación (solo Web) */}
      {showToast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>Perfil Guardado ✅</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b1a2a", justifyContent: "center" },
  card: { backgroundColor: "#142a46", margin: 16, borderRadius: 12, padding: 16 },
  imageContainer: { alignItems: "center", marginBottom: 20 },
  profileImage: { width: 120, height: 120, borderRadius: 60 },
  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1e3a5c",
    alignItems: "center",
    justifyContent: "center",
  },
  cameraIcon: { position: "absolute", bottom: 0, right: 110 },
  label: { color: "#9FB3C8", fontSize: 14, marginBottom: 4 },
  input: {
    backgroundColor: "#1e3a5c",
    borderRadius: 8,
    padding: 10,
    color: "#fff",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2c4b7a",
  },
  saveButton: {
    backgroundColor: "#5DB9FF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: { color: "#fff", fontWeight: "600" },
  toast: {
    position: "absolute",
    top: 40,
    alignSelf: "center",
    backgroundColor: "#00C851",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
  },
  toastText: { color: "white", fontWeight: "bold" },
});
