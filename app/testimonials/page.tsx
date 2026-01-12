import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Marie D.',
    role: 'Développeuse Frontend',
    content: 'Quark a révolutionné ma façon de travailler. Ce qui me prenait des heures est maintenant fait en quelques minutes !',
    rating: 5,
  },
  {
    name: 'Thomas L.',
    role: 'Chef de projet',
    content: 'Intégration parfaite avec notre stack technique. L\'équipe de développement a gagné un temps précieux.',
    rating: 5,
  },
  {
    name: 'Sophie M.',
    role: 'Designer UI/UX',
    content: 'Enfin un outil qui comprend vraiment le design et produit un code propre et maintenable.',
    rating: 4,
  },
];

export default function TestimonialsPage() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Ce qu'en disent nos
            <span className="block text-emerald-600">utilisateurs</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Découvrez comment Quark aide les équipes à être plus productives.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill={i < testimonial.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{testimonial.content}"</p>
              <div className="mt-6 flex items-center">
                <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
