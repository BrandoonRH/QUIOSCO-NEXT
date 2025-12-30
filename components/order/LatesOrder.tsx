import { OrderWithProducts } from '@/src/types'
import React from 'react'

type LatesOrderProps = {
    order: OrderWithProducts
}
export default function LatesOrder({ order }: LatesOrderProps) {
    return (
        <div className='bg-white shadow p-5 space-y-5 rounded-lg'>
            <p>Cliente: {order.name}</p>
            <ul
                className='divide-y divide-gray-200 border-t border-gray-200 text-sm font-medium text-gray-500'
                role='list'>
                {order.orderProducts.map(product => (
                    <li
                        key={product.id}
                        className='flex py-6 text-lg'
                    >
                        <p>
                            <span>{(product.quantity)} {" "}</span>
                            {product.product.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}
