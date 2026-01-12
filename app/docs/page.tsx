'use client'

import { useState, useMemo } from 'react'
import { Search, ChevronDown, ChevronRight, Code, Zap, Shield, BookOpen, HelpCircle, User, Briefcase, Code2, Palette, Cpu, Clock, RefreshCw, CheckCircle } from 'lucide-react'

interface DocSection {
  id: string
  title: string
  icon: React.ReactNode
  content: React.ReactNode
  tags?: string[]
}

export default function DocsPage() {
  const [expandedSection, setExpandedSection] = useState<string>('getting-started')
  const [searchQuery, setSearchQuery] = useState('')

  const sections: DocSection[] = [
    {
      id: 'getting-started',
      title: 'Premiers pas',
      icon: <BookOpen className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">Bienvenue sur ImgToCode</h3>
            <p className="text-gray-600 mb-4">
              ImgToCode est un outil innovant qui transforme vos images en code frontend propre et fonctionnel. 
              Que vous soyez designer, développeur ou chef de projet, notre plateforme vous fait gagner un temps précieux.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-3">Comment commencer ?</h4>
            <ol className="space-y-3">
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">1</span>
                <div>
                  <strong>Créez un compte</strong> - Inscrivez-vous gratuitement pour commencer à utiliser notre service
                </div>
              </li>
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">2</span>
                <div>
                  <strong>Uploadez votre image</strong> - Importez votre design, mockup ou capture d'écran
                </div>
              </li>
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0">3</span>
                <div>
                  <strong>Générez le code</strong> - Choisissez votre format et obtenez instantanément le résultat
                </div>
              </li>
            </ol>
          </div>
        </div>
      )
    },
    {
      id: 'features',
      title: 'Fonctionnalités',
      icon: <Zap className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Zap size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                IA avancée
              </h3>
              <p className="text-gray-600 leading-relaxed">Notre intelligence artificielle de pointe analyse et génère un code propre, optimisé et prêt pour la production.</p>
            </div>
            
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Clock size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                Gain de temps
              </h3>
              <p className="text-gray-600 leading-relaxed">Réduisez votre temps de développement de 80% en automatisant la conversion de vos maquettes en code.</p>
            </div>
            
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-green-50 text-green-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Code size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                Code optimisé
              </h3>
              <p className="text-gray-600 leading-relaxed">Générez un code propre, bien structuré et optimisé pour les performances.</p>
            </div>
            
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Cpu size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors duration-300">
                Multi-frameworks
              </h3>
              <p className="text-gray-600 leading-relaxed">Générez du code pour différents frameworks : HTML/CSS, React, Vue, et plus encore.</p>
            </div>
            
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Palette size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                Interface intuitive
              </h3>
              <p className="text-gray-600 leading-relaxed">Une plateforme facile à prendre en main, même pour les débutants en développement.</p>
            </div>
            
            <div className="group bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <RefreshCw size={24} className="group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
                Mises à jour régulières
              </h3>
              <p className="text-gray-600 leading-relaxed">Nous améliorons constamment notre outil avec de nouvelles fonctionnalités et optimisations.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'api',
      title: 'API & Intégration',
      icon: <Code className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">API ImgToCode</h3>
            <p className="text-gray-600 mb-4">
              Intégrez ImgToCode directement dans vos applications avec notre API REST.
            </p>
          </div>
          
          <div className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
            <pre className="text-sm">
{`// Exemple d'utilisation de l'API
const response = await fetch('https://api.imgtocode.com/v1/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer VOTRE_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    image: 'base64_image_data',
    format: 'react', // ou 'html'
    framework: 'tailwind' // optionnel
  })
});

const result = await response.json();
console.log(result.code);`}
            </pre>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">🚀 Bientôt disponible</h4>
            <p className="text-blue-800 text-sm">
              L'API ImgToCode sera bientôt disponible. Inscrivez-vous à notre newsletter pour être notifié du lancement.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'pricing',
      title: 'Tarification',
      icon: <Shield className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">Nos tarifs</h3>
            <p className="text-gray-600 mb-4">
              Des tarifs flexibles adaptés à tous les besoins, du développeur freelance à l'entreprise.
            </p>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800">
              <strong>Note:</strong> Consultez notre <a href="/pricing" className="text-primary-600 underline">page de tarification</a> pour découvrir tous nos plans et offres actuelles.
            </p>
          </div>
        </div>
      )
    }
  ]

  const filteredSections = useMemo(() => {
    if (!searchQuery) return sections;
    const query = searchQuery.toLowerCase();
    return sections.filter(section => 
      section.title.toLowerCase().includes(query) ||
      section.content?.toString().toLowerCase().includes(query) ||
      section.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  }, [sections, searchQuery]);

  const faqs = [
    {
      question: "Quelle est la précision de la conversion ?",
      answer: "Notre IA offre une précision moyenne de 95% pour les designs standards. Les éléments complexes comme les animations avancées peuvent nécessiter des ajustements manuels."
    },
    {
      question: "Puis-je personnaliser le code généré ?",
      answer: "Absolument ! Le code généré est propre, bien structuré et entièrement personnalisable pour répondre à vos besoins spécifiques."
    },
    {
      question: "Quelle est la limite de taille pour les images ?",
      answer: "La taille maximale des images est de 10 Mo. Pour des performances optimales, nous recommandons des images de moins de 5 MB."
    },
    {
      question: "Puis-je utiliser ImgToCode pour des projets commerciaux ?",
      answer: "Oui, vous pouvez utiliser le code généré pour des projets personnels et commerciaux sans aucune restriction."
    }
  ];

  const useCases = [
    {
      title: "Développeurs Frontend",
      description: "Accélérez votre workflow en convertissant rapidement les maquettes en code fonctionnel.",
      icon: <Code2 className="w-6 h-6 text-primary-600" />,
      features: ["Génération de composants React", "Code optimisé pour la performance", "Support de TypeScript"]
    },
    {
      title: "Designers UI/UX",
      description: "Passez du design au prototype fonctionnel en quelques secondes.",
      icon: <Palette className="w-6 h-6 text-primary-600" />,
      features: ["Fidélité au design original", "Export en plusieurs formats", "Prévisualisation en temps réel"]
    },
    {
      title: "Équipes produit",
      description: "Réduisez le temps de développement et itérez plus rapidement sur vos produits.",
      icon: <Briefcase className="w-6 h-6 text-primary-600" />,
      features: ["Collaboration en équipe", "Historique des versions", "Intégration avec vos outils"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Documentation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Tout ce que vous devez savoir pour maîtriser ImgToCode et transformer votre workflow de développement
          </p>
          
          {/* Barre de recherche */}
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-base"
              placeholder="Rechercher dans la documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation latérale */}
          <div className="lg:col-span-1">
            <nav className="sticky top-8 space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setExpandedSection(section.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center ${
                    expandedSection === section.id
                      ? 'bg-primary-100 text-primary-700 border-l-4 border-primary-600'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {section.icon}
                  <span className="ml-3 font-medium">{section.title}</span>
                  {expandedSection === section.id ? (
                    <ChevronDown className="w-4 h-4 ml-auto" />
                  ) : (
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Contenu principal */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-8">
                {sections.find(s => s.id === expandedSection)?.content}
              </div>
              
              {/* Section Cas d'utilisation */}
              {expandedSection === 'getting-started' && (
                <div className="mt-12 px-8 pb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Cas d'utilisation</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {useCases.map((useCase, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-4">
                          <div className="bg-primary-50 p-2 rounded-lg mr-4">
                            {useCase.icon}
                          </div>
                          <h3 className="text-lg font-semibold">{useCase.title}</h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">{useCase.description}</p>
                        <ul className="space-y-2">
                          {useCase.features.map((feature, i) => (
                            <li key={i} className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Section FAQ */}
              {expandedSection === 'getting-started' && (
                <div className="mt-8 px-8 pb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div key={index} className="border-b border-gray-100 pb-4">
                        <h3 className="font-medium text-gray-900 flex items-start">
                          <HelpCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                          {faq.question}
                        </h3>
                        <p className="mt-2 text-gray-600 pl-8">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Section API avec plus d'exemples */}
              {expandedSection === 'api' && (
                <div className="mt-8 px-8 pb-8">
                  <h3 className="text-xl font-semibold mb-4">Exemples d'implémentation</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Exemple React</h4>
                      <div className="bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto">
                        <pre className="text-sm">
{`// Exemple d'intégration React
import { useState } from 'react';
import axios from 'axios';

function ImageUploader() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      const response = await axios.post('/api/generate', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (error) {
      console.error('Erreur lors de la génération du code:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sélectionnez une image
          </label>
          <input 
            type="file" 
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-semibold
              file:bg-primary-50 file:text-primary-700
              hover:file:bg-primary-100"
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Génération en cours...' : 'Générer le code'}
        </button>
      </form>
      
      {result && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Résultat :</h4>
          <pre className="bg-gray-900 p-4 rounded-lg overflow-x-auto text-xs">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}`}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
