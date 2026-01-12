interface UploadProps {
  onImageSelect: (file: File) => void
  selectedImage: File | null
  onClearImage: () => void
}

export default function Upload({ onImageSelect, selectedImage, onClearImage }: UploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
    }
  }

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        id="file-upload"
      />
      <label htmlFor="file-upload" className="cursor-pointer">
        {selectedImage ? (
          <div className="space-y-4">
            <div className="text-green-600">
              <p className="font-medium">{selectedImage.name}</p>
              <p className="text-sm">{(selectedImage.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                onClearImage()
              }}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Supprimer l'image
            </button>
          </div>
        ) : (
          <div className="text-gray-500">
            <p>Cliquez pour uploader ou glissez-déposez</p>
            <p className="text-sm">PNG, JPG, GIF jusqu'à 10MB</p>
          </div>
        )}
      </label>
    </div>
  )
}
