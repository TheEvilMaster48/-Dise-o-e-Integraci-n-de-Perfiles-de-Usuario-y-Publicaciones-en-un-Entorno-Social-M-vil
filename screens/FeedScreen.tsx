"use client";

import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  RefreshControl,
  FlatList,
  Alert,
  Platform,
  SafeAreaView,
  StatusBar,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

interface Post {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  content: string;
  image?: string;
  timestamp: number;
}

export default function FeedScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadPosts = async () => {
    try {
      const stored = await AsyncStorage.getItem("posts");
      if (stored) {
        const parsed = JSON.parse(stored);
        setPosts(parsed.reverse());
      } else {
        setPosts([]);
      }
    } catch (err) {
      console.error("Error cargando publicaciones:", err);
    }
  };

  const deletePost = async (id: string) => {
    try {
      const stored = await AsyncStorage.getItem("posts");
      if (!stored) return;
      const parsed = JSON.parse(stored);
      const updated = parsed.filter((p: Post) => p.id !== id);
      await AsyncStorage.setItem("posts", JSON.stringify(updated));
      setPosts(updated);
      console.log("✅ Publicación eliminada con ID:", id);
    } catch (err) {
      console.error("Error eliminando publicación:", err);
    }
  };

  const deleteAllPosts = async () => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm("¿Eliminar todas las publicaciones?");
      if (!confirmed) return;
      await AsyncStorage.removeItem("posts");
      setPosts([]);
      alert("✅ Se eliminaron todas las publicaciones.");
    } else {
      Alert.alert("Eliminar todas", "¿Eliminar todas las publicaciones?", [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar todo",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem("posts");
            setPosts([]);
          },
        },
      ]);
    }
  };

  const confirmDelete = async (id: string) => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm("¿Eliminar esta publicación?");
      if (confirmed) await deletePost(id);
    } else {
      Alert.alert("Eliminar publicación", "¿Eliminar esta publicación?", [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", style: "destructive", onPress: () => deletePost(id) },
      ]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadPosts();
    }, [])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadPosts();
    setRefreshing(false);
  }, []);

  const renderPost = ({ item }: { item: Post }) => {
    const hasValidImage = !!item.image && item.image !== "null" && item.image !== "";

    return (
      <View style={styles.postCard}>
        <View style={styles.header}>
          <Image
            source={{
              uri:
                item.userPhoto && item.userPhoto !== ""
                  ? item.userPhoto
                  : "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
            }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{item.userName}</Text>
            <Text style={styles.time}>
              {formatDistanceToNow(item.timestamp, { addSuffix: true, locale: es })}
            </Text>
          </View>

          {/* Botón eliminar — versión HTML para Web */}
          {Platform.OS === "web" ? (
            <div
              onClick={() => confirmDelete(item.id)}
              style={{
                backgroundColor: "#1f3b5b",
                borderRadius: "50%",
                padding: 10,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="trash-outline" size={22} color="#FF4C4C" />
            </div>
          ) : (
            <View
              onTouchStart={() => confirmDelete(item.id)}
              style={styles.deleteButton}
            >
              <Ionicons name="trash-outline" size={22} color="#FF4C4C" />
            </View>
          )}
        </View>

        <Text style={styles.content}>{item.content}</Text>

        {hasValidImage && (
          <View style={styles.imageContainer}>
            {Platform.OS === "web" ? (
              <img
                src={item.image}
                alt="Publicación"
                style={{ width: "100%", borderRadius: 8, marginTop: 10 }}
                onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
              />
            ) : (
              <Image source={{ uri: item.image }} style={styles.postImage} />
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#0b1a2a" barStyle="light-content" />
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Publicaciones</Text>
        {posts.length > 0 && (
          <div
            onClick={deleteAllPosts}
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#ff4c4c",
              color: "white",
              borderRadius: 6,
              padding: "6px 10px",
              cursor: "pointer",
            }}
          >
            <Ionicons name="trash-bin" size={20} color="#fff" />
            <span style={{ marginLeft: 6, fontSize: 14 }}>Eliminar todo</span>
          </div>
        )}
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        contentContainerStyle={styles.listContainer}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="newspaper-outline" size={64} color="#5DB9FF" />
            <Text style={styles.emptyText}>No hay publicaciones todavía</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#0b1a2a" },
  headerBar: {
    backgroundColor: "#0b1a2a",
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#1e3a5c",
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  listContainer: { flexGrow: 1, padding: 16, backgroundColor: "#0b1a2a" },
  postCard: {
    backgroundColor: "#142a46",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: "600", fontSize: 16, color: "#fff" },
  time: { color: "#9FB3C8", fontSize: 12 },
  content: { fontSize: 15, marginTop: 4, color: "#E6E9ED" },
  imageContainer: { marginTop: 10 },
  postImage: { width: "100%", height: 200, borderRadius: 8, resizeMode: "cover" },
  deleteButton: {
    padding: 10,
    borderRadius: 50,
    backgroundColor: "#1f3b5b",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyContainer: { alignItems: "center", marginTop: 100 },
  emptyText: { color: "#AAA", fontSize: 16, marginTop: 8 },
});
