import { CheckCircle, Clock, Zap } from 'lucide-react';

const roadmap = [
  {
    title: 'Terminé',
    items: [
      'Lancement de la version bêta',
      'Support HTML/CSS de base',
      'Export React',
      'Interface utilisateur intuitive',
    ],
    icon: CheckCircle,
    color: 'text-emerald-500',
  },
  {
    title: 'En cours',
    items: [
      'Support Vue.js',
      'Intégration Figma',
      'Mode collaboratif',
      'Bibliothèque de composants',
    ],
    icon: Zap,
    color: 'text-yellow-500',
  },
  {
    title: 'À venir',
    items: [
      'Support Tailwind CSS',
      'Intégration avec GitHub',
      'Mode hors ligne',
      'API publique',
    ],
    icon: Clock,
    color: 'text-blue-500',
  },
];

export default function RoadmapPage() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Feuille de route
            <span className="block text-emerald-600">Quark</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Découvrez notre vision et les prochaines fonctionnalités en développement.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {roadmap.map((section) => (
            <div key={section.title} className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center mb-6">
                <section.icon className={`h-8 w-8 ${section.color}`} />
                <h2 className="ml-3 text-xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start">
                    <div className="flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                    </div>
                    <p className="ml-3 text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-emerald-50 p-6 rounded-xl text-center">
          <h3 className="text-lg font-medium text-emerald-800">Une idée pour Quark ?</h3>
          <p className="mt-2 text-emerald-700">
            Nous adorons recevoir vos retours. Partagez vos idées avec nous !
          </p>
          <div className="mt-4">
            <a
              href="/contact"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700"
            >
              Proposer une idée
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
