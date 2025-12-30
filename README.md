# 🍔 Kiosco de Comida – Next.js 14

Este proyecto es un **kiosco de comida** desarrollado como **proyecto final del curso de React** impartido por **Juan Pablo**.  
La aplicación permite gestionar productos, categorías y pedidos, simulando el flujo real de un sistema de pedidos para un negocio de comida.

Está construido utilizando **Next.js 14 (App Router)**, **Prisma**, **PostgreSQL** y **Tailwind CSS**, aplicando buenas prácticas modernas de desarrollo fullstack con React.

---

## 🚀 Tecnologías utilizadas

- **Next.js 14**
  - App Router
  - Server Components & Client Components
  - Server Actions
- **React**
- **Prisma ORM**
- **PostgreSQL**
- **Tailwind CSS**
- **Zustand** (manejo de estado del carrito)
- **Zod** (validación de datos)
- **Cloudinary** (almacenamiento de imágenes)
- **Docker** (opcional para la base de datos)

---

## 📌 Funcionalidades principales

- 🛒 Carrito de pedidos en tiempo real
- 📦 Registro y administración de productos
- 🗂️ Gestión de categorías
- 🧾 Creación de pedidos
- ✅ Validación de formularios
- 💾 Persistencia de datos en PostgreSQL
- 🌐 Renderizado híbrido (estático y dinámico)
- ⚡ Uso de Server Actions para lógica del servidor

---

## 🧠 Arquitectura del proyecto

- **Server Components**
  - Consultas a la base de datos (Prisma)
  - Renderizado inicial de datos
- **Client Components**
  - Interactividad
  - Formularios
  - Estado global (Zustand)
- **Composición**
  - Uso de componentes de servidor dentro de componentes cliente mediante `children`

---

## 🗄️ Base de datos

El proyecto requiere una base de datos **PostgreSQL**.

Puedes usar:

- PostgreSQL local
- PostgreSQL en Docker
- PostgreSQL en la nube (Vercel, Railway, Supabase, etc.)

### 📄 Ejemplo con Docker

```yaml
version: "3"

services:
  postgres:
    image: postgres:15
    container_name: kiosco-db
    ports:
      - 5432:5432
    environment:
      POSTGRES_USER=brandon
      POSTGRES_PASSWORD=admin12345
      POSTGRES_DB=kiosco-db
    volumes:
      - ./postgres:/var/lib/postgresql/data
````

---

## 🔐 Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# ===============================
# DATABASE (PostgreSQL)
# ===============================
POSTGRES_URL=postgresql://USER:PASSWORD@localhost:5432/kiosco-db
POSTGRES_USER=USER
POSTGRES_PASSWORD=PASSWORD
POSTGRES_DATABASE=kiosco-db
POSTGRES_HOST=localhost

# ===============================
# PRISMA
# ===============================
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/kiosco-db

# ===============================
# CLOUDINARY
# ===============================
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret

# ===============================
# AUTH (si aplica)
# ===============================
AUTH_SECRET=tu_secret_seguro
AUTH_URL=http://localhost:3000/api/auth
```

---

## 🧬 Prisma

Ejecuta los siguientes comandos para inicializar la base de datos:

```bash
npx prisma generate
npx prisma migrate dev
```

---

## ▶️ Ejecutar el proyecto

```bash
npm install
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:3000
```

---

## 🎓 Contexto académico

Este proyecto corresponde al **último proyecto del curso de React de Juan Pablo**, integrando:

- React moderno
- Arquitectura fullstack con Next.js
- Persistencia de datos
- Buenas prácticas reales de producción

---

## 📌 Conclusión

Este kiosco de comida es un proyecto **completo y realista**, ideal como:

- Proyecto de portafolio
- Referencia para Next.js 14
- Base para un sistema de pedidos real

---

💻 Desarrollado por **Brandon Eduardo Ramírez Hernández**
🚀 Fullstack Web Developer
