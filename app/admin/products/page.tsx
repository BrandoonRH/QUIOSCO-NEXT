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

      <div className="flex flex-col gap-5 lg:flex-row lg:justify-between lg:items-center">
        <ProductSearchForm />

        <Link
          href="/admin/products/new"
          className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 w-full rounded-xl lg:w-auto text-lg px-8 py-3 text-center font-bold cursor-pointer text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Crear Producto
        </Link>
      </div>

      <ProductTable products={products} />

      <ProductsPagination totalPages={totalPages} page={page} />
    </>
  )
}
