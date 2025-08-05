import { Briefcase, Cloud, Code, Zap } from 'lucide-react';

export default function Services() {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technology solutions that scale with your business
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Fractional CTO</h2>
            <p className="text-gray-600 mb-6">
              Strategic technology leadership for growing companies.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Technology strategy and roadmap planning
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Team building and mentorship
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Architecture reviews and decisions
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Vendor and technology selection
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <Cloud className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Software Architecture</h2>
            <p className="text-gray-600 mb-6">
              Scalable, cloud-native architectures that grow with your business.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Cloud-native architecture design
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Microservices and API design
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Performance optimization
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Technical debt reduction
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <Code className="h-6 w-6 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Senior Development</h2>
            <p className="text-gray-600 mb-6">
              Full-stack development with modern technologies and best practices.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Full-stack development (Go, React, Node.js)
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                API development and integration
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Database design and optimization
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                DevOps and CI/CD implementation
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
              <Zap className="h-6 w-6 text-orange-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">AI Transformation</h2>
            <p className="text-gray-600 mb-6">
              AI integration and intelligent automation solutions.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                OpenAI and LLM integration
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                Intelligent automation workflows
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                AI-powered analytics
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                Custom AI solutions
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">How I Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
              <h3 className="font-semibold text-gray-900 mb-2">Discovery</h3>
              <p className="text-gray-600 text-sm">Understand your challenges and objectives</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2</div>
              <h3 className="font-semibold text-gray-900 mb-2">Strategy</h3>
              <p className="text-gray-600 text-sm">Develop a tailored solution approach</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
              <h3 className="font-semibold text-gray-900 mb-2">Execution</h3>
              <p className="text-gray-600 text-sm">Deliver results with ongoing support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}