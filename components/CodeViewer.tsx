interface CodeViewerProps {
  code: string
  language: 'html' | 'react'
  isLoading: boolean
}

export default function CodeViewer({ code, language, isLoading }: CodeViewerProps) {
  if (isLoading) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
        <p className="text-gray-400">Génération du code en cours...</p>
      </div>
    )
  }

  if (!code) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 text-center">
        <p className="text-gray-400">Le code généré apparaîtra ici</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-gray-300 text-sm font-medium">
            {language === 'html' ? 'HTML/CSS' : 'React/Tailwind'}
          </span>
          <button
            onClick={() => navigator.clipboard.writeText(code)}
            className="text-gray-400 hover:text-white text-sm px-2 py-1 rounded hover:bg-gray-700 transition-colors"
          >
            Copier
          </button>
        </div>
      </div>
      <div className="p-4 text-gray-300 font-mono text-sm overflow-x-auto max-h-96 overflow-y-auto">
        <pre>{code}</pre>
      </div>
    </div>
  )
}
