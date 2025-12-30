/**
 * 📄 ARCHIVO RESERVADO: page.tsx
 * ---------------------------------------------------------
 * En Next.js (App Router), 'page.tsx' es un archivo especial.
 * 🎯 Su función es definir la interfaz pública de una ruta.
 * * 📍 Ubicación: /app/page.tsx -> Corresponde a la ruta raíz (/)
 * 💡 Nota: Si estuviera en /app/dashboard/page.tsx, sería (/dashboard)
 */

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/order/cafe")
}


/* 
!💡 Un par de puntos clave sobre page.tsx:

*Renderizado del lado del Servidor (SSR): 
  Por defecto, en la carpeta app, todos los componentes son Server Components. 
  Esto significa que se renderizan en el servidor y llegan al navegador como HTML puro, lo que es genial para el SEO.
*Exportación Obligatoria: 
  Siempre debe tener un export default para que Next.js sepa qué renderizar al visitar esa URL. 

  
*/