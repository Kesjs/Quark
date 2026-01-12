'use client'

import { X } from 'lucide-react'

type ErrorType = 'size' | 'format' | 'api' | 'processing' | 'unknown'

interface ErrorDisplayProps {
  type: ErrorType
  message?: string
  onClose: () => void
  className?: string
}

const errorMessages: Record<ErrorType, string> = {
  size: 'Le fichier est trop volumineux. La taille maximale est de 5 Mo.',
  format: 'Format de fichier non supporté. Veuillez utiliser une image au format JPG, PNG ou WebP.',
  api: 'Une erreur est survenue lors de la communication avec le serveur. Veuillez réessayer plus tard.',
  processing: 'Une erreur est survenue lors du traitement de votre image. Veuillez réessayer avec une autre image.',
  unknown: 'Une erreur inattendue est survenue. Veuillez réessayer plus tard.'
}

const errorIcons: Record<ErrorType, string> = {
  size: '📁',
  format: '🖼️',
  api: '🔌',
  processing: '⚙️',
  unknown: '❓'
}

const errorTitles: Record<ErrorType, string> = {
  size: 'Fichier trop volumineux',
  format: 'Format non supporté',
  api: 'Erreur de connexion',
  processing: 'Erreur de traitement',
  unknown: 'Erreur inconnue'
}

export default function ErrorDisplay({ type, message, onClose, className = '' }: ErrorDisplayProps) {
  if (!type) return null

  return (
    <div 
      className={`relative bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg ${className}`} 
      role="alert"
      data-testid="error-message"
    >
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3 text-xl">
          {errorIcons[type]}
        </div>
        <div className="flex-1">
          <h3 className="font-medium">
            {errorTitles[type]}
          </h3>
          <p className="text-sm">{message || errorMessages[type]}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 -mx-1.5 -my-1.5 bg-red-50 text-red-500 rounded-lg focus:ring-2 focus:ring-red-400 p-1 hover:bg-red-100 inline-flex h-8 w-8 items-center justify-center"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
