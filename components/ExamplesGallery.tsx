import { Image, Zap } from 'lucide-react';
import { useState } from 'react';

const examples = [
  {
    id: 'dashboard',
    title: 'Tableau de bord',
    description: 'Générez le code pour un tableau de bord moderne avec des graphiques et des statistiques.',
    image: '/examples/dashboard-thumbnail.jpg'
  },
  {
    id: 'landing',
    title: 'Page d\'accueil',
    description: 'Créez une page d\'accueil attrayante avec des sections bien structurées.',
    image: '/examples/landing-thumbnail.jpg'
  },
  {
    id: 'form',
    title: 'Formulaire',
    description: 'Générez des formulaires réactifs avec validation intégrée.',
    image: '/examples/form-thumbnail.jpg'
  },
  {
    id: 'cards',
    title: 'Grille de cartes',
    description: 'Créez des mises en page de cartes réactives et modernes.',
    image: '/examples/cards-thumbnail.jpg'
  }
];

export default function ExamplesGallery({ onSelectExample }: { onSelectExample: (exampleId: string) => void }) {
  const [selectedExample, setSelectedExample] = useState<string | null>(null);

  return (
    <div className="mt-8">
      <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
        <Image className="mr-2 h-5 w-5 text-emerald-500" />
        Exemples de maquettes
      </h3>
      <p className="text-sm text-gray-500 mb-6">
        Sélectionnez un exemple pour voir comment fonctionne notre générateur de code.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {examples.map((example) => (
          <div 
            key={example.id}
            className={`bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer ${
              selectedExample === example.id ? 'ring-2 ring-emerald-500' : ''
            }`}
            onClick={() => {
              setSelectedExample(example.id);
              onSelectExample(example.id);
            }}
          >
            <div className="h-32 bg-gray-100 relative">
              <img 
                src={example.image} 
                alt={example.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder.svg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                <h4 className="text-white font-medium text-sm">{example.title}</h4>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600">{example.description}</p>
              <div className="mt-3 flex items-center text-xs text-emerald-600">
                <Zap className="h-3 w-3 mr-1" />
                Essayer cet exemple
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
