import React from "react";


export default function Heading({children}:{children: React.ReactNode}) {
  return (
   <div className="mb-8">
      <h1 className="text-3xl lg:text-4xl font-black text-slate-800 uppercase tracking-tight relative inline-block">
        {children}
        <div className="absolute -bottom-2 left-0 w-24 h-1 bg-gradient-to-r from-teal-500 to-teal-300 rounded-full"></div>
      </h1>
    </div>
  )
}
