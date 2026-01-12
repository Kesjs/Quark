import Link from 'next/link'
import { Github, Twitter, Mail, Zap, Code, FileText, DollarSign, Layout, Cpu, Users, BookOpen, HelpCircle, Shield } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  const productLinks = [
    { name: 'Fonctionnalités', href: '/features', icon: Zap },
    { name: 'Tarifs', href: '/pricing', icon: DollarSign },
    { name: 'Témoignages', href: '/testimonials', icon: Users },
    { name: 'Roadmap', href: '/roadmap', icon: Layout },
  ]

  const resourcesLinks = [
    { name: 'Documentation', href: '/docs', icon: BookOpen },
    { name: 'Tutoriels', href: '/tutorials', icon: Code },
    { name: 'API', href: '/api-docs', icon: Cpu },
    { name: 'FAQ', href: '/faq', icon: HelpCircle },
  ]

  const companyLinks = [
    { name: 'À propos', href: '/about', icon: Users },
    { name: 'Blog', href: '/blog', icon: FileText },
    { name: 'Carrières', href: '/careers', icon: Users },
    { name: 'Contact', href: '/contact', icon: Mail },
  ]

  const legalLinks = [
    { name: 'Confidentialité', href: '/privacy', icon: Shield },
    { name: 'Conditions', href: '/terms', icon: FileText },
    { name: 'Mentions légales', href: '/legal', icon: Shield },
    { name: 'Cookies', href: '/cookies', icon: Shield },
  ]

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
    { name: 'Email', href: 'mailto:contact@quark.dev', icon: Mail },
  ]

  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo et description */}
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute w-0 h-0 border-l-[10px] border-r-[10px] border-b-[18px] border-l-transparent border-r-transparent border-b-emerald-500"></div>
                <div className="absolute w-0 h-0 border-l-[7px] border-r-[7px] border-b-[12px] border-l-transparent border-r-transparent border-b-emerald-400 -mt-1"></div>
                <div className="absolute w-0 h-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent border-b-emerald-300 -mt-2"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900">Quark</span>
            </div>
            <p className="text-gray-600 max-w-md mb-6">
              Transformez vos designs en code propre et optimisé en quelques secondes avec notre IA avancée.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-3">
                Newsletter
              </h3>
              <div className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-2 rounded-l-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-900 text-sm"
                />
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-r-lg font-medium text-sm transition-colors">
                  S'inscrire
                </button>
              </div>
            </div>
            
            {/* Réseaux sociaux */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-emerald-600 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Liens rapides */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Produit
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="flex items-center text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <link.icon className="mr-2 h-4 w-4 text-emerald-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Ressources
            </h4>
            <ul className="space-y-3">
              {resourcesLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="flex items-center text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <link.icon className="mr-2 h-4 w-4 text-emerald-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} Quark. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            {legalLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-gray-500 hover:text-emerald-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
