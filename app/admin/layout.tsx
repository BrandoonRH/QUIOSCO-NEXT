import ToastNotification from "@/components/ui/ToasNotification";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <div className="md:flex min-h-screen">
                <aside className="md:w-72 md:h-screen bg-gradient-to-b from-teal-600 to-teal-700 shadow-xl">
                    <AdminSidebar />
                </aside>

                <main className="md:flex-1 md:h-screen md:overflow-y-scroll bg-gradient-to-br from-gray-50 to-gray-100 p-5">
                    {children}
                </main>
            </div>

            <ToastNotification />
        </>
    )
}