import Logo from "@/components/ui/Logo";
import AdminRoute from "./AdminRoute";

const adminNavigation = [
    { url: '/admin/orders', text: 'Ordenes', blank: false },
    { url: '/admin/products', text: 'Productos', blank: false },
    { url: '/order/cafe', text: 'Ver Quiosco', blank: true },
]

export default function AdminSidebar() {

    return (
        <div className="h-full flex flex-col">
            <div className="bg-white/10 backdrop-blur-sm">
                <Logo />
            </div>

            <div className="flex-1 px-4 py-6">
                <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <p className="uppercase font-bold text-sm text-white/90 tracking-wider">Navegación</p>
                    </div>
                    <div className="h-1 w-12 bg-coral-500 rounded-full"></div>
                </div>

                <nav className="flex flex-col gap-2">
                    {adminNavigation.map((link) => (
                        <AdminRoute key={link.url} link={link} />
                    ))}
                </nav>
            </div>

            <div className="p-4 border-t border-white/10">
                <p className="text-xs text-white/60 text-center">Panel de Administración</p>
            </div>
        </div>

    )
}