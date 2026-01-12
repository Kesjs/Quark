'use client'

import { useState, useCallback, useRef, ChangeEvent } from 'react'
import { Upload as UploadIcon, X, Image as ImageIcon } from 'lucide-react'

interface EnhancedUploadProps {
  onImageSelect: (file: File) => void
  selectedImage: File | null
  onClearImage: () => void
}

export default function EnhancedUpload({ onImageSelect, selectedImage, onClearImage }: EnhancedUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isDragging) setIsDragging(true)
  }, [isDragging])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      processFile(files[0])
    }
  }, [])

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      processFile(files[0])
    }
  }

  const processFile = (file: File) => {
    if (!file.type.match('image.*')) {
      alert('Veuillez sélectionner une image valide (JPEG, PNG, etc.)')
      return
    }
    
    onImageSelect(file)
    
    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleClear = () => {
    setPreviewUrl(null)
    onClearImage()
  }

  return (
    <div 
      className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 ${
        isDragging 
          ? 'border-emerald-500 bg-emerald-50' 
          : 'border-gray-300 hover:border-emerald-400 bg-white'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileInput}
      />
      
      {previewUrl ? (
        <div className="relative group">
          <div className="relative h-64 w-full rounded-lg overflow-hidden bg-gray-100">
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="w-full h-full object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleClear()
              }}
              className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-colors"
              aria-label="Supprimer l'image"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="mt-2 text-sm text-gray-500 text-center">
            Cliquez pour modifier l'image
          </div>
        </div>
      ) : (
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 mb-4">
            <UploadIcon className="h-6 w-6 text-emerald-600" />
          </div>
          <div className="flex justify-center text-sm text-gray-600">
            <label className="relative cursor-pointer rounded-md font-medium text-emerald-600 hover:text-emerald-500 focus-within:outline-none">
              <span>Glissez une image ou cliquez pour sélectionner</span>
            </label>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Formats supportés : JPG, PNG, WEBP (max. 10MB)
          </p>
        </div>
      )}
    </div>
  )
}
