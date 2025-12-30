/**
 * 🌎 PRISMA CLIENT (SINGLETON PATTERN)
 * ---------------------------------------------------------
 * Este archivo asegura que solo exista UNA instancia de Prisma
 * en toda nuestra aplicación, evitando errores de conexión.
 */

import { PrismaClient } from "@/src/generated/prisma/client"
import { PrismaPg } from '@prisma/adapter-pg'

// 🧠 Definimos un objeto global para persistir la instancia de Prisma
const globalForPrisma = global as unknown as {
    prisma: PrismaClient
}

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

// 🔄 Si ya existe una instancia la reutilizamos, si no, creamos una nueva
const prisma = globalForPrisma.prisma || new PrismaClient({
  adapter,
})

// 🛠️ En desarrollo guardamos la instancia en el objeto global
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma