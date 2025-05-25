import {
  AlertCircle,
  MapPin,
  User,
  Car,
  Lock,
  Clock,
  CheckCircle,
  Navigation,
  CreditCard,
  Eye,
  Shield,
  UserX,
  ArrowRight,
  FileText,
  Radio,
} from "lucide-react"

export default function FeaturesPage() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">Features</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Comprehensive tools designed for modern law enforcement operations
          </p>
        </div>

        <div className="space-y-16">
          {/* Flash Report System */}
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center mr-6">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">🔴 Flash Report System</h2>
                <p className="text-gray-400">CODE 1 to CODE 4 Priority Classification</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-red-400 mr-3" />
                  <span className="font-semibold text-lg">Instant Reporting</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Flash incident reporting with automated priority classification from CODE 1 (Emergency) to CODE 4
                  (Routine) for optimal resource allocation
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                  <span className="font-semibold text-lg">Officer Acknowledgment</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Real-time confirmation system with status updates, ETA tracking, and completion notifications
                </p>
              </div>
            </div>
          </div>

          {/* GPS-Based Unit Assignment */}
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mr-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">📍 GPS-Based Unit Assignment</h2>
                <p className="text-gray-400">Intelligent Officer Deployment</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Navigation className="w-6 h-6 text-blue-400 mr-3" />
                  <span className="font-semibold text-lg">Nearest Officer Detection</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Automatic assignment based on real-time GPS location, traffic conditions, and officer availability
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <Eye className="w-6 h-6 text-green-400 mr-3" />
                  <span className="font-semibold text-lg">Live Unit Dashboard</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Real-time tracking of all units with status indicators, current assignments, and availability metrics
                </p>
              </div>
            </div>
          </div>

          {/* Citizen Profiling System */}
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mr-6">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">🧑 Aadhaar-Based Citizen Profiling</h2>
                <p className="text-gray-400">Comprehensive Identity & Records System</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center mb-4">
                  <CreditCard className="w-6 h-6 text-blue-400 mr-3" />
                  <span className="font-semibold">Aadhaar Integration</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Secure identification system linked to national database with biometric verification
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <FileText className="w-6 h-6 text-green-400 mr-3" />
                  <span className="font-semibold">License & Permit Data</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Complete tracking of driving, weapon, hunting licenses with expiry alerts and renewal status
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <AlertCircle className="w-6 h-6 text-red-400 mr-3" />
                  <span className="font-semibold">Offense History</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Comprehensive violation log with points system, court dates, and penalty tracking
                </p>
              </div>
            </div>
          </div>

          {/* Vehicle Lookup & BOLO */}
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-yellow-600 rounded-lg flex items-center justify-center mr-6">
                <Car className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">🚘 Vehicle Lookup with BOLO Alerts</h2>
                <p className="text-gray-400">Advanced Vehicle Tracking & Alert System</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Eye className="w-6 h-6 text-yellow-400 mr-3" />
                  <span className="font-semibold text-lg">"Be On The Lookout" System</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Real-time alerts for vehicles of interest with automatic notifications to nearby units and patrol cars
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <User className="w-6 h-6 text-red-400 mr-3" />
                  <span className="font-semibold text-lg">Owner Charge Sheet Access</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  Instant access to vehicle owner details, criminal history, and complete charge sheet information
                </p>
              </div>
            </div>
          </div>

          {/* Security Layer */}
          <div className="card">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mr-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">🔐 3-Attempt Login Lock</h2>
                <p className="text-gray-400">Military-Grade Security Protocols</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-green-400 mr-3" />
                  <span className="font-semibold">Encrypted Authentication</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Military-grade encryption with multi-factor authentication and secure token management
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <UserX className="w-6 h-6 text-red-400 mr-3" />
                  <span className="font-semibold">Auto-Lock Protection</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Automatic account lockout after 3 failed attempts with admin notification and audit trail
                </p>
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <User className="w-6 h-6 text-blue-400 mr-3" />
                  <span className="font-semibold">Admin-Controlled Access</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Centralized credential management with role-based permissions and access level controls
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-8">
          <h2 className="text-4xl font-bold mb-12 text-center">🧭 How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Radio className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">1. Report</h3>
              <p className="text-sm text-gray-400">Flash report submitted with CODE priority</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">2. Assign</h3>
              <p className="text-sm text-gray-400">GPS assigns nearest available officer</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">3. Profile</h3>
              <p className="text-sm text-gray-400">Access citizen/vehicle data instantly</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">4. CODE 4</h3>
              <p className="text-sm text-gray-400">Incident resolved and logged</p>
            </div>
          </div>
          <div className="flex justify-center mt-8">
            <ArrowRight className="w-8 h-8 text-blue-400" />
          </div>
        </div>
      </div>
    </div>
  )
}
