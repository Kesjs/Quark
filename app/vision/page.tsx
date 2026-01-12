// app/vision/page.tsx
'use client';

import { useState } from 'react';
import { Upload, Download, Eye, Code, Zap, Shield, Layers, Sparkles } from 'lucide-react';

export default function VisionAnalyzerPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{ html?: string; json?: any } | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('format', 'html');

      const response = await fetch('/api/vision-analyze', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.data);
      } else {
        alert('Erreur: ' + data.error);
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'analyse');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const downloadHTML = () => {
    if (result?.html) {
      const blob = new Blob([result.html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ui-generated.html';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const features = [
    {
      icon: Eye,
      title: 'Analyse Précise',
      description: 'GPT-4o Mini Vision comprend visuellement votre interface et identifie tous les éléments UI avec précision.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Rapide & Économique',
      description: 'Obtenez des résultats en quelques secondes avec un coût de seulement 0.002$ par analyse.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Code,
      title: 'Code Propre',
      description: 'Générez du HTML moderne et maintenable avec un design system intégré et des classes sémantiques.',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const pricing = [
    {
      name: 'Starter',
      price: 'Gratuit',
      period: '',
      features: ['3 analyses gratuites', 'HTML basique', 'Support communautaire'],
      buttonText: 'Commencer gratuitement',
      popular: false
    },
    {
      name: 'Professional',
      price: '19€',
      period: '/mois',
      features: ['100 analyses/mois', 'HTML avancé', 'Design system complet', 'Support prioritaire', 'API accès'],
      buttonText: 'Essayer Professional',
      popular: true
    },
    {
      name: 'Enterprise',
      price: '49€',
      period: '/mois',
      features: ['Analyses illimitées', 'HTML personnalisé', 'Design system sur mesure', 'Support dédié', 'API entreprise'],
      buttonText: 'Contacter les ventes',
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">Vision UI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Fonctionnalités</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Tarifs</a>
              <a href="#api" className="text-slate-600 hover:text-slate-900 transition-colors">API</a>
            </nav>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105">
              Commencer
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Transformez vos interfaces
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              en code HTML
            </span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Utilisez la puissance de GPT-4o Mini Vision pour analyser n'importe quelle image d'interface 
            et générer du code HTML propre, moderne et maintenable en quelques secondes.
          </p>
          
          {/* Upload Section */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
              <div className="text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="group relative inline-flex items-center px-8 py-4 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
                >
                  <Upload className="w-6 h-6 mr-3 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  <span className="text-slate-600 group-hover:text-blue-600 font-medium transition-colors">
                    {selectedFile ? selectedFile.name : 'Choisir une image d\'interface'}
                  </span>
                </label>

                {selectedFile && (
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="ml-4 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 font-semibold shadow-lg"
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Analyse en cours...
                      </span>
                    ) : (
                      'Analyser avec Vision IA'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Pourquoi choisir Vision UI ?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Une solution moderne basée sur l'IA la plus avancée pour le développement d'interfaces.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredFeature(index)}
                onMouseLeave={() => setHoveredFeature(null)}
                className="group relative p-8 rounded-2xl border border-slate-200 hover:border-transparent transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                <div className="relative">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      {result && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-slate-200 bg-slate-50">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`flex-1 px-6 py-4 font-medium transition-all duration-200 ${
                    activeTab === 'preview'
                      ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Eye className="w-4 h-4 inline mr-2" />
                  Aperçu
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`flex-1 px-6 py-4 font-medium transition-all duration-200 ${
                    activeTab === 'code'
                      ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Code className="w-4 h-4 inline mr-2" />
                  Code source
                </button>
                <button
                  onClick={downloadHTML}
                  className="px-6 py-4 text-green-600 hover:text-green-700 hover:bg-green-50 transition-all duration-200"
                >
                  <Download className="w-4 h-4 inline mr-2" />
                  Télécharger
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {activeTab === 'preview' && result.html && (
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <iframe
                      srcDoc={result.html}
                      className="w-full h-96 border-0"
                      title="Aperçu UI généré"
                    />
                  </div>
                )}

                {activeTab === 'code' && result.html && (
                  <pre className="bg-slate-900 text-slate-100 p-6 rounded-lg overflow-x-auto text-sm leading-relaxed">
                    <code>{result.html}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Tarifs simples et transparents
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Commencez gratuitement, puis passez à l'offre professionnelle quand vous êtes prêt.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl border-2 p-8 transition-all duration-300 hover:scale-105 ${
                  plan.popular 
                    ? 'border-blue-500 shadow-xl' 
                    : 'border-slate-200 hover:border-slate-300 shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Plus populaire
                    </span>
                  </div>
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-slate-900">
                      {plan.price}
                    </span>
                    <span className="text-slate-600 ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-8-8a1 1 0 011.414-1.414l8 8a1 1 0 001.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}>
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Shield className="w-5 h-5 text-blue-400" />
            <span className="font-semibold">Vision UI</span>
          </div>
          <p className="text-slate-400">
            Propulsé par GPT-4o Mini Vision • Code HTML moderne et maintenable
          </p>
        </div>
      </footer>
    </div>
  );
}
