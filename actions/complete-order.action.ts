"use server";

import prisma from "@/lib/prisma";
import { OrderIdSchema } from "@/src/schemas";
import { revalidatePath } from "next/cache";

export async function completeOrder(formData: FormData) {
  const data = {
    orderId: formData.get("order_id")!,
  };

  const result = OrderIdSchema.safeParse(data);

  if (result.success) {
    try {
      await prisma.order.update({
        where: {
          id: result.data.orderId,
        },
        data: {
          state: true,
          orderReadyAt: new Date(Date.now()),
        },
      });

      //Revalidar datos
      revalidatePath("/admin/orders");
    } catch (error) {
      console.error(error);
    }
  }
}
