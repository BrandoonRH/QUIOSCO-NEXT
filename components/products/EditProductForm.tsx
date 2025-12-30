"use client"
import { updateProduct } from "@/actions/update-product.action"
import type React from "react"

import { ProductSchema } from "@/src/schemas"
import { useParams, useRouter } from "next/navigation"
import { toast } from "react-toastify"

export default function EditProductForm({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const params = useParams()
  const { id } = params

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
    const response = await updateProduct(result.data, Number(id))
    if (response?.errors) {
      response.errors.forEach((error) => {
        toast.error(error.message)
      })
      return
    }

    toast.success("Producto Actualizado Correctamente")
    router.push("/admin/products")
  }

  return (
    <div className="bg-white mt-10 rounded-2xl shadow-lg max-w-3xl mx-auto overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600"></div>

      <div className="px-8 py-10">
        <form action={handleSubmit} className="space-y-5">
          {children}

          <input
            type="submit"
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white w-full mt-8 px-6 py-4 rounded-xl font-bold cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide"
            value="Actualizar Producto"
          />
        </form>
      </div>
    </div>
  )
}
