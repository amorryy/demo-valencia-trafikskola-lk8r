import { Car, Check, Star, Clock, MapPin } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Valencia Trafikskola
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Din väg till körkort börjar här
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Boka körlektion
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors">
              Ring oss nu
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Våra Tjänster
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Körkortsutbildning B</h3>
              <p className="text-gray-600 mb-4">Komplett utbildning för personbil med erfarna instruktörer</p>
              <ul className="text-left space-y-2">
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Teorilektioner
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Körlektioner
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Riskutbildning
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Intensivkurs</h3>
              <p className="text-gray-600 mb-4">Snabb väg till körkort med intensiva lektioner</p>
              <ul className="text-left space-y-2">
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Snabbare utbildning
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Flexibla tider
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Personlig instruktör
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Uppkörning</h3>
              <p className="text-gray-600 mb-4">Förberedelse inför uppkörningen</p>
              <ul className="text-left space-y-2">
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Uppkörningsträning
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Tips och råd
                </li>
                <li className="flex items-center text-gray-600">
                  <Check className="w-5 h-5 text-green-500 mr-2" />
                  Trygg miljö
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Om Valencia Trafikskola
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Vi på Valencia Trafikskola har över 15 års erfarenhet av körkortsutbildning. 
                Vårt mål är att göra din väg till körkort så smidig och trygg som möjligt.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Check className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Erfarna och certifierade instruktörer</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Moderna och säkra övningsbilar</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Hög genomströmning på uppkörningar</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-6 h-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Personlig service och stöd</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Varför välja oss?</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <Star className="w-5 h-5 text-yellow-500 mr-2 mt-1" />
                  <span className="text-blue-800">4.9/5 i kundbetyg</span>
                </li>
                <li className="flex items-start">
                  <Car className="w-5 h-5 text-blue-600 mr-2 mt-1" />
                  <span className="text-blue-800">Över 2000 lyckade elever</span>
                </li>
                <li className="flex items-start">
                  <Clock className="w-5 h-5 text-blue-600 mr-2 mt-1" />
                  <span className="text-blue-800">Flexibla tider som passar dig</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Kontakta oss idag
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-6">Kom i kontakt</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-blue-700 p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Adress</p>
                    <p className="opacity-80">Storgatan 45, 123 45 Stockholm</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-blue-700 p-3 rounded-lg mr-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Öppettider</p>
                    <p className="opacity-80">Mån-Fre: 08:00-18:00</p>
                    <p className="opacity-80">Lör-Sön: 09:00-16:00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-blue-800 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">Boka din första lektion</h3>
              <p className="mb-6 opacity-90">
                Ring oss eller skicka ett meddelande så hjälper vi dig komma igång med din körkortsutbildning.
              </p>
              <div className="space-y-3">
                <a href="tel:08-123456" className="flex items-center text-lg hover:text-blue-200 transition-colors">
                  <span className="bg-blue-700 p-2 rounded mr-3">
                    <span className="w-5 h-5 block">📞</span>
                  </span>
                  08-123 456
                </a>
                <a href="mailto:info@valenciatrafikskola.se" className="flex items-center text-lg hover:text-blue-200 transition-colors">
                  <span className="bg-blue-700 p-2 rounded mr-3">
                    <span className="w-5 h-5 block">✉️</span>
                  </span>
                  info@valenciatrafikskola.se
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}