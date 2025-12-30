import { completeOrder } from "@/actions/complete-order.action"
import { OrderWithProducts } from "@/src/types"
import { formatCurrency } from "@/src/utils"


type OrderCardProps = {
    order: OrderWithProducts
}
export default function OrderCard({ order }: OrderCardProps) {

    return (
        <section
            aria-labelledby="summary-heading"
            className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
        >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 via-coral-500 to-teal-500"></div>

            <div className="px-6 py-6 space-y-5">
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Cliente</p>
                        <p className="text-xl font-bold text-gray-900 truncate">{order.name}</p>
                    </div>
                </div>

                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-50 to-teal-100 px-4 py-2 rounded-xl border border-teal-200">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                    </svg>
                    <span className="text-sm font-bold text-teal-700">
                        {order.orderProducts.length} {order.orderProducts.length === 1 ? "Producto" : "Productos"}
                    </span>
                </div>

                <div className="space-y-2">
                    {order.orderProducts.map((product) => (
                        <div
                            key={product.productId}
                            className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
                        >
                            <div className="w-8 h-8 bg-gradient-to-br from-coral-500 to-coral-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                                <span className="font-black  text-sm">{product.quantity}</span>
                            </div>
                            <p className="text-sm font-medium text-gray-900 flex-1">{product.product.name}</p>
                        </div>
                    ))}
                </div>

                <div className="pt-4 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total a Pagar</span>
                        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-coral-600">
                            {formatCurrency(order.total)}
                        </span>
                    </div>
                </div>

                <form action={completeOrder}>
                    <input type="hidden" name="order_id" value={order.id} />
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold py-3.5 px-4 rounded-xl uppercase tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group"
                    >
                        <svg
                            className="w-5 h-5 group-hover:rotate-12 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Marcar como Completada
                    </button>
                </form>
            </div>
        </section>
    )
}