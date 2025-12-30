import Link from "next/link"
import { formatCurrency } from "@/src/utils"
import type { ProductsWithCategory } from "@/app/admin/products/page"

type ProductTableProps = {
  products: ProductsWithCategory
}

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="mt-8">
      <div className="overflow-hidden rounded-2xl shadow-lg border-2 border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gradient-to-r from-teal-50 to-teal-100">
              <tr>
                <th scope="col" className="py-4 pl-6 pr-3 text-left text-sm font-bold text-teal-900">
                  Producto
                </th>
                <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-teal-900">
                  Precio
                </th>
                <th scope="col" className="px-3 py-4 text-left text-sm font-bold text-teal-900">
                  Categoría
                </th>
                <th scope="col" className="relative py-4 pl-3 pr-6">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-teal-50 transition-colors duration-150">
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-semibold text-gray-900">
                    {product.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-coral-600">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-700">
                      {product.category.name}
                    </span>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-800 font-semibold hover:underline transition-colors duration-150"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Editar
                      <span className="sr-only">{product.name}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
