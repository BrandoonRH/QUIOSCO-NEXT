/**
 * 🍱 COMPONENTE: OrderSidebar
 * ---------------------------------------------------------
 * ⚡ ¿POR QUÉ ES UN COMPONENTE ASÍNCRONO (async)?
 * En el App Router de Next.js, este es un 'Server Component'. 
 * A diferencia del React tradicional, aquí podemos usar async/await 
 * directamente en la función del componente porque se ejecuta en el 
 * servidor de Node.js, no en el navegador del usuario.
 */

import prisma from "@/lib/prisma"
import CategoryIcon from "@/components/ui/CategoryIcon";
import Logo from "@/components/ui/Logo";

// 🔍 Función de Fetching: Se comunica directo con la DB
async function getCategories(){
  return await prisma.category.findMany(); 
}

export default async function OrderSidebar() {

  /**
   * 💡 VENTAJAS DE ESTE ENFOQUE (Server Side Fetching):
   * 1. ✅ Cero useEffect/useState: No necesitas estados complejos para cargar datos.
   * 2. ✅ Seguridad: La conexión a la DB nunca se expone al cliente (browser).
   * 3. ✅ Performance: Los datos se obtienen antes de que el HTML llegue al usuario.
   * 4. ✅ SEO: El contenido ya viene renderizado, ideal para motores de búsqueda.
   */
  const categories = await getCategories(); 

  return (
    <aside  className="md:w-72 md:h-screen bg-gradient-to-b from-teal-600 to-teal-700 shadow-2xl">
        <Logo/>
        <nav className="mt-8 px-4 space-y-2">
          {/* 🚀 Renderizado directo de los datos del servidor */}
          {categories.map(category => (
            <CategoryIcon //Mostramos el componente de Icon pasandole prop toda la categoria 
              key={category.id}
              category={category}
            />
          ))}
        </nav>
    </aside>
  )
}



/* 
!🤔 ¿Por qué puedo hacer asíncrono el componente?
? Esta es la magia de los React Server Components (RSC):

*Ejecución en el Servidor: A diferencia de los componentes tradicionales de React (que se ejecutan en el navegador), los Server Components se ejecutan en el servidor de Node.js.

*Soporte Nativo de async/await: Como el servidor puede esperar a que se resuelvan las promesas (como una consulta a la base de datos) antes de enviar el HTML al cliente, Next.js nos permite declarar componentes como async.

*Sin Necesidad de useEffect: Ya no necesitas un useState para guardar los datos y un useEffect para pedirlos. Simplemente haces el await directamente en el cuerpo del componente.

?💡 Ventajas de este enfoque:
* Velocidad: Los datos se obtienen lo más cerca posible de la base de datos.

* Menos Código: Te ahorras manejar estados de carga manualmente (loading, error) en muchos casos.

* Seguridad: Las credenciales y la lógica de la base de datos nunca llegan al navegador del usuario. 

*/