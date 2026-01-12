import { LucideIcon } from 'lucide-react'

interface StepProps {
  number: number
  title: string
  description: string
  icon: LucideIcon
  iconColor?: string
  bgColor?: string
}

export default function Step({ 
  number, 
  title, 
  description, 
  icon: Icon,
  iconColor = 'text-primary-600',
  bgColor = 'bg-gradient-to-br from-primary-100 to-primary-50'
}: StepProps) {
  return (
    <div className="relative flex flex-col items-center text-center group">
      <div className="mb-6">
        <div className={`p-4 rounded-full ${bgColor} group-hover:from-primary-200 group-hover:to-primary-100 transition-all duration-300 transform group-hover:scale-110 shadow-md`}>
          <Icon className={`h-8 w-8 ${iconColor}`} />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 max-w-sm group-hover:text-gray-700 transition-colors">
        {description}
      </p>
    </div>
  )
}
