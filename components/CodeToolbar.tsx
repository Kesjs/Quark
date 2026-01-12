'use client'

import { useState } from 'react'
import { Copy, Check, Download, Maximize2, Minimize2 } from 'lucide-react'

interface CodeToolbarProps {
  code: string
  language: string
  onFullscreenToggle?: () => void
  isFullscreen?: boolean
  className?: string
}

export default function CodeToolbar({ 
  code, 
  language, 
  onFullscreenToggle, 
  isFullscreen = false,
  className = '' 
}: CodeToolbarProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `code.${language === 'html' ? 'html' : 'jsx'}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className={`flex items-center justify-between bg-gray-800 text-gray-200 px-4 py-2 rounded-t-lg ${className}`}>
      <div className="text-sm font-mono">
        {language.toUpperCase()}
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={copyToClipboard}
          className="p-1.5 rounded hover:bg-gray-700 transition-colors"
          title="Copier le code"
          aria-label="Copier le code"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
        
        <button
          onClick={downloadCode}
          className="p-1.5 rounded hover:bg-gray-700 transition-colors"
          title="Télécharger le code"
          aria-label="Télécharger le code"
        >
          <Download className="w-4 h-4" />
        </button>
        
        {onFullscreenToggle && (
          <button
            onClick={onFullscreenToggle}
            className="p-1.5 rounded hover:bg-gray-700 transition-colors"
            title={isFullscreen ? "Réduire" : "Plein écran"}
            aria-label={isFullscreen ? "Réduire" : "Plein écran"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
    </div>
  )
}
