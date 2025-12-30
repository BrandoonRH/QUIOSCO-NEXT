# Server Actions en Next.js - Guía Completa

## 📋 Índice

1. [¿Qué son las Server Actions?](#qué-son-las-server-actions)
2. [Cómo funcionan](#cómo-funcionan)
3. [Configuración necesaria](#configuración-necesaria)
4. [Tipos de Server Actions](#tipos-de-server-actions)
5. [Uso básico](#uso-básico)
6. [Validación y manejo de errores](#validación-y-manejo-de-errores)
7. [Revalidación de datos](#revalidación-de-datos)
8. [Seguridad](#seguridad)
9. [Patrones comunes](#patrones-comunes)
10. [Limitaciones y consideraciones](#limitaciones-y-consideraciones)
11. [Ejemplos prácticos](#ejemplos-prácticos)

## 🤔 ¿Qué son las Server Actions?

Las **Server Actions** son funciones asíncronas que se ejecutan en el servidor. Permiten ejecutar código del lado del servidor directamente desde componentes React, sin necesidad de crear manualmente API endpoints.

### Características principales

- ✅ Se ejecutan exclusivamente en el servidor
- ✅ Pueden ser llamadas desde componentes cliente
- ✅ Integración directa con el sistema de caché de Next.js
- ✅ Soporte para formularios y eventos personalizados
- ✅ TypeScript nativo

## ⚙️ Cómo funcionan

```javascript
// Cuando llamas una Server Action desde el cliente:
// 1. Next.js serializa los argumentos
// 2. Envía una solicitud POST al servidor
// 3. Ejecuta la función en el entorno del servidor
// 4. Devuelve la respuesta serializada al cliente
```

## 🔧 Configuración necesaria

### Next.js 14+ (App Router)

En tu `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // A partir de Next.js 15, ya no es experimental
    serverActions: true,
  },
};

module.exports = nextConfig;
```

### Variables de entorno

Asegúrate de configurar la clave de encriptación para producción:

```
# .env.local
NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=tu-clave-secreta
```

Para generar una clave:

```bash
openssl rand -base64 32
```

## 📝 Tipos de Server Actions

### 1. **Inline Server Actions** (en componentes servidor)

```javascript
// app/actions.js o dentro de un componente servidor
'use server';

export async function crearUsuario(formData) {
  // Lógica del servidor
  const nombre = formData.get('nombre');
  await db.usuarios.create({ data: { nombre } });
}
```

### 2. **Server Components con Actions**

```javascript
// app/page.js
import { agregarItem } from './acciones';

export default function Pagina() {
  return (
    <form action={agregarItem}>
      <input type="text" name="item" />
      <button type="submit">Agregar</button>
    </form>
  );
}
```

### 3. **Client Components que usan Server Actions**

```javascript
// components/ClienteComponente.js
'use client';

import { actualizarPerfil } from '../acciones';
import { useTransition } from 'react';

export function ClienteComponente() {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData) => {
    startTransition(() => {
      actualizarPerfil(formData);
    });
  };

  return (
    <form action={handleSubmit}>
      {/* campos del formulario */}
    </form>
  );
}
```

## 🚀 Uso básico

### Ejemplo 1: Formulario básico

```javascript
// app/acciones/usuarios.js
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function crearUsuario(formData) {
  const nombre = formData.get('nombre');
  const email = formData.get('email');
  
  // Validación básica
  if (!nombre || !email) {
    return { error: 'Campos requeridos' };
  }

  // Inserción en base de datos
  await db.usuario.create({
    data: { nombre, email }
  });

  // Revalidar la caché
  revalidatePath('/usuarios');
  
  // Redirigir
  redirect('/usuarios');
}

// app/usuarios/crear/page.js
import { crearUsuario } from '../acciones/usuarios';

export default function CrearUsuarioPage() {
  return (
    <form action={crearUsuario}>
      <input name="nombre" placeholder="Nombre" />
      <input name="email" type="email" placeholder="Email" />
      <button type="submit">Crear Usuario</button>
    </form>
  );
}
```

### Ejemplo 2: Con useFormState (manejo de estado del formulario)

```javascript
// app/acciones.js
'use server';

export async function registrarUsuario(prevState, formData) {
  const email = formData.get('email');
  
  // Validación
  if (!email.includes('@')) {
    return {
      error: 'Email inválido',
      success: false
    };
  }
  
  // Guardar en DB
  await db.usuarios.create({ data: { email } });
  
  return {
    success: true,
    message: 'Usuario registrado'
  };
}

// app/componentes/FormularioRegistro.js
'use client';

import { useFormState } from 'react-dom';
import { registrarUsuario } from '../acciones';

export default function FormularioRegistro() {
  const [state, formAction] = useFormState(registrarUsuario, null);

  return (
    <form action={formAction}>
      <input name="email" type="email" />
      <button type="submit">Registrar</button>
      
      {state?.error && (
        <p className="error">{state.error}</p>
      )}
      
      {state?.success && (
        <p className="success">{state.message}</p>
      )}
    </form>
  );
}
```

## ✅ Validación y manejo de errores

### 1. **Validación con Zod**

```javascript
// app/lib/validacion.js
import { z } from 'zod';

export const usuarioSchema = z.object({
  nombre: z.string().min(2),
  email: z.string().email(),
  edad: z.number().min(18)
});

// app/acciones.js
'use server';

import { usuarioSchema } from './lib/validacion';

export async function crearUsuario(formData) {
  const rawData = {
    nombre: formData.get('nombre'),
    email: formData.get('email'),
    edad: Number(formData.get('edad'))
  };

  const resultado = usuarioSchema.safeParse(rawData);

  if (!resultado.success) {
    return {
      error: resultado.error.flatten().fieldErrors
    };
  }

  // Continuar con la lógica...
}
```

### 2. **Manejo de errores global**

```javascript
'use server';

export async function accionSegura(formData) {
  try {
    // Lógica que puede fallar
    await db.operacionRiesgosa();
    
    return { success: true };
  } catch (error) {
    console.error('Error en server action:', error);
    
    // No exponer detalles internos al cliente
    return {
      error: 'Ocurrió un error. Por favor, intenta nuevamente.'
    };
  }
}
```

## 🔄 Revalidación de datos

```javascript
'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

export async function actualizarProducto(formData) {
  const id = formData.get('id');
  
  // Actualizar en base de datos
  await db.productos.update({
    where: { id },
    data: { /* datos actualizados */ }
  });

  // Opción 1: Revalidar una ruta específica
  revalidatePath('/productos/[id]', 'page');
  
  // Opción 2: Revalidar múltiples rutas
  revalidatePath('/productos');
  
  // Opción 3: Revalidar por tag
  revalidateTag('productos');
  
  // Opción 4: Revalidar todo
  revalidatePath('/', 'layout');
}
```

## 🔒 Seguridad

### 1. **Autenticación y autorización**

```javascript
'use server';

import { auth } from './auth';
import { redirect } from 'next/navigation';

export async function accionProtegida(formData) {
  const session = await auth();
  
  if (!session) {
    redirect('/login');
  }
  
  if (!session.user.roles.includes('admin')) {
    return { error: 'No autorizado' };
  }
  
  // Lógica para usuarios autenticados y autorizados
}
```

### 2. **Protección contra CSRF**

Next.js incluye protección CSRF automática para Server Actions.

### 3. **Validación de entrada**

```javascript
'use server';

import { sanitize } from 'dompurify';

export async function crearComentario(formData) {
  const contenido = formData.get('contenido');
  
  // Sanitizar entrada
  const contenidoLimpio = sanitize(contenido);
  
  // Validar longitud
  if (contenidoLimpio.length > 1000) {
    return { error: 'Comentario muy largo' };
  }
  
  // Guardar contenido sanitizado
  await db.comentarios.create({
    data: { contenido: contenidoLimpio }
  });
}
```

### 4. **Rate limiting**

```javascript
'use server';

import { rateLimit } from './lib/rate-limit';

export async function accionLimitada(formData) {
  const ip = headers().get('x-forwarded-for');
  
  // Verificar límite de tasa
  const { success } = await rateLimit.limit(ip);
  
  if (!success) {
    return { error: 'Demasiadas solicitudes' };
  }
  
  // Continuar con la lógica...
}
```

## 🏗️ Patrones comunes

### 1. **Optimistic Updates**

```javascript
'use client';

import { useOptimistic } from 'react';
import { likePost } from './acciones';

export function LikeButton({ postId, initialLikes }) {
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    initialLikes,
    (state) => state + 1
  );

  const handleClick = async () => {
    addOptimisticLike(1);
    await likePost(postId);
  };

  return (
    <button onClick={handleClick}>
      Likes: {optimisticLikes}
    </button>
  );
}
```

### 2. **Progreso de formulario**

```javascript
'use client';

import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Enviando...' : 'Enviar'}
    </button>
  );
}

export function Formulario() {
  return (
    <form action={miAccion}>
      {/* campos */}
      <SubmitButton />
    </form>
  );
}
```

### 3. **Acciones con argumentos**

```javascript
'use server';

export async function actualizarCampo(id, campo, valor) {
  // Validar y actualizar
  await db.registro.update({
    where: { id },
    data: { [campo]: valor }
  });
  
  revalidatePath(`/registros/${id}`);
}

// Uso desde cliente
'use client';

import { actualizarCampo } from './acciones';

function CampoEditable({ id, campo, valor }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleGuardar = async (nuevoValor) => {
    await actualizarCampo(id, campo, nuevoValor);
    setIsEditing(false);
  };

  // ... UI para edición
}
```

## ⚠️ Limitaciones y consideraciones

### Limitaciones técnicas

1. **Tamaño de payload**: Los argumentos deben ser serializables
2. **No streaming**: No soportan respuestas en stream
3. **Tiempo de ejecución**: Máximo tiempo de ejecución (por defecto 15s en Vercel)
4. **Sin WebSockets**: No mantienen conexiones persistentes

### Mejores prácticas

1. **Mantén las acciones pequeñas y específicas**
2. **Valida siempre en el servidor** (no confíes en validación del cliente)
3. **Usa tipos explícitos** con TypeScript
4. **Maneja errores adecuadamente**
5. **Considera rate limiting** para acciones públicas

### Cuando NO usar Server Actions

- Para archivos muy grandes (usar upload APIs)
- Operaciones en tiempo real (usar WebSockets)
- Cuando necesitas control granular sobre headers/responses

## 💡 Ejemplos prácticos

### Ejemplo completo: Sistema de tareas

```javascript
// app/acciones/tareas.js
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const esquemaTarea = z.object({
  titulo: z.string().min(1).max(100),
  descripcion: z.string().max(500).optional(),
  completada: z.boolean().default(false)
});

export async function crearTarea(formData) {
  const resultado = esquemaTarea.safeParse({
    titulo: formData.get('titulo'),
    descripcion: formData.get('descripcion'),
    completada: false
  });

  if (!resultado.success) {
    return {
      error: resultado.error.flatten().fieldErrors
    };
  }

  try {
    await db.tarea.create({
      data: resultado.data
    });

    revalidatePath('/tareas');
    return { success: true };
  } catch (error) {
    return {
      error: 'Error al crear la tarea'
    };
  }
}

export async function toggleTarea(id, completada) {
  await db.tarea.update({
    where: { id },
    data: { completada: !completada }
  });

  revalidatePath('/tareas');
}

export async function eliminarTarea(id) {
  await db.tarea.delete({
    where: { id }
  });

  revalidatePath('/tareas');
}
```

### Ejemplo: Upload de imágenes (con Cloudinary)

```javascript
'use server';

import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export async function subirImagen(formData) {
  const archivo = formData.get('imagen');
  
  if (!archivo || !(archivo instanceof File)) {
    return { error: 'Archivo no válido' };
  }

  const arrayBuffer = await archivo.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const resultado = await new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: 'perfiles' }, (error, resultado) => {
        if (error) reject(error);
        else resolve(resultado);
      })
      .end(buffer);
  });

  return { url: resultado.secure_url };
}
```

## 📚 Recursos adicionales

- [Documentación oficial de Next.js](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions)
- [Patrones de Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Seguridad en Next.js](https://nextjs.org/docs/app/building-your-application/security)

---

**Consejo final**: Las Server Actions son poderosas pero deben usarse con criterio. Siempre considera si necesitas realmente una Server Action o si un API Route tradicional sería más apropiado para tu caso de uso específico.
