interface FormatSelectorProps {
  value: 'html' | 'react'
  onChange: (format: 'html' | 'react') => void
}

export default function FormatSelector({ value, onChange }: FormatSelectorProps) {
  return (
    <div className="flex gap-2">
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          value === 'html' 
            ? 'bg-primary-600 text-white shadow-md' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        onClick={() => onChange('html')}
      >
        HTML/CSS
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          value === 'react' 
            ? 'bg-primary-600 text-white shadow-md' 
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        onClick={() => onChange('react')}
      >
        React/Tailwind
      </button>
    </div>
  )
}
