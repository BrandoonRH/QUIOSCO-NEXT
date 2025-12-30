"use client"
import { getImagePath } from "@/src/utils"
import { CldUploadWidget } from "next-cloudinary"
import Image from "next/image"
import { useState } from "react"

export default function ImageUpload({ image }: { image: string | undefined }) {
  const [imageUrl, setImageUrl] = useState("")

  return (
    <CldUploadWidget
      uploadPreset="unsigned_preset"
      options={{
        maxFiles: 1,
      }}
      onSuccess={(result, { widget }) => {
        if (result.event === "success") {
          widget.close()
          //@ts-expect-error: Cloudinary result.info type is not fully defined
          setImageUrl(result.info.secure_url)
        }
      }}
    >
      {({ open }) => (
        <>
          <div className="space-y-3">
            <label className="text-slate-700 font-semibold text-sm uppercase tracking-wide flex items-center gap-2">
              {/* SVG Icon for image */}
              <svg className="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Imagen del Producto
            </label>
            <div
              onClick={() => open()}
              className="relative cursor-pointer hover:border-teal-400 transition-all duration-200 p-12 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col justify-center items-center gap-4 text-gray-500 bg-gradient-to-br from-slate-50 to-gray-50 hover:from-teal-50 hover:to-slate-50 group"
            >
              <div className="w-16 h-16 rounded-full bg-teal-100 group-hover:bg-teal-200 transition-colors duration-200 flex items-center justify-center">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-slate-700 group-hover:text-teal-600 transition-colors">
                  Agregar Imagen
                </p>
                <p className="text-sm text-gray-500 mt-1">Click para seleccionar archivo</p>
              </div>
              {imageUrl && (
                <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden">
                  <Image
                    fill
                    style={{ objectFit: "contain" }}
                    src={imageUrl || "/placeholder.svg"}
                    alt="Imagen del producto"
                  />
                </div>
              )}
            </div>
          </div>
          {image && !imageUrl && (
            <div className="space-y-2 mt-4">
              <label className="text-slate-700 font-semibold text-sm uppercase tracking-wide">Imagen actual</label>
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-md">
                <Image
                  fill
                  src={getImagePath(image) || "/placeholder.svg"}
                  alt={"Imagen producto"}
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
          )}
          <input type="hidden" name="image" defaultValue={imageUrl ? imageUrl : image} />
        </>
      )}
    </CldUploadWidget>
  )
}
