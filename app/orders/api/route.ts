import prisma from "@/lib/prisma";


export async function GET(){
    const orders = await prisma.order.findMany({
        where: {
            orderReadyAt: {
                not: null
            }
        },
        orderBy: {
            orderReadyAt: 'desc'
        },
        include: {
            orderProducts: {
                include: {
                    product: true
                }
            }
        },
        take: 5
    })
    return Response.json(orders)
}