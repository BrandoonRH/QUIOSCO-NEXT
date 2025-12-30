/**
 * 🏪 GLOBAL STORE CON ZUSTAND
 * ---------------------------------------------------------
 * Zustand es una librería de manejo de estado global
 * simple, ligera y sin boilerplate.
 *
 * ¿Qué resuelve?
 * - Compartir estado entre componentes
 * - Evitar prop drilling
 * - Manejar lógica compleja (carrito, pedidos)
 */

import { create } from "zustand";
import { OrderItem } from "../types";
import { Product } from "../generated/prisma/client";

interface Store {
  order: OrderItem[];           // 🛒 Estado global
  addToCart: (product: Product) => void;
  increseQuantity: (id: Product["id"]) => void;
  decreaseQuantity: (id: Product["id"]) => void;
  removeQuantity: (id: Product["id"]) => void;
  clearOrder: () => void;
}

export const useStore = create<Store>((set, get) => ({
  order: [],

  // ➕ Agregar producto al carrito
  addToCart: (product) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { categoryId, image, ...data } = product;

    let order: OrderItem[] = [];

    if (get().order.find(item => item.id === data.id)) {
      // Si existe, incrementa cantidad
      order = get().order.map(item =>
        item.id === data.id
          ? {
              ...item,
              quantity: item.quantity + 1,
              subtotal: item.price * (item.quantity + 1)
            }
          : item
      );
    } else {
      // Si no existe, lo agrega
      order = [
        ...get().order,
        { ...data, quantity: 1, subtotal: data.price }
      ];
    }

    set({ order });
  },

  // ⬆️ Incrementar cantidad
  increseQuantity: (id) => {
    set(state => ({
      order: state.order.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
              subtotal: item.price * (item.quantity + 1)
            }
          : item
      )
    }));
  },

  // ⬇️ Disminuir cantidad
  decreaseQuantity: (id) => {
    set({
      order: get().order.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
              subtotal: item.price * (item.quantity - 1)
            }
          : item
      )
    });
  },

  // ❌ Eliminar producto
  removeQuantity: (id) => {
    set(state => ({
      order: state.order.filter(item => item.id !== id)
    }));
  },

  // 🧹 Limpiar pedido
  clearOrder: () => set({ order: [] })
}));
