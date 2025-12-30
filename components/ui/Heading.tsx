import React from "react";


export default function Heading({children}:{children: React.ReactNode}) {
  return (
    <h1 className="text-2xl my-10 font-bold text-slate-800 uppercase">
        {children}
    </h1>
  )
}
