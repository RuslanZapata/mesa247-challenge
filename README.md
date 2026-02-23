# 🍽️ Restaurant Finder App - Monorepo (Web & Mobile)

Este repositorio contiene una solución multiplataforma completa para la búsqueda y filtrado de restaurantes, cumpliendo con los estándares de arquitectura y rendimiento exigidos por el reto técnico.

## 📁 Estructura del Repositorio

El proyecto está organizado en dos aplicaciones principales que comparten la misma lógica de negocio:

* **/web**: Aplicación desarrollada con React 19, Vite y Tailwind CSS.
* **/mobile**: Aplicación nativa desarrollada con Expo y React Native.

---

## 🏗️ Arquitectura: Feature-Driven Architecture (FDA)

Se ha implementado una arquitectura por capas para garantizar que el código sea testeable, mantenible y escalable:



* **`shared/`**: Contiene el sistema de diseño (Themes), componentes de UI agnósticos (shadcn) y utilidades globales.
* **`features/`**: Módulos aislados por dominio (ej. `restaurants`). Cada feature tiene su propio:
    * `api/`: Comunicación con el servidor (Fake API).
    * `hooks/`: Lógica de consumo de datos con TanStack Query.
    * `store/`: Estado global de la UI con Jotai.
    * `styles/`: Definiciones visuales separadas de la lógica de componentes.
* **`pages/` o `app/`**: Puntos de entrada y configuración de rutas (Vite / Expo Router).

---

## ⚡ Optimizaciones y Decisiones Técnicas

1.  **Server State (TanStack Query)**: Gestión de caché de 5 minutos para reducir peticiones innecesarias.
2.  **Debounced Search**: La búsqueda global espera 500ms tras la última tecla pulsada para evitar el "spam" de peticiones a la API mientras el usuario escribe.
3.  **UI State (Jotai)**: Implementación de átomos para manejar filtros. En la versión Web, se sincronizan con el `hash` de la URL para permitir la persistencia al recargar.
4.  **UX Mobile**: Uso de `FlatList` con `ListHeaderComponent` y `Pull-to-Refresh` para garantizar un rendimiento fluido a 60 FPS.

---

## 🛠️ Guía de Instalación y Ejecución

Sigue estos pasos detallados para poner en marcha los proyectos en tu máquina local.

### 1. Clonar el repositorio
Primero, descarga el proyecto en tu equipo:
```bash
git clone git@github.com:RuslanZapata/mesa247-challenge.git
cd mesa247-challenge
```


### 2. Ejecutar Aplicación WEB
```bash
# Entrar a la carpeta web
cd web

# Instalar las dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```
* Accede a: `http://localhost:5173`


### 3. Ejecutar Aplicación MOBILE
```bash
# Desde la raíz, entrar a la carpeta mobile
cd mobile

# Instalar dependencias
npm install

# Iniciar Expo
npx expo start
```
* **iOS/Android**: Presiona `i` o `a` para abrir en simuladores.

* **Dispositivo Real**: Escanea el código QR con la app **Expo Go**.

---
## 📝 Notas Adicionales
* **Fake API**: Se utiliza un servicio simulado que incluye latencia artificial para demostrar el manejo de estados de carga (`Skeletons` en Web y `Spinners` en Mobile).

* **Estilos**: Se utiliza un sistema de temas centralizado en `shared/theme` para asegurar que ambas plataformas respeten la misma identidad visual.