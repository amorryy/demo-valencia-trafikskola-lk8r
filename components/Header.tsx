'use client'

import { useState } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-blue-900">
              Valencia Trafikskola
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#hem" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Hem
            </a>
            <a href="#tjanster" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Tjänster
            </a>
            <a href="#om-oss" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Om oss
            </a>
            <a href="#kontakt" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Kontakt
            </a>
            <div className="flex items-center space-x-4">
              <a href="tel:08-123456" className="flex items-center text-blue-600 hover:text-blue-700">
                <Phone className="w-4 h-4 mr-1" />
                <span className="text-sm">08-123 456</span>
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a
                href="#hem"
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Hem
              </a>
              <a
                href="#tjanster"
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Tjänster
              </a>
              <a
                href="#om-oss"
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Om oss
              </a>
              <a
                href="#kontakt"
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Kontakt
              </a>
              <div className="pt-4 border-t">
                <a href="tel:08-123456" className="flex items-center text-blue-600 mb-2">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>08-123 456</span>
                </a>
                <a href="mailto:info@valenciatrafikskola.se" className="flex items-center text-blue-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@valenciatrafikskola.se</span>
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}