"use client"
import useSWR  from 'swr'
import OrderCard from "@/components/order/OrderCard";
import Heading from "@/components/ui/Heading";
import { OrderWithProducts } from '@/src/types';

export default  function Orders() {

 const url = '/admin/orders/api'; 
 const fetcher = () => fetch(url).then(res => res.json()).then(data => data); 
  const {data, isLoading} = useSWR<OrderWithProducts[]>(url, fetcher, {
    refreshInterval: 60000,
    revalidateOnFocus: false
  })


  if(isLoading) return <p>Cargando...</p>
 
  if(data) return (
    <>
      <Heading>administrar ordenes</Heading>

    

      {data.length ? (
          <div className="grid grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
              {data.map(order => (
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
