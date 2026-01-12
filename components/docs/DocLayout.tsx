'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  BookOpen, 
  Code, 
  Image as ImageIcon, 
  Zap, 
  Settings, 
  FileText, 
  MessageSquare,
  Layout,
  GitBranch,
  LifeBuoy,
  Mail,
  Twitter,
  Github,
  ChevronDown,
  ChevronRight
} from 'lucide-react'

interface DocNavItem {
  title: string
  href: string
  icon: React.ReactNode
  items?: { title: string, href: string }[]
}

const navItems: DocNavItem[] = [
  {
    title: 'Introduction',
    href: '/docs',
    icon: <BookOpen className="w-4 h-4" />
  },
  {
    title: 'Démarrage rapide',
    href: '/docs/getting-started',
    icon: <Zap className="w-4 h-4" />,
    items: [
      { title: 'Configuration requise', href: '/docs/getting-started#requirements' },
      { title: 'Créer un compte', href: '/docs/getting-started#account' },
      { title: 'Premiers pas', href: '/docs/getting-started#first-steps' }
    ]
  },
  {
    title: 'Fonctionnalités',
    href: '/docs/features',
    icon: <Layout className="w-4 h-4" />,
    items: [
      { title: 'Formats supportés', href: '/docs/features#formats' },
      { title: 'Personnalisation', href: '/docs/features#customization' },
      { title: 'API', href: '/docs/features#api' }
    ]
  },
  {
    title: 'Guides',
    href: '/docs/guides',
    icon: <FileText className="w-4 h-4" />,
    items: [
      { title: 'Meilleures pratiques', href: '/docs/guides#best-practices' },
      { title: 'Exemples', href: '/docs/guides#examples' },
      { title: 'Intégration', href: '/docs/guides#integration' }
    ]
  },
  {
    title: 'Ressources',
    href: '/docs/resources',
    icon: <LifeBuoy className="w-4 h-4" />,
    items: [
      { title: 'FAQ', href: '/docs/resources#faq' },
      { title: 'Dépannage', href: '/docs/resources#troubleshooting' },
      { title: 'Contact', href: '/docs/resources#contact' }
    ]
  }
]

export default function DocLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<{[key: string]: boolean}>({})
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Développer automatiquement la section active au chargement
  useEffect(() => {
    const currentSection = navItems.find(item => 
      pathname.startsWith(item.href) && item.href !== '/docs'
    )
    
    if (currentSection) {
      setExpandedItems(prev => ({
        ...prev,
        [currentSection.title]: true
      }))
    }
  }, [pathname])

  const toggleItem = (title: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [title]: !prev[title]
    }))
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Mobile menu button */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <h2 className="text-xl font-semibold text-gray-900">Documentation</h2>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        ${isMobileMenuOpen ? 'block' : 'hidden'} 
        lg:block w-full lg:w-64 bg-white border-r border-gray-200 overflow-y-auto
        fixed lg:static inset-0 z-40 pt-16 lg:pt-0
      `}>
        <div className="p-4 lg:p-6">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className={`
                      flex items-center w-full px-3 py-2 text-sm font-medium rounded-md
                      ${pathname === item.href 
                        ? 'bg-primary-50 text-primary-700' 
                        : 'text-gray-700 hover:bg-gray-50'}
                    `}
                  >
                    <span className="text-gray-500 mr-3">{item.icon}</span>
                    {item.title}
                  </Link>
                  {item.items && (
                    <button
                      onClick={() => toggleItem(item.title)}
                      className="p-1 text-gray-400 hover:text-gray-500 mr-2"
                      aria-label={expandedItems[item.title] ? 'Replier' : 'Déplier'}
                    >
                      {expandedItems[item.title] ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
                
                {item.items && expandedItems[item.title] && (
                  <div className="mt-1 ml-8 space-y-1">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={`
                          block px-3 py-2 text-sm rounded-md
                          ${pathname === subItem.href
                            ? 'text-primary-600 font-medium' 
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}
                        `}
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-12 pt-6 border-t border-gray-200">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Ressources
            </h3>
            <div className="space-y-2">
              <a
                href="https://github.com/yourusername/imgtocode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
              >
                <Github className="w-4 h-4 mr-3" />
                GitHub
              </a>
              <a
                href="https://twitter.com/imgtocode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
              >
                <Twitter className="w-4 h-4 mr-3" />
                Twitter
              </a>
              <a
                href="mailto:support@imgtocode.com"
                className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"
              >
                <Mail className="w-4 h-4 mr-3" />
                Support
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="prose prose-indigo max-w-none">
          {children}
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">
                Cette page vous a-t-elle été utile ?
              </p>
            </div>
            <div className="flex space-x-3">
              <button className="text-sm font-medium text-primary-600 hover:text-primary-700">
                Oui
              </button>
              <button className="text-sm font-medium text-gray-600 hover:text-gray-700">
                Non
              </button>
            </div>
          </div>
          
          <div className="mt-8 text-sm text-center text-gray-500">
            <p>© {new Date().getFullYear()} ImgToCode. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
