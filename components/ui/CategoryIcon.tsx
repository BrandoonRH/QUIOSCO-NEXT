"use client"

/**
 * 🎨 COMPONENTE: CategoryIcon
 * ---------------------------------------------------------
 * Su función es mostrar el nombre y el icono de una categoría específica.
 * Al ser un componente de presentación, recibe la data mediante Props.
 */

import { Category } from "@/src/generated/prisma/client" // 🧩 Importa el tipo generado automáticamente por Prisma
import Image from "next/image" // 🚀 Componente de Next para optimización inteligente de imágenes
import Link from "next/link"
import { useParams } from "next/navigation"

// 📝 Definición de los tipos para las Props: Asegura que el objeto recibido sea una 'Category' válida
type CategoryIconProps = {
  category: Category
}

export default function CategoryIcon({ category }: CategoryIconProps) {

  //Usamos el hook de useParams por que el prop de params no esta disponible en todos los componentes, solo en: page.tsx, layout.tsx, route.tsx y 
  const params = useParams<{
    category: string
  }>();

  return (
    <div className={`flex items-center w-full border-t border-gray-200 rounded-sm p-3 last-of-type:border-b ${params.category === category.slug && 'bg-amber-400'}`}>

      {/* 🖼️ Contenedor de la Imagen */}
      <div className="relative size-16">
        {/* Next.js Image con 'fill': 
                   Llena el contenedor padre relativo. 
                   La ruta de la imagen es dinámica basada en el 'slug'.
                */}
        <Image
          src={`/icon_${category.slug}.svg`}
          alt={`Imagen de la categoria ${category.name}`}
          fill
        />
      </div>

      {/* 🏷️ Nombre de la Categoría */}
      <Link href={`/order/${category.slug}`} className="text-lg font-bold ml-4 text-gray-800">
        {category.name}
      </Link>
    </div>
  )
}

/**
 * 💡 ¿QUÉ HACE EL COMPONENTE <Link>?
 * ---------------------------------------------------------
 * 1. 🚀 Navegación del lado del cliente (SPA): No recarga toda la página, solo cambia el contenido.
 * 2. ⚡ Prefetching: Next.js descarga los datos de la ruta en segundo plano cuando el link
 * aparece en pantalla, haciendo que el cambio sea instantáneo al hacer clic.
 * 3. 🌐 Accesibilidad: Se renderiza como un <a> estándar para que los motores de búsqueda (SEO) lo sigan.
 */