"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


type AdminRouteProps = {
    link: {
        url: string;
        text: string;
        blank: boolean;
    }
}
export default function AdminRoute({ link }: AdminRouteProps) {

    const pathname = usePathname();
    const isActive = pathname.startsWith(link.url);

    return (
        <Link
            href={link.url}
            className={`
                group relative font-semibold text-base rounded-xl p-3.5 
                transition-all duration-300 ease-out
                ${isActive
                    ? "bg-white text-teal-700 shadow-lg shadow-teal-900/20"
                    : "text-white hover:bg-white/10 hover:translate-x-1"
                }
            `}
            target={link.blank ? "_blank" : ""}
        >
            <div className="flex items-center justify-between">
                <span>{link.text}</span>

                {isActive && (
                    <svg className="w-5 h-5 text-coral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                        />
                    </svg>
                )}

                {link.blank && !isActive && (
                    <svg
                        className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                    </svg>
                )}
            </div>

            {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-coral-500 rounded-r-full"></div>}
        </Link>
    )
}
