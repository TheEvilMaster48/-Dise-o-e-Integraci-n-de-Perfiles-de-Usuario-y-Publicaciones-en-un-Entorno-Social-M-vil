# Social App - React Native con Expo SDK 54

Aplicación social completa con perfiles de usuario, publicaciones y almacenamiento local.

## Características

- ✅ Crear y editar perfiles de usuario (nombre, email, biografía, foto)
- ✅ Crear publicaciones con texto e imagen opcional
- ✅ Feed cronológico de publicaciones
- ✅ Almacenamiento local con AsyncStorage
- ✅ Navegación con tabs (Feed, Crear, Perfil)
- ✅ Selección de imágenes con ImagePicker
- ✅ Compatible con Expo SDK 54

## Instalación

1. Crea un nuevo proyecto Expo:
\`\`\`bash
npx create-expo-app@latest social-app --template blank-typescript
cd social-app
\`\`\`

2. Instala las dependencias:
\`\`\`bash
npm install @react-navigation/native @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install @react-native-async-storage/async-storage
npm install expo-image-picker
npm install date-fns
npm install @expo/vector-icons
\`\`\`

3. Copia los archivos de la carpeta `expo-react-native/` a tu proyecto:
   - `App.tsx` → raíz del proyecto
   - `screens/` → crea la carpeta y copia los archivos
   - `app.json` → reemplaza el existente

4. Ejecuta la aplicación:
\`\`\`bash
npx expo start --tunnel --clear
\`\`\`

## Estructura del Proyecto

\`\`\`
social-app/
├── App.tsx                      # Navegación principal
├── screens/
│   ├── FeedScreen.tsx          # Pantalla del feed
│   ├── CreatePostScreen.tsx    # Crear publicaciones
│   └── ProfileScreen.tsx       # Perfil de usuario
├── app.json                     # Configuración de Expo
└── package.json
\`\`\`

## Uso

1. **Primera vez**: Crea tu perfil en la pestaña "Perfil"
2. **Crear publicación**: Ve a "Crear", escribe contenido y opcionalmente agrega una imagen
3. **Ver feed**: Todas las publicaciones aparecen en "Feed" ordenadas cronológicamente
4. **Editar perfil**: Toca "Editar Perfil" en la pestaña de perfil

## Almacenamiento

Todos los datos se guardan localmente usando AsyncStorage:
- `currentUser`: Perfil del usuario actual
- `posts`: Array de todas las publicaciones

Los datos persisten al cerrar la aplicación.

## Compatibilidad

- Expo SDK 54
- React Native 0.76.5
- iOS y Android
