import EditProductForm from "@/components/products/EditProductForm"
import ProductForm from "@/components/products/ProductForm"
import Heading from "@/components/ui/Heading"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getProductById(id: number) {
  return await prisma.product.findUnique({
    where: {
      id,
    },
  })
}

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(Number(params.id))
  if (!product) notFound()

  return (
    <>
      <Heading>Editar Producto : {product.name}</Heading>

      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-xl px-6 py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-200 mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver
      </Link>

      <EditProductForm>
        <ProductForm product={product} />
      </EditProductForm>
    </>
  )
}
