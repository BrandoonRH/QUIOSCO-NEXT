"use client"

import { SearchSchema } from "@/src/schemas"
import { toast } from "react-toastify"
import { redirect } from "next/navigation"

export default function ProductSearchForm() {
  const handleSeachForm = (formData: FormData) => {
    const data = {
      search: formData.get("search"),
    }

    const validateResult = SearchSchema.safeParse(data)
    if (!validateResult.success) {
      validateResult.error.issues.forEach((issue) => {
        toast.error(issue.message)
      })
      return
    }
    redirect(`/admin/products/search?search=${validateResult.data.search}`)
  }

  return (
    <form action={handleSeachForm} className="flex items-center gap-3 w-full lg:w-auto">
      <div className="relative flex-1 lg:w-96">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          name="search"
          placeholder="Buscar productos..."
          className="pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200 w-full transition-all duration-200"
        />
      </div>
      <button
        type="submit"
        className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 px-6 py-3 rounded-xl text-white font-semibold cursor-pointer shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
      >
        Buscar
      </button>
    </form>
  )
}
