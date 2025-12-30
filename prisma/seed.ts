/**
 * 🌱 SCRIPT DE SEMILLADO (SEEDING)
 * ---------------------------------------------------------
 * Este archivo se encarga de poblar la base de datos con datos de prueba.
 */

import { categories } from "./data/categories"; // 📁 Datos estáticos de categorías
import { products } from "./data/products";     // 📁 Datos estáticos de productos
import "dotenv/config";                         // 🔑 Carga variables de entorno (.env)
import { PrismaClient } from "@/src/generated/prisma/client"; // 🤖 Cliente generado
import { PrismaPg } from "@prisma/adapter-pg";  // 🔌 Adaptador para PostgreSQL

// 🔗 Obtenemos la URL de conexión desde el archivo .env
const connectionString = `${process.env.DATABASE_URL}`;

// 🛠️ Configuramos el adaptador de Postgres para que Prisma pueda comunicarse
const adapter = new PrismaPg({
  connectionString: connectionString,
});

// 🚀 Instanciamos el cliente de Prisma usando el adaptador
const prisma = new PrismaClient({
  adapter,
});

async function main() {
  try {
    // 🗂️ Insertar múltiples categorías a la vez
    await prisma.category.createMany({
      data: categories,
    });

    // 🍔 Insertar múltiples productos a la vez
    await prisma.product.createMany({
      data: products,
    });

    console.log("✅ Seed Listo: Datos insertados correctamente");
  } catch (error) {
    console.error("❌ Error en el seeding:", error);
  }
}

// 🏁 Ejecución del script con gestión de conexión
main()
  .then(async () => {
    // 🔌 Cerramos la conexión al terminar con éxito
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    // 🔌 Cerramos la conexión si hubo un error grave
    await prisma.$disconnect();
    process.exit(1);
  });


/*   
!💡 Conceptos Clave que debes recordar:
? createMany: Es un método de Prisma optimizado para insertar grandes volúmenes de datos en una sola consulta SQL. Es mucho más rápido que hacer un create dentro de un bucle.

? Adaptador (PrismaPg): Estás utilizando un adaptador específico. 
? Esto es útil en entornos modernos o arquitecturas Edge, permitiendo que Prisma sea más flexible con las conexiones a Postgres.

? Gestión de Conexiones: Es vital usar $disconnect(). 
? Si dejas conexiones abiertas, podrías agotar el límite de conexiones de tu base de datos (especialmente en servicios como Supabase o Neon). 

*/