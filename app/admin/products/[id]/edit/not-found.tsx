import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center bg-white shadow-xl rounded-2xl p-10 border border-gray-100">
        <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-gradient-to-br from-teal-50 to-teal-100 mb-6">
          <svg
            className="w-12 h-12 text-teal-600"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M21 21l-4.35-4.35"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="11"
              cy="11"
              r="6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">Producto no encontrado</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          No pudimos encontrar el producto que intentas editar. Es posible que haya sido eliminado o que la dirección
          sea incorrecta.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver a productos
          </Link>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-teal-200 rounded-xl text-teal-700 hover:bg-teal-50 transition-all duration-200 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Crear nuevo producto
          </Link>
        </div>
      </div>
    </div>
  )
}
