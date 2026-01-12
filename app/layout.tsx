import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'Quark - Transformez vos images en code frontend',
  description: 'La solution ultime pour convertir vos designs en code HTML/CSS ou React/Tailwind. Gagnez des heures de développement avec notre IA avancée.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 pt-24">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}