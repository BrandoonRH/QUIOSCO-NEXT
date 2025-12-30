import type { OrderWithProducts } from "@/src/types"

type LatesOrderProps = {
  order: OrderWithProducts
}

export default function LatesOrder({ order }: LatesOrderProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-teal-200 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-5 pb-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
            <span className="text-white font-bold text-lg">{order.name.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 font-medium mb-0.5">Orden para</p>
            <p className="text-lg font-bold text-gray-900">{order.name}</p>
          </div>
        </div>

        <div className="px-3 py-1 bg-teal-50 rounded-full border border-teal-100">
          <p className="text-xs font-semibold text-teal-700">{order.orderProducts.length} items</p>
        </div>
      </div>

      <div className="space-y-3">
        {order.orderProducts.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 group/item"
          >
            <div className="flex-shrink-0 w-7 h-7 rounded-md bg-coral-500 text-white font-bold text-sm flex items-center justify-center shadow-sm">
              {product.quantity}
            </div>

            <p className="flex-1 text-sm font-medium text-gray-700">{product.product.name}</p>

            <svg
              className="w-5 h-5 text-teal-500 opacity-0 group-hover/item:opacity-100 transition-opacity"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}
