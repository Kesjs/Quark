import { Zap, Code, Cpu, Palette, Clock, RefreshCw } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      name: 'IA avancée',
      description: 'Notre intelligence artificielle de pointe analyse et génère un code propre, optimisé et prêt pour la production.',
      icon: Zap,
    },
    {
      name: 'Gain de temps',
      description: 'Réduisez votre temps de développement de 80% en automatisant la conversion de vos maquettes en code.',
      icon: Clock,
    },
    {
      name: 'Multi-frameworks',
      description: 'Générez du code pour différents frameworks : HTML/CSS, React, Vue, et plus encore.',
      icon: Cpu,
    },
    {
      name: 'Interface intuitive',
      description: 'Une plateforme facile à prendre en main, même pour les débutants en développement.',
      icon: Palette,
    },
    {
      name: 'Mises à jour régulières',
      description: 'Nous améliorons constamment notre outil avec de nouvelles fonctionnalités et optimisations.',
      icon: RefreshCw,
    },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">Fonctionnalités</span>
            <span className="block text-emerald-600">puissantes</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Découvrez comment Quark peut révolutionner votre flux de travail de développement frontend.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="pt-6">
              <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8">
                <div className="-mt-6">
                  <div>
                    <span className="inline-flex items-center justify-center p-3 bg-emerald-500 rounded-md shadow-lg">
                      <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">
                    {feature.name}
                  </h3>
                  <p className="mt-5 text-base text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
