import ProductSearchForm from '@/components/products/ProductSearchForm';
import ProductsPagination from '@/components/products/ProductsPagination';
import ProductTable from '@/components/products/ProductsTable';
import Heading from '@/components/ui/Heading'
import prisma from '@/lib/prisma'
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react'


async function productCount() {
  return prisma.product.count();
}

async function getProducts(page: number, take: number) {

  const skip = (page - 1) * take;
  return await prisma.product.findMany({
    take,
    skip,
    include: {
      category: true
    }
  });
}

export type ProductsWithCategory = Awaited<ReturnType<typeof getProducts>>;

export default async function ProductsPage({ searchParams }: { searchParams: { page: string } }) {

  const page = +searchParams.page || 1;
  const take = 10
  if (page <= 0) redirect('/admin/products')
  const productsData = getProducts(page, take);
  const totalProductsData = productCount();

  const [products, totalProducts] = await Promise.all([productsData, totalProductsData]);

  const totalPages = Math.ceil(totalProducts / take);

  if (page > totalPages) {
    redirect('/admin/products')
  }


  return (
    <>
      <Heading>administra los productos</Heading>

      <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
        
        <ProductSearchForm/><Link  href="/admin/products/new" className='bg-amber-400 w-full rounded-md lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer'>Crear Producto</Link>
      </div>

      <ProductTable

        products={products}
      />

      <ProductsPagination
        totalPages={totalPages}
        page={page}
      />

    </>
  )
}
