import prisma from "@/lib/prisma";

export async function GET(){
    const orders = await prisma.order.findMany({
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
  }); 
  return Response.json(orders)
}