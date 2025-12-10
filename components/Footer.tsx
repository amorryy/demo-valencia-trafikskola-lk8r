import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Valencia Trafikskola</h3>
            <p className="text-gray-300 mb-4">
              Din pålitliga partner för körkortsutbildning. Vi hjälper dig att ta körkort snabbt och säkert.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontaktinfo</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-400" />
                <a href="tel:08-123456" className="text-gray-300 hover:text-white transition-colors">
                  08-123 456
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-400" />
                <a href="mailto:info@valenciatrafikskola.se" className="text-gray-300 hover:text-white transition-colors">
                  info@valenciatrafikskola.se
                </a>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-400 mt-1" />
                <span className="text-gray-300">
                  Storgatan 45<br />
                  123 45 Stockholm
                </span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Öppettider</h4>
            <div className="space-y-2">
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-3 text-blue-400" />
                <div className="text-gray-300">
                  <div>Mån-Fre: 08:00-18:00</div>
                  <div>Lör-Sön: 09:00-16:00</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Snabblänkar</h4>
            <ul className="space-y-2">
              <li>
                <a href="#tjanster" className="text-gray-300 hover:text-white transition-colors">
                  Våra tjänster
                </a>
              </li>
              <li>
                <a href="#om-oss" className="text-gray-300 hover:text-white transition-colors">
                  Om oss
                </a>
              </li>
              <li>
                <a href="#kontakt" className="text-gray-300 hover:text-white transition-colors">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Priser
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Valencia Trafikskola. Alla rättigheter förbehållna.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Skapad av Noory Solution
          </p>
        </div>
      </div>
    </footer>
  )
}