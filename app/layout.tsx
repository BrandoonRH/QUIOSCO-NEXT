/**
 * 🏗️ ARCHIVO RESERVADO: layout.tsx (Root Layout)
 * ---------------------------------------------------------
 * Este es el diseño principal que envuelve a toda tu aplicación.
 * 🧬 Mantiene el estado y no se vuelve a renderizar al navegar.
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google"; // 🔤 Optimización de fuentes de Google
import "./globals.css"; // 🎨 Estilos globales aplicados a toda la app

// 📌 Definición de Metadata: SEO y título que aparece en la pestaña del navegador
export const metadata: Metadata = {
  title: "Quiosco APP",
  description: "Ultimo Proyecto CURSO React JUAN",
};

// 🖋️ Configuración de la fuente Inter con sus diferentes grosores
const font = Inter({
  subsets: ['latin'],
  weight: ['400', '700', '900']
})

export default function RootLayout({
  children, // 📥 Aquí se inyectan las páginas (page.tsx) y otros layouts
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 🚀 Se aplica la fuente y clases de Tailwind al body */}
       <body className={`font-sans antialiased bg-gradient-to-br from-slate-50 to-slate-100`}>
        {children} 
      </body>
    </html>
  );
}


/* Archivo,Icono,Propósito
layout.tsx,🏗️,"Define una estructura compartida (navbar, footer). Envuelve a las páginas."
page.tsx,📄,El contenido único de una ruta. Es lo que el usuario ve al navegar.
loading.tsx,⌛,Interfaz de carga automática mientras se obtienen los datos (usa Suspense).
not-found.tsx,🚫,Se muestra cuando una ruta no existe o se llama a la función notFound().
error.tsx,⚠️,Captura errores inesperados en el cliente y muestra una UI de recuperación.
route.ts,🌐,"Permite crear rutas de API personalizadas (GET, POST, etc.) que devuelven JSON." 
*/

/* 
💡 Un consejo Pro:
Recuerda que layout.tsx no pierde su estado cuando cambias de ruta. 
Por ejemplo, si tienes un reproductor de música en el layout, 
la música seguirá sonando aunque el usuario navegue de "Inicio" a "Contacto". 
*/