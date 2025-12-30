import Image from "next/image"
import { Product } from "@/src/generated/prisma/client"
import { formatCurrency, getImagePath } from "@/src/utils"
import AddProductButton from "./AddProductButton"

type ProductCardProps = {
    product: Product
}
export default function ProductCard({ product }: ProductCardProps) {

    const imagePath = getImagePath(product.image)
    return (
        <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-200">
            <div className="relative overflow-hidden">
                <Image
                    width={400}
                    height={500}
                    src={imagePath || "/placeholder.svg"}
                    alt={`Imagen del producto ${product.name}`}
                    quality={80}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Disponible
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2">{product.name}</h3>

                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Precio</p>
                        <p className="text-3xl font-black text-teal-600">{formatCurrency(product.price)}</p>
                    </div>
                    <svg className="w-12 h-12 text-teal-400 opacity-20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" />
                    </svg>
                </div>

                <AddProductButton product={product} />
            </div>
        </div>
    )
}
