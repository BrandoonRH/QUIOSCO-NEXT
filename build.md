# 📑 Guía de Build y Despliegue en Next.js

Si vienes de trabajar con **Vite** o **Express**, el proceso de compilación de Next.js puede parecer confuso al principio. Aquí tienes todo lo necesario para entender qué sucede cuando ejecutas `pnpm build`.

---

## 1. ¿Dónde está mi carpeta "dist"?

En Next.js, el equivalente a la carpeta `dist` es **`.next`**.

* **Ubicación:** Se encuentra en la raíz de tu proyecto.
* **Nota:** Por defecto, VS Code suele "atenuar" o esconder archivos que empiezan con punto, pero ahí es donde vive tu aplicación compilada.
* **Contenido:** Dentro encontrarás el código de servidor, los chunks de JavaScript para el cliente, los archivos `.html` de las páginas estáticas y el CSS optimizado.

---

## 2. Tipos de Rutas en el Build

Cuando termina el build, verás símbolos junto a tus rutas. Esto es vital para el rendimiento:

| Símbolo | Tipo | Significado |
| :--- | :--- | :--- |
| **○** | **Static** | La página se generó como un archivo HTML estático en el build. Es súper rápida. |
| **ƒ** | **Dynamic** | La página depende de datos en tiempo real (ej. SearchParams, Cookies). Se genera en el servidor en cada solicitud. |

---

## 3. Comandos Principales

A diferencia de un proyecto de solo frontend, aquí el ciclo de vida es:

1. `pnpm dev`: Entorno de desarrollo (HMR, logs detallados).
2. `pnpm build`: Compila la app para producción (crea `.next`).
3. `pnpm start`: Levanta un servidor de Node.js que sirve la carpeta `.next`. **Es lo que debes usar en producción.**

---

## 4. Diferencias Clave con Vite/React

| Característica | Vite (React SPA) | Next.js (App Router) |
| :--- | :--- | :--- |
| **Resultado** | Un puñado de archivos estáticos (JS, HTML, CSS). | Un híbrido de archivos estáticos y código de Node.js (Servidor). |
| **Hosting** | Cualquier hosting estático (S3, GitHub Pages). | Requiere un entorno con Node.js (Vercel, VPS, Docker). |
| **Rutas** | Manejadas por el navegador (React Router). | Manejadas principalmente por el servidor. |

---

## 5. Información Adicional de Consulta

### ¿Qué archivos subir al servidor (VPS)?

Si no usas Vercel y despliegas en tu propio servidor Linux, no subas la carpeta `node_modules`. El flujo ideal es:

1. Copiar todo el proyecto (excepto `node_modules` y `.next` local).
2. Ejecutar `pnpm install --frozen-lockfile`.
3. Ejecutar `pnpm build`.
4. Ejecutar `pm2 start pnpm --name "mi-app" -- start`.

### Hidratación

Recuerda que en Next.js el HTML llega ya construido desde el servidor. El proceso por el cual React toma ese HTML y le añade la interactividad (eventos de click, estado, etc.) se llama **Hidratación**.

### Variables de Entorno

* `NEXT_PUBLIC_...`: Variables accesibles desde el navegador.
* Sin prefijo: Variables privadas que **solo** viven en el servidor (ideales para tokens de API o llaves de base de datos).
