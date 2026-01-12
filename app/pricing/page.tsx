'use client'

import { useState } from 'react'
import { Check, Zap, Users, Building2, Crown, ArrowRight } from 'lucide-react'

interface Plan {
  id: string
  name: string
  price: string
  description: string
  icon: React.ReactNode
  features: string[]
  highlighted?: boolean
  cta: string
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const plans: Plan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: billingCycle === 'monthly' ? '0€' : '0€',
      description: 'Parfait pour découvrir ImgToCode',
      icon: <Zap className="w-6 h-6" />,
      features: [
        '10 générations par mois',
        'Format HTML/CSS',
        'Support par email',
        'Accès à la documentation',
        'Exports illimités'
      ],
      cta: 'Commencer gratuitement'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: billingCycle === 'monthly' ? '19€' : '190€',
      description: 'Pour les développeurs et freelances',
      icon: <Users className="w-6 h-6" />,
      features: [
        'Générations illimitées',
        'HTML/CSS + React/Tailwind',
        'Support prioritaire',
        'API accès (bientôt)',
        'Historique des générations',
        'Templates personnalisés',
        'Export en ZIP'
      ],
      highlighted: true,
      cta: 'Essayer gratuitement'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Sur mesure',
      description: 'Pour les équipes et entreprises',
      icon: <Building2 className="w-6 h-6" />,
      features: [
        'Tout le plan Pro',
        'Utilisateurs illimités',
        'API avancée',
        'Intégration sur mesure',
        'SLA garanti',
        'Formation équipe',
        'Support dédié 24/7',
        'Hébergement privé'
      ],
      cta: 'Contacter les ventes'
    }
  ]

  const faqs = [
    {
      question: 'Puis-je changer de plan à tout moment ?',
      answer: 'Oui, vous pouvez passer à un plan supérieur ou inférieur à tout moment. Les changements prennent effet immédiatement.'
    },
    {
      question: 'Quels formats d\'images sont supportés ?',
      answer: 'Nous supportons PNG, JPG, JPEG, WebP et GIF. La taille maximale recommandée est de 10MB par image.'
    },
    {
      question: 'Le code généré est-il utilisable en production ?',
      answer: 'Absolument ! Notre IA génère du code propre, sémantique et optimisé qui est prêt pour la production.'
    },
    {
      question: 'Y a-t-il un engagement contractuel ?',
      answer: 'Non, tous nos plans sont sans engagement. Vous pouvez annuler votre abonnement à tout moment.'
    },
    {
      question: 'Comment fonctionne l\'API ?',
      answer: 'L\'API vous permet d\'intégrer ImgToCode directement dans vos applications. Documentation complète disponible dans votre espace.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tarifs simples et transparents
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choisissez le plan qui correspond à vos besoins. Tous les plans incluent notre technologie de pointe.
          </p>
          
          {/* Billing toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
                billingCycle === 'yearly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annuel
              <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl shadow-sm border-2 ${
                plan.highlighted
                  ? 'border-primary-600 ring-4 ring-primary-50'
                  : 'border-gray-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                    <Crown className="w-4 h-4 mr-1" />
                    Plus populaire
                  </span>
                </div>
              )}
              
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${
                      plan.highlighted ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {plan.icon}
                    </div>
                    <h3 className="ml-3 text-xl font-semibold text-gray-900">{plan.name}</h3>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.price !== 'Sur mesure' && (
                    <span className="text-gray-600 ml-2">/mois</span>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all transform hover:scale-105 ${
                    plan.highlighted
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2 inline" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Questions fréquentes
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-primary-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à accélérer votre développement ?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de développeurs qui transforment leurs designs en code en quelques secondes.
          </p>
          <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-lg">
            Commencer gratuitement
          </button>
        </div>
      </div>
    </div>
  )
}
