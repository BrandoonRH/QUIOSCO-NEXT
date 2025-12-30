import EditProductForm from "@/components/products/EditProductForm"
import ProductForm from "@/components/products/ProductForm"
import Heading from "@/components/ui/Heading"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { notFound} from "next/navigation"

async function getProductById(id: number) {
    return await prisma.product.findUnique({
        where: {
            id
        }
    })
}
export default async function EditProductPage({ params }: { params: { id: string } }) {

    const product = await getProductById(Number(params.id))
    if (!product) notFound()
    return (
        <>
            <Heading>Editar Producto : {product.name}</Heading>
            <Link href="/admin/products" className='bg-amber-400 w-full rounded-md lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer'>Volver</Link>
            <EditProductForm>
                <ProductForm product={product} />
            </EditProductForm>
        </>
    )
}
