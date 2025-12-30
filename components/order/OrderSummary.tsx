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
      <aside className="md:h-screen md:overflow-y-scroll md:w-72 lg:w-96 bg-white shadow-2xl border-l border-slate-200">
      <div className="sticky top-0 bg-gradient-to-r from-teal-500 to-teal-600 p-6 shadow-lg z-10">
        <div className="flex items-center justify-center gap-3">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1 className="text-3xl font-black text-white">Mi Pedido</h1>
        </div>
      </div>

      <div className="p-6">
        {order.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="w-24 h-24 mx-auto text-slate-300 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <p className="text-slate-500 font-medium text-lg">El pedido está vacío</p>
            <p className="text-slate-400 text-sm mt-2">Agrega productos para comenzar</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded-lg">
              <p className="font-bold text-teal-700 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                {order.length} {order.length === 1 ? "Producto listo" : "Productos listos"}
              </p>
            </div>

            <div className="space-y-3">
              {order.map((item) => (
                <ProductDetails key={item.id} item={item} />
              ))}
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-2xl border-2 border-slate-200 shadow-sm">
              <p className="text-sm text-slate-600 font-medium mb-1 uppercase tracking-wide">Total a pagar</p>
              <p className="text-4xl font-black text-slate-800">{formatCurrency(total)}</p>
            </div>

            <form action={handleCreateOrder} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nombre del Cliente</label>
                <input
                  type="text"
                  name="userName"
                  className="bg-white border-2 border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 rounded-xl p-3.5 w-full transition-all outline-none placeholder:text-slate-400"
                  placeholder="Ingresa tu nombre"
                />
              </div>

              <button
                type="submit"
                className="group relative bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 rounded-xl w-full font-black text-lg cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl uppercase tracking-wide overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Confirmar Pedido
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </aside>
  );
}
