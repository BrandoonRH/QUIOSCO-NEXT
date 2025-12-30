import { z } from "zod";

/**
 * 🧪 ZOD
 * ---------------------------------------------------------
 * Zod es una librería de validación y tipado.
 *
 * ¿Para qué sirve?
 * - Validar datos en runtime
 * - Garantizar estructuras correctas
 * - Evitar datos corruptos
 * - Compartir validaciones entre cliente y servidor
 */

export const OrderSchema = z.object({
  name: z.string().min(1, { message: "Nombre es requerido" }),
  total: z.number().min(1, { message: "Error en el total de la orden" }),
  order: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      price: z.number(),
      quantity: z.number(),
      subtotal: z.number(),
    })
  ),
});

export const OrderIdSchema = z.object({
  orderId: z
    .string()
    .transform((value) => parseInt(value))
    .refine((value) => value > 0, { error: "Error en el ID" }),
});

export const SearchSchema = z.object({
  search: z.string().trim().min(1, { error: "La búsqueda no puede ir vacia" }),
});

export const ProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "El Nombre del Producto no puede ir vacio" }),
  price: z
    .string()
    .trim()
    .transform((value) => parseFloat(value))
    .refine((value) => value > 0, { message: "Precio no válido" })
    .or(z.number().min(1, { message: "La Categoría es Obligatoria" })),
  categoryId: z
    .string()
    .trim()
    .transform((value) => parseInt(value))
    .refine((value) => value > 0, { message: "La Categoría es Obligatoria" })
    .or(z.number().min(1, { message: "La Categoría es Obligatoria" })),
  image: z.string().min(1, { error: "La imagen es requerida" }),
});
