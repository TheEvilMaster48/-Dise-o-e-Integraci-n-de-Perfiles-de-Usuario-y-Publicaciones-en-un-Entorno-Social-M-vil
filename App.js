import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Pantallas
import FeedScreen from "./screens/FeedScreen";
import CreatePostScreen from "./screens/CreatePostScreen";
import ProfileScreen from "./screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  const customDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: "#0b1a2a",
      card: "#0b1a2a",
      text: "#ffffff",
      border: "#1e3a5c",
      primary: "#5DB9FF",
    },
  };

  return (
    <NavigationContainer theme={customDarkTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#0b1a2a",
            borderTopColor: "#1e3a5c",
            height: 60,
            paddingBottom: 6,
          },
          tabBarActiveTintColor: "#5DB9FF",
          tabBarInactiveTintColor: "#9FB3C8",
          tabBarIcon: ({ focused, color, size }) => {
            let iconName; // ✅ corregido

            if (route.name === "Publicaciones") {
              iconName = focused ? "newspaper" : "newspaper-outline";
            } else if (route.name === "Crear") {
              iconName = focused ? "add-circle" : "add-circle-outline";
            } else if (route.name === "Perfil") {
              iconName = focused ? "person" : "person-outline";
            } else {
              iconName = "help-outline";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Publicaciones" component={FeedScreen} />
        <Tab.Screen name="Crear" component={CreatePostScreen} />
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
