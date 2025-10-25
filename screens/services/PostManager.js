import AsyncStorage from "@react-native-async-storage/async-storage";

export class PostManager {
  static async loadPosts() {
    try {
      const stored = await AsyncStorage.getItem("posts");
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.reverse();
      }
      return [];
    } catch (err) {
      console.error("Error cargando publicaciones:", err);
      return [];
    }
  }

  static async deletePostById(postId) {
    try {
      const stored = await AsyncStorage.getItem("posts");
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      const updated = parsed.filter((p) => p.id !== postId);
      await AsyncStorage.setItem("posts", JSON.stringify(updated));
      return updated;
    } catch (err) {
      console.error("Error eliminando publicación:", err);
      return [];
    }
  }

  static async deleteAllPosts() {
    try {
      await AsyncStorage.removeItem("posts");
      return [];
    } catch (err) {
      console.error("Error al eliminar todas las publicaciones:", err);
      return [];
    }
  }
}
