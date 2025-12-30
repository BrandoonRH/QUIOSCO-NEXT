"use client"
import useSWR from 'swr'
import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import { OrderWithProducts } from '@/src/types';

export default function Orders() {

  const url = '/admin/orders/api';
  const fetcher = () => fetch(url).then(res => res.json()).then(data => data);
  const { data, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
    refreshInterval: 60000,
    revalidateOnFocus: false
  })


  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin"></div>
            <div
              className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-coral-500 rounded-full animate-spin"
              style={{ animationDirection: "reverse", animationDuration: "1s" }}
            ></div>
          </div>
          <p className="text-gray-600 font-medium">Cargando órdenes...</p>
        </div>
      </div>
    )

  if (data) return (
    <>
      <Heading>Administrar Órdenes</Heading>

      {data.length ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
          {data.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        /* Empty state mejorado */
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-white rounded-2xl border-2 border-dashed border-gray-300 p-12">
          <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-xl font-semibold text-gray-900 mb-2">No hay órdenes pendientes</p>
          <p className="text-gray-500 text-center">Las nuevas órdenes aparecerán aquí automáticamente</p>
        </div>
      )}
    </>
  )
}


/* 

Acción Manual ✔👈🏽🌐
import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function getPendingOrders() {
  return await prisma.order.findMany({
    where: {
      state: false
    },
    include: {
      orderProducts: {
        include: {
          product: true
        }
      }
    }
  })

}
export default async function Orders() {

  const orders = await getPendingOrders();
 
  return (
    <>
      <Heading>administrar ordenes</Heading>

      <form action={async () => {
        "use server"
        revalidatePath("/admin/orders")
      }}
      >
        <input type="submit" value="Actualizar Ordenes"  className="bg-amber-400 w-full rounded-md lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"/>
      </form>

      {orders.length ? (
          <div className="grid grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
              {orders.map(order => (
                <OrderCard
                  key={order.id}
                  order={order}
                />
              ))}
          </div>
      ) : <p>No hay Ordenes Pendientes</p>}

    </>
  )
}
 */
