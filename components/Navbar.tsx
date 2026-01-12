'use client'

import Link from 'next/link'
import { Menu, X, Zap, Code, FileText, DollarSign } from 'lucide-react'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

const navItems = [
  { name: 'Générer du code', href: '/generate', icon: Code },
  { name: 'Documentation', href: '/docs', icon: FileText },
  { name: 'Tarifs', href: '/pricing', icon: DollarSign },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    document.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      document.removeEventListener('scroll', handleScroll)
    }
  }, [scrolled])

  return (
    <header className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'px-4' : 'px-0'}`}>
      <div className={`max-w-7xl mx-auto bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-100 transition-all duration-300 ${scrolled ? 'py-2' : 'py-0'}`}>
        <div className="px-6">
          <div className="flex justify-between items-center h-16">
            <Link 
              href="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="flex items-center">
                <div className="relative w-8 h-8 flex items-center justify-center">
                  {/* Grand triangle extérieur */}
                  <div className="absolute w-0 h-0 border-l-[10px] border-r-[10px] border-b-[18px] border-l-transparent border-r-transparent border-b-emerald-500"></div>
                  {/* Triangle moyen */}
                  <div className="absolute w-0 h-0 border-l-[7px] border-r-[7px] border-b-[12px] border-l-transparent border-r-transparent border-b-emerald-400 -mt-1"></div>
                  {/* Petit triangle intérieur */}
                  <div className="absolute w-0 h-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent border-b-emerald-300 -mt-2"></div>
                </div>
                <span className="ml-2 text-2xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
                  Quark
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      isActive 
                        ? 'text-emerald-600 bg-emerald-50' 
                        : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`mr-2 h-5 w-5 ${isActive ? 'text-emerald-500' : 'text-gray-400'}`} />
                    {item.name}
                    {isActive && (
                      <span className="ml-2 h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    )}
                  </Link>
                )
              })}
              <Link 
                href="/generate" 
                className="ml-4 flex items-center px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-100 hover:-translate-y-0.5 transition-all duration-200"
              >
                Essayer gratuitement
                <Zap className="ml-2 h-4 w-4" />
              </Link>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-emerald-600 hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden px-6 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-lg font-medium transition-colors ${
                    isActive 
                      ? 'text-emerald-600 bg-emerald-50' 
                      : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-emerald-500' : 'text-gray-400'}`} />
                  {item.name}
                </Link>
              )
            })}
            <Link 
              href="/generate" 
              className="mt-2 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-100 transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Essayer gratuitement
              <Zap className="ml-2 h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
