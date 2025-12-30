"use client"
import useSWR from "swr"
import Logo from "@/components/ui/Logo"
import type { OrderWithProducts } from "@/src/types"
import LatesOrder from "@/components/order/LatesOrder"
import Image from "next/image"

export default function OrdersPage() {
    const url = "/orders/api"
    const fetcher = () =>
        fetch(url)
            .then((res) => res.json())
            .then((data) => data)
    const { data, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
        refreshInterval: 10000,
        revalidateOnFocus: false,
    })

    if (isLoading)
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center">
                        <div className="w-12 h-12 border-3 border-teal-600/30 border-t-teal-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="text-gray-500 font-medium">Cargando órdenes...</p>
                </div>
            </div>
        )

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                            <Image
                                fill
                                alt="Logo FreshCoffe"
                                src="/logo.svg"
                            />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Órdenes Listas</h1>
                            <p className="text-sm text-gray-500">Se actualizan automáticamente</p>
                        </div>
                    </div>

                    {data && data.length > 0 && (
                        <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-full border border-teal-200">
                            <span className="w-2 h-2 bg-teal-600 rounded-full animate-pulse"></span>
                            <span className="text-sm font-semibold text-teal-700">
                                {data.length} {data.length === 1 ? "orden" : "órdenes"}
                            </span>
                        </div>
                    )}
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {data?.length ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {data.map((order) => (
                            <LatesOrder key={order.id} order={order} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No hay órdenes pendientes</h3>
                        <p className="text-gray-500 text-center max-w-sm">Las órdenes listas aparecerán aquí automáticamente</p>
                    </div>
                )}
            </main>
        </div>
    )
}
