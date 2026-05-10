# NutriSer - Sistema de Remisiones CCT

Sistema de gestión para comedores escolares desarrollado en Flutter + Firebase.

## 🚀 Estado del Proyecto

### Fase Actual: MVP - Validación de Progreso
- ✅ Estructura del proyecto Flutter
- ✅ Tema con paleta de colores NutriSer
- ✅ Pantalla de Login con botón de Invitado
- ✅ Pantalla Home con módulos del sistema
- ⚙️ Firebase Configuration (requiere setup)

## 🛠️ Requisitos Previos

### Frontend (Flutter)
- Flutter SDK 3.24+
- Dart 3.5+
- Node.js 18+ (para Firebase CLI)

### Backend (Firebase)
- Firebase CLI (`npm install -g firebase-tools`)
- Proyecto Firebase creado en console.firebase.google.com

## 📋 Configuración del Entorno

### 1. Instalar Flutter
```bash
# macOS / Linux
git clone https://github.com/flutter/flutter.git
export PATH="$PATH:`pwd`/flutter/bin"

# Verificar instalación
flutter --version
```

### 2. Configurar Firebase

```bash
# Login en Firebase
firebase login

# Crear proyecto (si no existe)
firebase projects:create nutriser-app

# Inicializar Firebase en el proyecto
cd nutriser_app
firebase init
```

Selecciona:
- ✅ Firestore
- ✅ Functions
- ✅ Hosting

### 3. Descargar credenciales

```bash
# Android
flutter pub run flutterfire configure --platforms=android

# iOS  
flutter pub run flutterfire configure --platforms=ios

# Web
flutter pub run flutterfire configure --platforms=web
```

Esto generará `google-services.json` (Android) o `GoogleService-Info.plist` (iOS).

### 4. Ejecutar en local

```bash
# Obtener dependencias
flutter pub get

# Ejecutar en navegador
flutter run -d chrome

# O ejecutar en dispositivo móvil conectado
flutter run
```

## 📁 Estructura del Proyecto

```
nutriser_app/
├── lib/
│   ├── core/
│   │   ├── config/          # Firebase config
│   │   └── theme/           # Paleta de colores
│   ├── shared/
│   │   └── providers/       # Estado global (Auth)
│   └── features/
│       ├── auth/           # Login, logout
│       ├── home/           # Dashboard principal
│       ├── menus/          # Editor de minutas
│       ├── remision/       # Generación de remisiones
│       ├── projection/     # Proyección semanal
│       └── ...             # Otros módulos
├── functions/              # Firebase Cloud Functions
├── android/                # Configuración Android
├── ios/                    # Configuración iOS
└── web/                    # Configuración Web
```

## 🎨 Paleta de Colores

| Color | HEX | Uso |
|-------|-----|-----|
| NutriSer Blue | #003A99 | Primary, botones principales |
| NutriSer Orange | #F47A20 | Secondary, acentos |
| White | #FFFFFF | Fondos, cards |
| Soft Gray | #F4F6F8 | Fondos secundarios |
| Graphite | #2D3748 | Texto principal |

## 🔧 Comandos Útiles

```bash
# Análisis de código
flutter analyze

# Tests
flutter test

# Build para web
flutter build web

# Build para Android
flutter build apk

# Build para iOS
flutter build ios

# Dependencias
flutter pub get
flutter pub upgrade
```

## 📱 Plataformas Soportadas

- ✅ Web (Chrome, Firefox, Safari)
- ✅ Android
- ✅ iOS
- ⏳ Desktop (experimental)

## 🔐 Autenticación

- Firebase Auth (email/password)
- Modo Invitado para validación

## 📄 Licencia

© NutriSer Colombia · CCT Medellín