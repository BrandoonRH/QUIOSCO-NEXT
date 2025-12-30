"use client"

import type React from "react"

import { createProduct } from "@/actions/create-product.action"
import { ProductSchema } from "@/src/schemas"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function AddProductForm({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  const handleSubmit = async (formData: FormData) => {
    const data = {
      name: formData.get("name"),
      price: formData.get("price"),
      categoryId: formData.get("categoryId"),
      image: formData.get("image"),
    }

    const result = ProductSchema.safeParse(data)
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        toast.error(issue.message)
      })
      return
    }
    const response = await createProduct(result.data)
    if (response?.errors) {
      response.errors.forEach((error) => {
        toast.error(error.message)
      })
      return
    }

    toast.success("Producto creado")
    router.push("/admin/products")
  }
  return (
    <div className="bg-white mt-10 px-8 py-12 rounded-2xl shadow-lg max-w-3xl mx-auto border border-gray-100 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-teal-400 to-coral-500"></div>

      <form action={handleSubmit} className="space-y-5">
        {children}
        <button
          type="submit"
          className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white w-full mt-8 p-4 rounded-xl uppercase font-bold cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
        >
          {/* SVG Icon for submit */}
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Registrar Producto
        </button>
      </form>
    </div>
  )
}
