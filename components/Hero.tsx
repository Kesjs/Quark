import Link from 'next/link'
import { ArrowRight, Zap, Code, Image } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 to-white py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary-100 p-3 rounded-full">
              <Zap className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
            Transformez n'importe quelle image
            <span className="block text-primary-600">en code frontend</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Convertissez instantanement vos designs, mockups et captures d'ecran en code HTML/CSS ou React/Tailwind propre et fonctionnel. Gagnez des heures de developpement.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/generate" className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4">
              Generer du code
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/docs" className="btn-secondary inline-flex items-center justify-center gap-2 text-lg px-8 py-4">
              <Code className="h-5 w-5" />
              Voir la demo
            </Link>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Image className="h-6 w-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-900">Image source</span>
              </div>
              <div className="text-primary-600 font-medium">→</div>
              <div className="flex items-center gap-3">
                <div className="bg-primary-100 p-2 rounded-lg">
                  <Code className="h-6 w-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-900">Code genere</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-6 border-2 border-dashed border-gray-300">
                <div className="text-center text-gray-500">
                  <Image className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                  <p>Upload votre image</p>
                </div>
              </div>
              <div className="bg-gray-900 rounded-lg p-6 text-gray-300 font-mono text-sm">
                <div className="mb-2">{`<div className="container">`}</div>
                <div className="ml-4 mb-2">{`<h1>Hello World</h1>`}</div>
                <div className="ml-4">{`<p>Generated code...</p>`}</div>
                <div>{`</div>`}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
