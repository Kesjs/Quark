import { BookOpen, Code, Video, FileText } from 'lucide-react';

const tutorials = [
  {
    title: 'Premiers pas avec Quark',
    description: 'Découvrez comment convertir votre première maquette en code en moins de 5 minutes.',
    icon: BookOpen,
    level: 'Débutant',
    time: '5 min',
    type: 'Article',
  },
  {
    title: 'Créer un site vitrine',
    description: 'Transformez une maquette en site web réactif avec HTML et CSS.',
    icon: Code,
    level: 'Intermédiaire',
    time: '15 min',
    type: 'Vidéo',
  },
  {
    title: 'Intégration avec React',
    description: 'Comment utiliser le code généré dans votre application React existante.',
    icon: Code,
    level: 'Intermédiaire',
    time: '10 min',
    type: 'Article',
  },
  {
    title: 'Bonnes pratiques',
    description: 'Conseils pour optimiser vos maquettes pour une conversion optimale.',
    icon: FileText,
    level: 'Avancé',
    time: '8 min',
    type: 'Article',
  },
];

export default function TutorialsPage() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Tutoriels &
            <span className="block text-emerald-600">Ressources</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Apprenez à tirer le meilleur parti de Quark avec nos guides complets.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((tutorial) => {
            const Icon = tutorial.icon;
            return (
              <div key={tutorial.title} className="flex flex-col rounded-lg shadow-lg overflow-hidden bg-white">
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 bg-emerald-100 p-2 rounded-md">
                        <Icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div className="ml-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          {tutorial.type}
                        </span>
                      </div>
                    </div>
                    <div className="block mt-4">
                      <p className="text-xl font-semibold text-gray-900">{tutorial.title}</p>
                      <p className="mt-3 text-base text-gray-500">{tutorial.description}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <div className="flex space-x-1 text-sm text-gray-500">
                      <span>{tutorial.time} de lecture</span>
                      <span aria-hidden="true"> · </span>
                      <span>{tutorial.level}</span>
                    </div>
                    <a
                      href="#"
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-500"
                    >
                      Lire le tutoriel<span aria-hidden="true"> &rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-lg font-medium text-gray-900">Vous ne trouvez pas ce que vous cherchez ?</h3>
          <p className="mt-2 text-gray-600">
            Consultez notre documentation complète ou contactez notre équipe de support.
          </p>
          <div className="mt-6">
            <a
              href="/docs"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700"
            >
              Voir la documentation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
