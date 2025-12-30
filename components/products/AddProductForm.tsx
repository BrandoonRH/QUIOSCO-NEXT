
"use client"

import { createProduct } from "@/actions/create-product.action";
import { ProductSchema } from "@/src/schemas"
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";



export default function AddProductForm({ children }: { children: React.ReactNode }) {

    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get('name'),
            price: formData.get('price'),
            categoryId: formData.get('categoryId'),
            image: formData.get('image')
        }

        const result = ProductSchema.safeParse(data);
        if (!result.success) {
            result.error.issues.forEach(issue => {
                toast.error(issue.message)
            });
            return
        }
        const response = await createProduct(result.data);
        if (response?.errors) {
            response.errors.forEach(error => {
                toast.error(error.message)
            });
            return
        }

        toast.success("Producto creado"); 
        router.push('/admin/products')

    }
    return (
        <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
            <form action={handleSubmit} className="space-y-5">
                {children}
                <input type="submit" className="bg-indigo-500 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer " value="Registrar Producto" />
            </form>
        </div>
    )
}


/**
 * 🧩 COMPOSICIÓN ENTRE SERVER COMPONENTS Y CLIENT COMPONENTS (Next.js)
 * =========================================================================
 *
 * En Next.js (App Router), los componentes son **Server Components** por
 * defecto. Esto significa que:
 *
 *  ✅ Pueden acceder directamente a la base de datos (Prisma)
 *  ❌ NO pueden usar hooks de React ni eventos del navegador
 *
 * Por otro lado, los **Client Components**:
 *
 *  ✅ Permiten interactividad (eventos, formularios, estado)
 *  ❌ NO deberían ejecutar consultas directas a la base de datos
 *
 * -------------------------------------------------------------------------
 * 📌 PROBLEMA
 * -------------------------------------------------------------------------
 *
 * - `ProductForm` necesita consultar categorías con Prisma
 *   👉 Debe ser un **Server Component**
 *
 * - `AddProductForm` maneja el formulario y el submit
 *   👉 Debe ser un **Client Component**
 *
 * - Un Client Component NO puede importar directamente un Server Component
 *
 * -------------------------------------------------------------------------
 * ✅ SOLUCIÓN: COMPOSICIÓN DE COMPONENTES
 * -------------------------------------------------------------------------
 *
 * En lugar de importar `ProductForm` dentro de `AddProductForm`,
 * usamos **children** para que el Server Component sea:
 *
 *  🔹 Renderizado en el servidor
 *  🔹 Inyectado como hijo dentro del Client Component
 *
 * Esto permite:
 *
 *  🧠 Separar responsabilidades correctamente
 *  🔐 Mantener Prisma SOLO en el servidor
 *  ⚡ Usar interactividad sin romper las reglas de Next.js
 *
 * -------------------------------------------------------------------------
 * 🏗️ FLUJO DE RENDERIZADO
 * -------------------------------------------------------------------------
 *
 * 1️⃣ `NewProductPage` (Server Component)
 *    - Renderiza el título
 *    - Renderiza `ProductForm` (usa Prisma)
 *
 * 2️⃣ `AddProductForm` (Client Component)
 *    - Recibe `{children}`
 *    - Maneja el formulario y el submit
 *
 * 3️⃣ `ProductForm` (Server Component)
 *    - Se ejecuta en el servidor
 *    - Obtiene categorías desde la base de datos
 *    - Se renderiza dentro del formulario
 *
 * -------------------------------------------------------------------------
 * 🧠 EJEMPLO CLAVE
 * -------------------------------------------------------------------------
 *
 * <AddProductForm>
 *    <ProductForm />
 * </AddProductForm>
 *
 * 👉 `ProductForm` NO es importado por el componente cliente,
 * 👉 es pasado como contenido renderizado desde el servidor.
 *
 * -------------------------------------------------------------------------
 * ⭐ BENEFICIOS DE ESTA TÉCNICA
 * -------------------------------------------------------------------------
 *
 * ✔ Cumple las reglas de Server / Client Components
 * ✔ Evita errores de Prisma en el navegador
 * ✔ Código más limpio y escalable
 * ✔ Patrón recomendado por Next.js
 *
 * -------------------------------------------------------------------------
 * 📌 CONCLUSIÓN
 * -------------------------------------------------------------------------
 *
 * La **composición** es la forma correcta de mezclar lógica de servidor
 * con interactividad de cliente en Next.js.
 *
 * "El servidor prepara los datos, el cliente maneja la experiencia."
 *
 * =========================================================================
 */
