"use client";

import { SearchSchema } from "@/src/schemas"
import { toast } from "react-toastify";
import { redirect} from "next/navigation";


export default function ProductSearchForm() {

    //const router = useRouter()

    const handleSeachForm = (formData: FormData) => {
        const data = {
            search: formData.get('search')
        }

        const validateResult = SearchSchema.safeParse(data)
        if (!validateResult.success) {
            validateResult.error.issues.forEach(issue => {
                toast.error(issue.message);
            })
            return
        }
        redirect(`/admin/products/search?search=${validateResult.data.search}`)
        //router.push(`/admin/products/search?search=${validateResult.data.search}`)

    }

    return (
        <form action={handleSeachForm} className="flex items-center gap-3">
            <input type="text" name="search" className="p-2 placeholder-gray-400 w-full" />
            <input type="submit" value={`Buscar`} className="bg-indigo-600 p-2 uppercase text-white cursor-pointer" />
        </form>
    )
}
