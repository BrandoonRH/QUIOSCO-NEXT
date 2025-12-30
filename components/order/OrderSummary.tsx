"use client"; 
// 👆 Indica que este componente se ejecuta en el CLIENTE.
// Es necesario porque usamos hooks de React, Zustand, eventos y formularios.

import { useStore } from "@/src/store";
import ProductDetails from "./ProductDetails";
import { useMemo } from "react";
import { formatCurrency } from "@/src/utils";
import { createOrder } from "@/actions/create-order.action";
import { OrderSchema } from "@/src/schemas";
import { toast } from "react-toastify";

export default function OrderSummary() {

  // 📦 Obtenemos el estado global del pedido desde Zustand
  const order = useStore(state => state.order);

  // 🧹 Acción para limpiar el pedido después de enviarlo
  const clearOrder = useStore(state => state.clearOrder);

  /**
   * 💰 Calcula el total del pedido
   * useMemo evita recalcular el total en cada render
   * solo se recalcula cuando cambia el pedido
   */
  const total = useMemo(
    () => order.reduce((total, item) => total + (item.quantity * item.price), 0),
    [order]
  );

  /**
   * 📤 Maneja el envío del formulario
   * Esta función se ejecuta en el cliente
   * pero llama a una Server Action
   */
  const handleCreateOrder = async (formaData: FormData) => {

    // 🧾 Construimos el objeto que se enviará al servidor
    const data = {
      name: formaData.get('userName'),
      total,
      order
    };

    // ✅ Validación del lado del cliente con Zod
    const validateResult = OrderSchema.safeParse(data);

    if (!validateResult.success) {
      // ❌ Mostramos errores de validación
      validateResult.error.issues.forEach(errorIssue => {
        toast.error(errorIssue.message);
      });
      return;
    }

    // 🚀 Llamada a la Server Action
    const response = await createOrder(data);

    // ❌ Errores provenientes del servidor
    if (response?.errors) {
      response.errors.forEach(errorIssue => {
        toast.error(errorIssue.message);
      });
      return;
    }

    // ✅ Pedido exitoso
    toast.success("Pedido Realizado Correctamente");
    clearOrder();
  };

  return (
    <aside className="md:h-screen md:overflow-y-scroll md:w-64 lg:w-96 p-5">
      <h1 className="text-4xl text-center font-black">Mi Pedido</h1>

      {order.length === 0 ? (
        <p className="text-center my-10">El pedido está vacío</p>
      ) : (
        <div className="mt-5">
          <p className="font-bold text-center text-green-600 my-10">
            🛒 Tienes productos listos
          </p>

          {/* 🔁 Listado de productos */}
          {order.map(item => (
            <ProductDetails key={item.id} item={item} />
          ))}

          {/* 💵 Total */}
          <p className="text-2xl mt-10 font-bold text-center">
            Total a pagar: <span>{formatCurrency(total)}</span>
          </p>

          {/* 📝 Formulario con Server Action */}
          <form
            action={handleCreateOrder}
            className="w-full mt-10 space-y-5"
          >
            <input
              type="text"
              name="userName"
              className="bg-white p-3 w-full border"
              placeholder="Nombre del Cliente"
            />

            <input
              type="submit"
              value="Confirmar Pedido"
              className="py-2 rounded uppercase text-white bg-black w-full font-bold cursor-pointer"
            />
          </form>
        </div>
      )}
    </aside>
  );
}
