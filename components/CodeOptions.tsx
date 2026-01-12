'use client'

import { useState, useEffect } from 'react'
import { Code, Sun, Moon, ChevronDown } from 'lucide-react'

interface CodeOptionsProps {
  onFormatChange: (options: {
    theme: 'light' | 'dark'
    indentSize: number
    useTabs: boolean
    singleQuote: boolean
  }) => void
}

export default function CodeOptions({ onFormatChange }: CodeOptionsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [options, setOptions] = useState({
    theme: 'light' as 'light' | 'dark',
    indentSize: 2,
    useTabs: false,
    singleQuote: true
  })

  useEffect(() => {
    onFormatChange(options)
  }, [options, onFormatChange])

  const toggleTheme = () => {
    setOptions(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light'
    }))
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <Code className="w-4 h-4" />
        Options de formatage
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-10 overflow-hidden">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">Thème</label>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Changer de thème"
              >
                {options.theme === 'light' ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-indigo-500" />
                )}
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Indentation</label>
              <div className="flex space-x-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-emerald-500"
                    checked={!options.useTabs}
                    onChange={() => setOptions(prev => ({ ...prev, useTabs: false }))}
                  />
                  <span className="ml-2">Espaces</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio text-emerald-500"
                    checked={options.useTabs}
                    onChange={() => setOptions(prev => ({ ...prev, useTabs: true }))}
                  />
                  <span className="ml-2">Tabulations</span>
                </label>
              </div>
            </div>

            {!options.useTabs && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Taille d'indentation: {options.indentSize} espace{options.indentSize > 1 ? 's' : ''}
                </label>
                <input
                  type="range"
                  min="2"
                  max="4"
                  step="1"
                  value={options.indentSize}
                  onChange={(e) => setOptions(prev => ({ ...prev, indentSize: parseInt(e.target.value, 10) }))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            )}

            <div>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox text-emerald-500 rounded"
                  checked={options.singleQuote}
                  onChange={(e) => setOptions(prev => ({ ...prev, singleQuote: e.target.checked }))}
                />
                <span className="ml-2 text-sm text-gray-700">Utiliser des guillemets simples</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
