"use server"; 
// 👆 Marca esta función para ejecutarse EXCLUSIVAMENTE en el servidor

import prisma from "@/lib/prisma";
import { OrderSchema } from "@/src/schemas";

export async function createOrder(data: unknown) {

  // 🔐 Validación del lado del servidor (NUNCA confiar solo en el cliente)
  const validateResult = OrderSchema.safeParse(data);

  if (!validateResult.success) {
    return {
      errors: validateResult.error.issues
    };
  }

  try {
    // 💾 Guardamos la orden y sus productos relacionados
    await prisma.order.create({
      data: {
        name: validateResult.data.name,
        total: validateResult.data.total,
        orderProducts: {
          create: validateResult.data.order.map(product => ({
            productId: product.id,
            quantity: product.quantity
          }))
        }
      }
    });
  } catch (error) {
    console.error(error);
  }
}
/* 

!📌 ¿Qué son los Server Actions? (Referencia)

*Son funciones que se ejecutan en el servidor
*Se pueden llamar directamente desde componentes de cliente
*Eliminan la necesidad de crear endpoints REST manuales
*Mejoran la seguridad (no exponen lógica sensible)
*Funcionan perfecto con formularios (form action={fn})

? 👉 Ideales para:

*Crear pedidos
*Guardar datos en BD
*Autenticación
*Mutaciones seguras


*/