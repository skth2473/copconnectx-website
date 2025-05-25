import { ArrowRight, Mail, Monitor, MapPin, User, Car, Star, Quote } from "lucide-react"
import Link from "next/link"

export default function DemoPage() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Demo & Prototype</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Experience the CopConnectX platform in action with our interactive preview components
          </p>
        </div>

        {/* Preview Components */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-12 text-center">Preview Components</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <div className="flex items-center mb-6">
                <Monitor className="w-8 h-8 text-blue-400 mr-4" />
                <h3 className="text-2xl font-semibold">Officer Login UI</h3>
              </div>
              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="h-4 bg-gray-600 rounded w-32"></div>
                  </div>
                  <div className="h-10 bg-gray-600 rounded"></div>
                  <div className="h-10 bg-gray-600 rounded"></div>
                  <div className="h-12 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white font-semibold">SECURE LOGIN</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-400">Secure authentication portal with role-based access and 3-attempt lock</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <Car className="w-8 h-8 text-red-400 mr-4" />
                <h3 className="text-2xl font-semibold">Flash Report Generator</h3>
              </div>
              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Priority Level</span>
                    <span className="text-sm text-red-400 font-bold">CODE 1 - URGENT</span>
                  </div>
                  <div className="h-4 bg-gray-600 rounded w-full"></div>
                  <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                  <div className="h-12 bg-red-600 rounded flex items-center justify-center">
                    <span className="text-white font-bold">DISPATCH NOW</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-400">Instant incident reporting with CODE 1-4 priority classification system</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <MapPin className="w-8 h-8 text-green-400 mr-4" />
                <h3 className="text-2xl font-semibold">Live Unit Map</h3>
              </div>
              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <div className="h-40 bg-gray-600 rounded flex items-center justify-center relative">
                  <MapPin className="w-12 h-12 text-blue-400" />
                  <div className="absolute top-4 left-4 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="absolute top-8 right-6 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-6 left-8 w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <p className="text-gray-400">Real-time GPS tracking with officer status and intelligent assignment</p>
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <User className="w-8 h-8 text-purple-400 mr-4" />
                <h3 className="text-2xl font-semibold">Profile Viewer</h3>
              </div>
              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">ID</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-600 rounded w-32"></div>
                      <div className="h-3 bg-gray-600 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-600 rounded w-full"></div>
                    <div className="h-3 bg-gray-600 rounded w-3/4"></div>
                    <div className="h-3 bg-red-500 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
              <p className="text-gray-400">
                Comprehensive citizen profiling with Aadhaar integration and offense history
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold mb-12 text-center">Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <div className="flex items-center mb-4">
                <Quote className="w-8 h-8 text-blue-400 mr-3" />
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-lg text-gray-300 mb-6 italic leading-relaxed">
                "The Flash Report system is intuitive and fast. The CODE priority system helps us respond to the most
                critical incidents first, and the GPS assignment ensures we always send the nearest available officer."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">G</span>
                </div>
                <div>
                  <p className="font-semibold">Gaurav</p>
                  <p className="text-sm text-gray-400">Police Training Intern</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <Quote className="w-8 h-8 text-green-400 mr-3" />
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-lg text-gray-300 mb-6 italic leading-relaxed">
                "Live tracking and BOLO alerts feel futuristic. The citizen profiling system with Aadhaar integration
                provides instant access to critical information that helps officers make informed decisions in the
                field."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">A</span>
                </div>
                <div>
                  <p className="font-semibold">Abhinav</p>
                  <p className="text-sm text-gray-400">Tech Analyst</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Request Section */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-lg p-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Request Full Demo</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience the complete CopConnectX platform with a personalized demonstration tailored to your law
            enforcement agency's specific needs and requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/contact" className="btn-primary text-xl px-10 py-5">
              Request Full Demo <ArrowRight className="w-6 h-6" />
            </Link>
            <a href="mailto:copconnectx@gmail.com" className="btn-secondary text-xl px-10 py-5">
              <Mail className="w-6 h-6" />
              Email Direct
            </a>
          </div>
          <p className="text-gray-400 mt-6">📧 copconnectx@gmail.com</p>
        </div>

        {/* Key Features Highlight */}
        <div className="mt-20">
          <h2 className="text-4xl font-bold mb-12 text-center">Demo Highlights</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold mb-2">Live Dashboard</h3>
              <p className="text-sm text-gray-400">Real-time incident monitoring and status updates</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold mb-2">GPS Tracking</h3>
              <p className="text-sm text-gray-400">Officer location services and intelligent routing</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold mb-2">Citizen Profiles</h3>
              <p className="text-sm text-gray-400">Comprehensive database with Aadhaar integration</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-bold mb-2">BOLO System</h3>
              <p className="text-sm text-gray-400">Vehicle tracking alerts and owner information</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
