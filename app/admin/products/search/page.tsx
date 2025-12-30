import ProductSearchForm from "@/components/products/ProductSearchForm";
import ProductTable from "@/components/products/ProductsTable";
import Heading from "@/components/ui/Heading";
import prisma from "@/lib/prisma";
import Link from "next/link";

async function searchProducts(search: string) {
    return await prisma.product.findMany({
        where: {
            name: {
                contains: search,
                mode: 'insensitive'
            }
        },
        include: {
            category: true
        }
    })
}

export default async function SearchPage({ searchParams }: { searchParams: { search: string } }) {

    const products = await searchProducts(searchParams.search);

    return (
        <>
            <Heading>Resultado de Búsqueda: {searchParams.search}</Heading>
            <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
                <Link href="/admin/products" className='bg-amber-400 w-full rounded-md lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer'>Regresar</Link>
                <ProductSearchForm />
            </div>
            {products.length ? (
                <ProductTable
                    products={products}
                />
            ) : (
                <p>No hubo resultados</p>
            )}

        </>
    )
}
