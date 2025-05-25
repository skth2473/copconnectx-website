import Link from "next/link"
import { Shield, Mail, MapPin, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="h-10 w-10 text-blue-400" />
              <span className="font-bold text-2xl text-white">CopConnectX</span>
            </div>
            <p className="text-gray-400 text-lg mb-4">Connecting Cops. Enhancing Response.</p>
            <p className="text-gray-500 text-sm">Modern dispatch technology for Indian law enforcement agencies.</p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-lg">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/demo" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Demo
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-1">
            <h3 className="text-white font-bold text-lg mb-6">Legal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-lg">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="col-span-1">
            <h3 className="text-white font-bold text-lg mb-6">Contact & Social</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <a
                  href="mailto:copconnectx@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors text-lg"
                >
                  copconnectx@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <span className="text-gray-400 text-lg">Based in India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Linkedin className="h-5 w-5 text-gray-400" />
                <span className="text-gray-400 text-lg">LinkedIn (Coming Soon)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-6 mb-8">
            <p className="text-yellow-200 text-lg">
              <strong>Disclaimer:</strong> CopConnectX is currently under academic development and prototyping. It is
              not yet deployed for official law enforcement use.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-lg">© {currentYear} CopConnectX. All rights reserved.</p>
            <p className="text-gray-500 mt-2 md:mt-0">Developed for modern law enforcement solutions</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
