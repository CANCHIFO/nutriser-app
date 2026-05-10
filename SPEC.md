# NutriSer - Sistema de Remisiones CCT

## 1. Project Overview
- **Project Name**: NutriSer App
- **Type**: Cross-platform mobile/web application (Flutter)
- **Core Functionality**: Sistema de gestión para comedores escolares - administración de menús, remisiones, proyecciones y rótulos
- **Target Users**: Administradores y operadores de comedores escolares CCT

## 2. Technology Stack & Choices

### Frontend
- **Framework**: Flutter 3.24+
- **Language**: Dart
- **State Management**: Riverpod
- **Architecture**: Clean Architecture (Domain-Driven Design)

### Backend
- **Platform**: Firebase
- **Cloud Functions**: TypeScript
- **Database**: Firestore
- **Authentication**: Firebase Auth
- **Storage**: Firebase Storage (optional)

### Key Dependencies (Flutter)
```yaml
dependencies:
  flutter_riverpod: ^2.4.0
  go_router: ^13.0.0
  firebase_core: ^2.24.0
  firebase_auth: ^4.16.0
  cloud_firestore: ^4.14.0
  firebase_storage: ^11.6.0
  firebase_functions: ^4.6.0
  google_fonts: ^6.1.0
  flutter_svg: ^2.0.0
  intl: ^0.18.0
  equatable: ^2.0.5
  uuid: ^4.2.0
  pdf: ^3.10.0
  excel: ^4.0.0
  printing: ^5.12.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0
  build_runner: ^2.4.0
  riverpod_generator: ^2.3.0
```

## 3. Feature List

### Phase 1 - MVP
- [x] Pantalla Home con botón Invitado (validación de progreso)
- [x] Tema con paleta de colores NutriSer
- [ ] Autenticación (Firebase Auth)
- [ ] Login con email/password
- [ ] ModoInvitado para validación

### Phase 2 - Core Features
- [ ] Minuta - Editor de 20 menús (4 semanas)
- [ ] CRUD alimentos, gramajes, recipientes
- [ ] Proyección semanal
- [ ] Remisiones por institución
- [ ] Consolidado de despacho

### Phase 3 - Reportes
- [ ] Reporte de Producción
- [ ] Check-list de despacho
- [ ] Rótulos (Azafates, Cambros, Contra-muestra, Materia Prima)

### Phase 4 - Datos Maestros
- [ ] Productos/Materias Primas
- [ ] Proveedores
- [ ] Colores PEPS
- [ ] Alérgenos y orígenes

## 4. UI/UX Design Direction

### Visual Style
- Moderno, limpio, institucional
- Basado en la paleta de colores corporativa NutriSer

### Color Palette
```
Primary: #003A99 (NutriSer Blue)
  - Confianza, orden, seguridad, profesionalismo

Secondary: #F47A20 (NutriSer Orange)
  - Cercanía, calidez, servicio, energía

Neutros:
  - White: #FFFFFF (fondos, cards)
  - Soft Gray: #F4F6F8 (fondos secundarios)
  - Neutral Gray: #8A94A6 (textos secundarios)
  - Graphite: #2D3748 (texto principal)

States:
  - Success: #22C55E
  - Error: #DC2626
  - Warning: #F59E0B
  - Info: #0EA5E9
```

### Layout Approach
- Navigation: Drawer lateral + Bottom navigation (mobile)
- Home: Dashboard con accesos rápidos
- Forms: Pasos simples y claros
- Tables: Listas con filtros y búsquedas