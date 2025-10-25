"use client";

import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ScrollView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function CreatePostScreen() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const navigation = useNavigation();

  // 🖼️ Seleccionar imagen desde galería
  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "Necesitamos acceso a tu galería para subir imágenes.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.9,
        base64: true, // ✅ importante: guarda la imagen en base64
      });

      if (!result.canceled && result.assets?.length > 0) {
        const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
        setImage(base64Image);
      }
    } catch (err) {
      console.error("Error al seleccionar imagen:", err);
    }
  };

  // 🧾 Publicar (guardar todo en AsyncStorage)
  const handleSubmit = async () => {
    try {
      const currentUserStr = await AsyncStorage.getItem("currentUser");
      if (!currentUserStr) {
        Alert.alert("Error", "Debes crear tu perfil primero");
        return;
      }

      if (!content.trim()) {
        Alert.alert("Error", "El contenido no puede estar vacío");
        return;
      }

      const user = JSON.parse(currentUserStr);

      const newPost = {
        id: Date.now().toString(),
        userId: user.id,
        userName: user.name,
        userPhoto: user.photo || "",
        content: content.trim(),
        image: image || null,
        timestamp: Date.now(),
      };

      const storedPosts = await AsyncStorage.getItem("posts");
      const posts = storedPosts ? JSON.parse(storedPosts) : [];
      posts.push(newPost);
      await AsyncStorage.setItem("posts", JSON.stringify(posts));

      setContent("");
      setImage(null);

      if (Platform.OS === "web") {
        alert("✅ Publicación creada correctamente");
      } else {
        Alert.alert("Publicado", "Tu publicación se ha creado exitosamente");
      }

      // 🔁 Redirigir a Publicaciones
      navigation.navigate("Publicaciones" as never);
    } catch (err) {
      console.error("Error creando publicación:", err);
      Alert.alert("Error", "No se pudo crear la publicación");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <TextInput
          style={styles.textInput}
          placeholder="¿Qué estás pensando?"
          placeholderTextColor="#AAA"
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        {/* 👇 Mostrar imagen seleccionada */}
        {image && (
          <View style={styles.imageContainer}>
            {Platform.OS === "web" ? (
              <img
                src={image}
                alt="Vista previa"
                style={{
                  width: "100%",
                  height: 300,
                  borderRadius: 8,
                  objectFit: "cover",
                }}
              />
            ) : (
              <Image source={{ uri: image }} style={styles.previewImage} />
            )}
            <TouchableOpacity style={styles.removeButton} onPress={() => setImage(null)}>
              <Ionicons name="close-circle" size={32} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
            <Ionicons name="image-outline" size={20} color="#5DB9FF" />
            <Text style={styles.imageButtonText}>Agregar Imagen</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Publicar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b1a2a",
  },
  card: {
    backgroundColor: "#142a46",
    margin: 16,
    borderRadius: 12,
    padding: 16,
  },
  textInput: {
    fontSize: 16,
    minHeight: 120,
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#1e3a5c",
    color: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2c4b7a",
  },
  imageContainer: {
    position: "relative",
    marginBottom: 16,
  },
  previewImage: {
    width: "100%",
    height: 300,
    borderRadius: 8,
    resizeMode: "cover",
  },
  removeButton: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 8,
  },
  imageButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#5DB9FF",
    gap: 8,
  },
  imageButtonText: {
    color: "#5DB9FF",
    fontSize: 16,
    fontWeight: "600",
  },
  submitButton: {
    flex: 1,
    backgroundColor: "#5DB9FF",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
