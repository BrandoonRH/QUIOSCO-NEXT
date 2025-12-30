"use client";
import useSWR from 'swr';
import Logo from '@/components/ui/Logo'
import React from 'react'
import { OrderWithProducts } from '@/src/types';
import LatesOrder from '@/components/order/LatesOrder';

export default function OrdersPage() {

    const url = '/orders/api';
    const fetcher = () => fetch(url).then(res => res.json()).then(data => data);
    const { data, isLoading } = useSWR<OrderWithProducts[]>(url, fetcher, {
        refreshInterval: 10000,
        revalidateOnFocus: false
    })


    if (isLoading) return <p>Cargando...</p>
    return (
        <>
            <h1 className='text-center mt-20 text-6xl font-black'>Ordenes Listas!!</h1>
            <Logo />

            {data?.length ? (
                <div className='grid grid-cols-1 gap-5 max-w-5xl mx-auto mt-10 '>
                    {data.map(order => (
                        <LatesOrder
                            key={order.id}
                            order={order}
                        />
                    ))}
                </div>
            ) : (
                <p className='text-center'>No hay ordenes listas </p>
            )}
        </>
    )
}
