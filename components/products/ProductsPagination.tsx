import Link from "next/link"

export default function ProductsPagination({ page, totalPages }: { page: number; totalPages: number }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex justify-center items-center gap-2 py-10">
      {page > 1 && (
        <Link
          href={`/admin/products?page=${page - 1}`}
          className="bg-white hover:bg-teal-50 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-teal-600 border-2 border-gray-200 hover:border-teal-300 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      )}

      <div className="flex gap-1">
        {pages.map((currentPage) => (
          <Link
            key={currentPage}
            className={`${
              page === currentPage
                ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white border-teal-600 shadow-md"
                : "bg-white hover:bg-teal-50 text-gray-700 hover:text-teal-600 border-gray-200 hover:border-teal-300"
            } px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all duration-200 hover:shadow-md`}
            href={`/admin/products?page=${currentPage}`}
          >
            {currentPage}
          </Link>
        ))}
      </div>

      {page < totalPages && (
        <Link
          href={`/admin/products?page=${page + 1}`}
          className="bg-white hover:bg-teal-50 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-teal-600 border-2 border-gray-200 hover:border-teal-300 transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </nav>
  )
}
