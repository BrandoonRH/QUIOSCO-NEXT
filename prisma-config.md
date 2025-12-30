# 💎 Guía de Configuración: Prisma ORM en Next.js

## ¿Qué es Prisma?

**Prisma** es un **ORM** (Object-Relational Mapping) de última generación para Node.js y TypeScript. Su función principal es servir de puente entre tu código y la base de datos, permitiéndote interactuar con ella usando funciones de JavaScript en lugar de escribir SQL puro manualmente.

* **Tipado Automático:** Genera tipos de TypeScript basados en tu esquema.
* **Migraciones:** Gestiona cambios en la estructura de la base de datos de forma fácil.
* **Prisma Studio:** Una interfaz visual para ver y editar tus datos.

---

## 🛠️ Paso 1: Instalación de Dependencias

Ejecutamos los comandos para instalar las herramientas de desarrollo y el cliente de producción:

```bash
# Dependencias de desarrollo (Prisma CLI y ejecutor de TS)
pnpm i -D prisma tsx

# Dependencias de producción (Cliente y manejo de variables de entorno)
pnpm i @prisma/client dotenv

```

---

## ⚙️ Paso 2: Configuración del Entorno (`.env`)

Creamos el archivo `.env` en la raíz para conectar Prisma con nuestra base de datos local:

```bash
# 🔗 URL de conexión para PostgreSQL
# Formato: postgresql://USUARIO:PASSWORD@HOST:PUERTO/NOMBRE_DB
DATABASE_URL="postgresql://brandon:admin12345@localhost:5432/quiosco-next"

```

---

## 📝 Paso 3: Configuración de Prisma (`prisma.config.ts`)

Este archivo es el cerebro de la configuración de Prisma para el proyecto:

```typescript
import "dotenv/config"; // 🔑 Carga las variables del archivo .env
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma", // 📂 Ubicación del archivo de modelos
  migrations: {
    path: "prisma/migrations",   // 📜 Donde se guardará el historial de cambios
  },
  datasource: {
    url: process.env["DATABASE_URL"], // 🔌 Usa la URL definida en el .env
  },
});

```

---

## 🏗️ Paso 4: El Esquema y Modelo (`schema.prisma`)

Aquí defines la estructura de tus tablas usando el lenguaje de Prisma:

```prisma
// 🤖 Configuración del cliente que genera los tipos
generator client {
  provider = "prisma-client-js" // ⚠️ Nota: Asegúrate que sea prisma-client-js
  output   = "../src/generated/prisma" // 📦 Donde se guardará el código generado
}

// 🔌 Configuración de la fuente de datos
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// 📦 Modelo de Categoría: Se convertirá en una tabla en tu DB
model Category {
  id   Int    @id @default(autoincrement()) // 🔑 Llave primaria autoincremental
  name String                                // 🏷️ Nombre de la categoría
  slug String                                // 🔗 URL amigable
}

```

---

## 🚀 Paso 5: Inicialización y Generación

Finalmente, ejecutamos los comandos para activar todo:

```bash
# Inicializa el proyecto de prisma (si es la primera vez)
pnpm prisma init

# Genera el cliente de Prisma basado en tu modelo actual
# 💡 Ejecuta esto cada vez que cambies el archivo schema.prisma
pnpm prisma generate

```

---

## 📌 Información Importante para Referencia

* **`prisma generate`:** Debes correrlo **siempre** que modifiques un modelo. Esto actualiza el autocompletado (IntelliSense) en VS Code.
* **`prisma db push`:** Úsalo durante el desarrollo para enviar tus cambios del esquema a la base de datos rápidamente sin crear archivos de migración.
* **`prisma studio`:** Ejecuta `pnpm prisma studio` para abrir una herramienta web donde podrás ver los datos de tu tabla `Category` como si fuera un Excel.
* **Relaciones:** Para el Quiosco, pronto tendrás que relacionar `Category` con `Product`. Recuerda que en Prisma las relaciones se definen de forma declarativa.
