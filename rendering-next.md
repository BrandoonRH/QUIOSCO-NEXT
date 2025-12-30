
# 🚀 Guía de Renderizado en Next.js (App Router)

En Next.js, decidir dónde se renderiza tu componente es clave para el rendimiento y la experiencia de usuario (UX).

---

## 🖥️ 1. Server Components (RSC)

Por defecto, todos los componentes dentro de la carpeta `app` son **Server Components**.

* **¿Dónde se ejecutan?** Exclusivamente en el servidor.
* **¿Qué llega al navegador?** HTML ligero, sin el peso del código JavaScript del componente.
* **Ventajas:**
* 🚀 Carga más rápida (menos JS en el cliente).
* 🔍 Mejor SEO (el contenido ya viene en el HTML).
* 🔐 Mayor seguridad (puedes consultar bases de datos directamente).

### 📝 Ejemplo

```tsx
// app/productos/page.tsx
// ❌ No necesita "use client"
import { db } from "@/lib/db"; 

export default async function ProductosPage() {
  // ⚡ Consulta directa a la DB en el servidor
  const productos = await db.producto.findMany(); 

  return (
    <main>
      <h1>Nuestros Productos</h1>
      <ul>
        {productos.map(p => <li key={p.id}>{p.nombre}</li>)}
      </ul>
    </main>
  );
}

```

---

## ⚡ 2. SSR (Server Side Rendering)

En el App Router, el **SSR** ocurre automáticamente en los Server Components cuando hay datos dinámicos.

* **¿Cómo funciona?** El servidor genera el HTML **en cada solicitud** (request).
* **Ideal para:** Páginas donde los datos cambian constantemente (ej. el precio de una acción o un feed de noticias).

---

## 🖱️ 3. Client Components

Son componentes que se "hidratan" en el navegador para permitir interactividad.

* **¿Cómo activarlos?** Debes escribir la directiva `"use client"` en la primera línea.
* **¿Cuándo usarlos?**
* Cuando usas **Hooks** (`useState`, `useEffect`).
* Cuando escuchas **Eventos** (`onClick`, `onChange`).
* Cuando usas APIs del navegador (`window`, `localStorage`).

### 📝 Ejemplo

```tsx
"use client"; // 👈 Indispensable para interactividad

import { useState } from "react";

export default function BotonLikes() {
  const [likes, setLikes] = useState(0);

  return (
    <button 
      className="bg-blue-500 p-2 rounded"
      onClick={() => setLikes(likes + 1)}
    >
      ❤️ Likes: {likes}
    </button>
  );
}

```

---

## 📊 Comparativa Rápida

| Característica | Server Component | Client Component |
| --- | --- | --- |
| **Fetch de datos** | ✅ Directo y rápido | ⚠️ Vía API / SWR |
| **Acceso a DB** | ✅ Sí | ❌ No |
| **Hooks (useState)** | ❌ No | ✅ Sí |
| **Eventos (onClick)** | ❌ No | ✅ Sí |
| **Peso del Bundle** | 💎 Zero JS | 📦 Incluye JS |

---

## 💡 La Regla de Oro

**"Mantén la mayor parte de tu app en el Servidor".** Solo baja al Cliente los componentes pequeños que realmente necesiten interactividad (botones, formularios, modales).
