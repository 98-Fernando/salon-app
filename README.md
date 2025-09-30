
# Salon App - Starter (Expo)

Este es un *starter* para una aplicación móvil de peluquería (React Native + Expo). Incluye:
- `App.js`: ejemplo funcional con navegación, catálogo y agendamiento local (AsyncStorage).
- `firebaseConfig.js`: plantilla para conectar Firebase (reemplaza con tus credenciales).
- `.gitignore` y `firestore.rules` (ejemplo).

## Pasos iniciales (rápidos)
1. Instalar Expo (si no lo tienes):
   ```
   npm install -g expo-cli
   ```
2. Crear el proyecto (si prefieres empezar desde cero):
   ```
   npx create-expo-app salon-app
   cd salon-app
   ```
   o clona este starter y copia los archivos en tu proyecto.
3. Instalar dependencias básicas:
   ```
   npx expo install @react-navigation/native @react-navigation/native-stack react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-screens @react-native-async-storage/async-storage
   ```
4. Pegar `App.js` y `firebaseConfig.js` en la raíz del proyecto.
5. Ejecutar:
   ```
   expo start
   ```

## Recomendaciones importantes
- Para usar **Firebase** con Expo tienes dos caminos: Firebase JS SDK (rápido para Expo Go) o React Native Firebase (mejor soporte nativo pero requiere build/development clients). Documentación oficial: https://docs.expo.dev/guides/using-firebase/
- Para notificaciones push, usa el servicio de Expo o integra FCM/APNs según necesites: https://docs.expo.dev/push-notifications/push-notifications-setup/
- Para pago en Colombia, MercadoPago es una opción popular y Nequi puede integrarse vía proveedores (EBANX). Revisa las guías de integración de cada proveedor.

## Firestore (ejemplo de colecciones)
- services: { id, title, category, price, duration, description }
- stylists: { id, name, rating, bio }
- bookings: { id, userId, serviceId, stylistId, date, time, status }
- users: { id, name, email, phone }

## Firestore Rules (ejemplo simple)
Revisa `firestore.rules` incluido para una base.

---

¡Listo! Si quieres, genero ahora mismo un repositorio zip con estos archivos (listo para descargar) y puedo seguir con:
- conexión a Firebase (config + ejemplo de Auth & Firestore),
- integración de notificaciones push (Expo + FCM),
- integración de MercadoPago o Nequi (endpoints de servidor),
- panel admin web mínimo.

Dime cuál de estas tareas quieres que haga ahora y lo genero directamente.
