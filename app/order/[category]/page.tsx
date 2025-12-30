/**
 * 🛣️ ARCHIVO: app/order/[category]/page.tsx
 * ---------------------------------------------------------
 * EXPLICACIÓN DEL ROUTING DINÁMICO:
 * Los corchetes [category] indican que esta parte de la URL puede ser CUALQUIER cosa.
 * Si visitas /order/cafe, el valor de 'category' será "cafe".
 * Si visitas /order/hamburguesas, será "hamburguesas".
 */

import ProductCard from "@/components/products/ProductCard";
import Heading from "@/components/ui/Heading";
import prisma from "@/lib/prisma";


async function getProductsByCategory(category: string) {
  return await prisma.product.findMany({
    where: {
      category: {
        slug: category
      }
    }
  });
}

export default async function OrderPage({ params }: { params: { category: string } }) {

  const products = await getProductsByCategory(params.category)


  return (
    <>
      <Heading>Elige y personaliza tu pedido</Heading>
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6 items-start">
        {/**La parte del cache ya biene por default en NextJs */}
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </>
  );
}

/**
 * 📌 NOTA SOBRE PARAMS:
 * En las versiones más recientes de Next.js (como Next 15), 'params' es una 
 * Promesa (Promise). Si recibes un error de "Synchronous access", 
 * deberás usar: const { category } = await params;
 */



/* 💡 Resumen de conceptos:
Rutas Estáticas: /order -> Siempre muestra lo mismo.

Rutas Dinámicas: /order/[category] -> El contenido cambia según el nombre de la carpeta en corchetes.

Params: Es el objeto que contiene las variables de tu ruta dinámica. */