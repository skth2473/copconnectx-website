import { ArrowRight, Zap, MapPin, Shield, Eye } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="bg-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-navy-900/10 to-gray-900"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto section-padding text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">CopConnectX</h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-medium">Connecting Cops. Enhancing Response.</p>
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-4xl mx-auto leading-relaxed">
            A real-time dispatch, profiling, and coordination platform for Indian law enforcement.
            <br />
            <span className="text-blue-400 font-semibold">Fast reports. Smart tracking. Safer outcomes.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Request a Demo <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/features" className="btn-secondary text-lg px-8 py-4">
              View Features
            </Link>
          </div>
        </div>
      </section>

      {/* Why CopConnectX Section */}
      <section className="section-padding bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">Why CopConnectX?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center group">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">🚨 Faster Response</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Flash reporting system for live incidents with instant officer notification and real-time status updates
              </p>
            </div>
            <div className="card text-center group">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">📍 Smart Dispatch</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                GPS-based unit assignment for nearest officer with intelligent routing and availability tracking
              </p>
            </div>
            <div className="card text-center group">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">🔐 Secure Platform</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Encrypted, role-based access with login lock protection and military-grade security protocols
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Experience the Future of Law Enforcement</h2>
          <p className="text-xl text-gray-400 mb-8 leading-relaxed">
            See how CopConnectX transforms police operations with real-time coordination and smart dispatch technology
          </p>
          <Link href="/demo" className="btn-primary text-xl px-10 py-5">
            <Eye className="w-6 h-6" />
            View Demo
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-r from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">4</div>
              <div className="text-gray-400">Priority Codes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">GPS</div>
              <div className="text-gray-400">Real-time Tracking</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">24/7</div>
              <div className="text-gray-400">System Availability</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">∞</div>
              <div className="text-gray-400">Scalable Architecture</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
