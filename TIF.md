Taller de Lenguajes de Programación IV - React Native
Trabajo Integrador Final

El proyecto consiste en una aplicación móvil para gestionar notas basadas en fotografias. Cada **"Nota Fotográfica"** debe contener al menos:

- Una **Imagen** capturada con la cámara del dispositivo (expo-camera).
- Un **Título**.
- Una **Descripción** (texto).
- Una **Fecha** de creación/última modificación.

**Funcionalidades:**

**1. Crear (Create)**
**Ruta:** `/create` o un modal de creación.

- El usuario debe poder ingresar a un formulario.
- Debe haber un botón para **Abrir la Cámara** y capturar una foto (o seleccionar una de la galería con `expo-image-picker` como alternativa).

Al guardar, la aplicación debe:

- Guardar los datos de la nota (título, descripción, URI/URL local de la imagen, fecha) en el **almacenamiento local (AsyncStorage)**.
- Redirigir al usuario a la lista principal.

**2. Leer (Read)**
**Ruta Principal:** `/index`

- Mostrar una **Lista** de todas las notas fotográficas guardadas.
- Cada elemento de la lista debe mostrar una **miniatura** de la imagen y el **título** de la nota.
- Implementar navegación para que al tocar un elemento, el usuario sea llevado a la vista de **Detalle** de esa nota (usando rutas dinámicas de Expo Router, ejemplo: `/note/[id]`).

**3. Actualizar (Update)**
**Ruta:** `/edit/[id]` o reutilizar el formulario de creación.

En la vista de Detalle o una ruta de Edición:

- Permitir al usuario modificar el **título** y la **descripción** de la nota existente.
- Opcional/Extra: Permitir tomar una nueva foto para reemplazar la existente.
- Guardar los cambios en el **AsyncStorage** y actualizar la lista.

**4. Eliminar (Delete)**

- En la vista de Detalle, debe haber un botón claro para **Eliminar** la nota.
- Mostrar una **alerta de confirmación** antes de eliminar.
- Al confirmar, eliminar el objeto de nota del **AsyncStorage** y redirigir a la lista principal.

**Persistencia de Datos (Sin Backend)**

- Todos los datos (el arreglo de objetos de las notas) deben ser serializados y guardados en **AsyncStorage** como una **cadena JSON**.

**Estrategia:**

- Al iniciar la aplicación, cargar los datos de **AsyncStorage** al estado principal.
- Cada vez que se realiza una operación CRUD (Crear, Actualizar, Eliminar), se debe:
  1.  **Actualizar el estado** de la aplicación.
  2.  **Guardar inmediatamente** el estado actualizado en **AsyncStorage**.

**Requisitos Técnicos**

- **Entorno:** Última versión estable de **Expo** (incluyendo **Expo Router**).
  **Dependencias Clave:**
- `expo-router`
- `expo-camera`
- `@react-native-async-storage/async-storage` (para persistencia de datos).
- **Estructura:** Seguir la convención de rutas de `app/` de **Expo Router**.

