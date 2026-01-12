import Link from 'next/link'
import { 
  ArrowRight, 
  CheckCircle, 
  Zap, 
  Code, 
  Smartphone, 
  Palette, 
  Upload as UploadIcon, 
  Cpu, 
  Clock, 
  RefreshCw, 
  Sparkles 
} from 'lucide-react'
import Hero from '../components/Hero'
import Step from '../components/Step'
import Feature from '../components/Feature'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main>
        {/* Hero Section */}
        <section className="relative bg-white text-gray-900 overflow-hidden border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="text-center">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-50 text-emerald-700 mb-6 animate-fade-in border border-emerald-100">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Nouveauté : Version 2.0 disponible
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
                Transformez vos designs en code 
                <span className="block mt-3 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-emerald-900">
                  en un clic
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto mb-10 leading-relaxed">
                Convertissez instantanément vos maquettes en code propre, optimisé et prêt pour la production. Gagnez des heures de développement avec notre IA avancée.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/generate" 
                  className="group relative flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30"
                >
                  <span>Essayer gratuitement</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link 
                  href="#how-it-works" 
                  className="group flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 px-8 py-4 rounded-xl font-medium transition-all duration-200 border border-gray-200 hover:border-gray-300 shadow-sm"
                >
                  <span>Voir la démo</span>
                  <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </Link>
              </div>
              
              <div className="mt-20 flex flex-col items-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div 
                      key={i} 
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white border-2 border-white/20 shadow-lg hover:scale-110 transition-transform duration-300"
                      style={{
                        zIndex: 6 - i,
                        transform: `translateX(${i * -2}px)`,
                        animation: `float 6s ease-in-out ${i * 0.5}s infinite`
                      }}
                    >
                      {i === 5 ? '+99' : `U${i}`}
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-gray-700 text-sm font-medium">Rejoint par plus de <span className="text-emerald-700 font-bold">5 000+</span> développeurs</p>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        </section>

        {/* Clients Marquee */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-700 mb-8">Ils nous font confiance</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
              {['StartupX', 'DevAgency', 'WebCorp', 'PixelMasters', 'CodeFlow'].map((company) => (
                <div key={company} className="text-2xl font-bold text-gray-700">{company}</div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
                Comment ça marche
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Transformez vos idées en code en 3 étapes
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Notre solution simple et puissante vous fait gagner un temps précieux sur vos projets.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <Step
                number={1}
                title="Importez votre design"
                description="Déposez simplement votre capture d'écran, maquette ou image dans notre éditeur"
                icon={UploadIcon}
                iconColor="text-blue-500"
                bgColor="bg-blue-50"
              />
              <Step
                number={2}
                title="Personnalisez"
                description="Ajustez les paramètres et choisissez entre HTML/CSS ou React/Tailwind"
                icon={Palette}
                iconColor="text-purple-500"
                bgColor="bg-purple-50"
              />
              <Step
                number={3}
                title="Générez et copiez"
                description="Obtenez un code propre et optimisé en quelques secondes"
                icon={Code}
                iconColor="text-green-500"
                bgColor="bg-green-50"
              />
            </div>
            
            <div className="mt-16 text-center">
              <Link 
                href="/generate" 
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-200 transform hover:scale-105"
              >
                Essayer maintenant gratuitement <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Pourquoi choisir <span className="text-green-600">ImgToCode</span> ?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                La solution tout-en-un pour transformer vos designs en code de qualité professionnelle.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Feature
                title="IA avancée"
                description="Notre intelligence artificielle de pointe analyse et génère un code propre, optimisé et prêt pour la production."
                icon={Zap}
                iconColor="text-amber-500"
                bgColor="bg-amber-50"
              />
              <Feature
                title="Gain de temps"
                description="Réduisez votre temps de développement de 80% en automatisant la conversion de vos maquettes en code."
                icon={Clock}
                iconColor="text-blue-500"
                bgColor="bg-blue-50"
              />
              <Feature
                title="Code optimisé"
                description="Générez un code propre, bien structuré et optimisé pour les performances."
                icon={Code}
                iconColor="text-green-500"
                bgColor="bg-green-50"
              />
              <Feature
                title="Multi-frameworks"
                description="Générez du code pour différents frameworks : HTML/CSS, React, Vue, et plus encore."
                icon={Cpu}
                iconColor="text-purple-500"
                bgColor="bg-purple-50"
              />
              <Feature
                title="Interface intuitive"
                description="Une plateforme facile à prendre en main, même pour les débutants en développement."
                icon={Palette}
                iconColor="text-indigo-500"
                bgColor="bg-indigo-50"
              />
              <Feature
                title="Sécurité des données"
                description="Vos designs restent privés et sécurisés. Nous ne stockons jamais vos données inutilement."
                icon={CheckCircle}
                iconColor="text-teal-500"
                bgColor="bg-teal-50"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Prêt à accélérer votre workflow ?
            </h2>
            <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
              Rejoignez des milliers de développeurs qui transforment déjà leurs designs en code en quelques secondes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/pricing" 
                className="flex items-center justify-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
              >
                Voir les offres
              </Link>
              <Link 
                href="/docs" 
                className="flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-all duration-200 border border-white/20"
              >
                Lire la documentation
              </Link>
            </div>
            <p className="mt-6 text-primary-200 text-sm">
              Essai gratuit - Aucune carte de crédit requise
            </p>
          </div>
        </section>
        
        {/* Testimonials (à ajouter plus tard) */}
        
      </main>
    </div>
  )
}