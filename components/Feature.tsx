import { LucideIcon } from 'lucide-react'

interface FeatureProps {
  title: string
  description: string
  icon: LucideIcon
  iconColor?: string
  bgColor?: string
}

export default function Feature({ 
  title, 
  description, 
  icon: Icon,
  iconColor = 'text-primary-600',
  bgColor = 'bg-primary-50'
}: FeatureProps) {
  return (
    <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      <div className={`w-14 h-14 rounded-xl ${bgColor} ${iconColor} flex items-center justify-center mb-6 transition-colors duration-300`}>
        <Icon size={24} className="group-hover:scale-110 transition-transform duration-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}
