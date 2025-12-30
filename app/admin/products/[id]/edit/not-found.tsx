

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="max-w-xl w-full text-center bg-white dark:bg-gray-800 shadow-md rounded-lg p-8">
        <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-900 mb-6">
          <svg className="w-12 h-12 text-indigo-600 dark:text-indigo-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Producto no encontrado</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">No pudimos encontrar el producto que intentas editar. Es posible que haya sido eliminado o que la dirección sea incorrecta.</p>

        <div className="flex items-center justify-center gap-3">
          <Link href="/admin/products" className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md shadow-sm">
            ← Volver a productos
          </Link>
          <Link href="/admin/products/new" className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
            Crear nuevo producto
          </Link>
        </div>
      </div>
    </div>
  )
}
