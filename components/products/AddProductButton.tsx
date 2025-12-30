"use client"; // 🖱️ Obligatorio: usamos eventos (onClick) y hooks (useStore)

import { Product } from "@/src/generated/prisma/client";
import { useStore } from "@/src/store";

type AddProductButtonProps = {
    product: Product
}

export default function AddProductButton({ product }: AddProductButtonProps) {
    /** * 🧠 Selector de Zustand:
     * Solo extraemos 'addToCart' para que el botón no se renderice 
     * innecesariamente si otras partes del store cambian.
     */
    const addToCart = useStore(state => state.addToCart)

    return (
        <button 
          onClick={() => addToCart(product)} 
          type="button" 
          className="bg-indigo-500 hover:bg-indigo-600 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer"
        >
            Agregar
        </button>
    )
}