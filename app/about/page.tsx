import { Target, Eye, Users, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">About Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Pioneering the future of law enforcement technology in India through innovation and dedication
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="card">
            <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Modernizing police communication through technology by creating intelligent dispatch systems that bridge
              the gap between traditional policing methods and cutting-edge technological solutions. We aim to enhance
              response times, improve coordination, and ultimately make communities safer across India.
            </p>
          </div>

          <div className="card">
            <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Real-time tools to make policing smarter and safer by empowering law enforcement agencies with
              state-of-the-art technology. We envision a future where every police officer has access to instant
              information, real-time coordination, and intelligent decision-making tools.
            </p>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-8 mb-16">
          <h2 className="text-4xl font-bold mb-12 text-center">Leadership Team</h2>
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl font-bold">SK</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Sarthak Kumar Thakur</h3>
            <p className="text-blue-400 mb-4 text-lg">CEO and Program Lead, Dispatch System</p>
            <p className="text-gray-400 leading-relaxed">
              Leading the development of innovative solutions for modern law enforcement challenges. With expertise in
              system architecture and police technology, Sarthak drives the vision of creating scalable, secure, and
              efficient dispatch systems for Indian law enforcement agencies.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="w-16 h-16 bg-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Innovation</h3>
            <p className="text-gray-400">Cutting-edge technology solutions for modern policing challenges</p>
          </div>
          <div className="card text-center">
            <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Precision</h3>
            <p className="text-gray-400">Accurate, reliable systems designed for critical operations</p>
          </div>
          <div className="card text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Service</h3>
            <p className="text-gray-400">Dedicated to serving law enforcement and community safety</p>
          </div>
        </div>
      </div>
    </div>
  )
}
