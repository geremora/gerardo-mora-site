import { Users, Zap, Cloud, Code } from 'lucide-react';

export default function Projects() {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A selection of projects that showcase my experience across different domains and technologies
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl border-l-4 border-l-blue-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">Material Bank Platform</h2>
                  <p className="text-gray-600">Senior Software Engineer • 2021 - 2024</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="h-7 w-7 text-white" />
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Led the development of high-performance systems serving 10M+ daily requests. Implemented AI-powered features and scaled the platform to support rapid business growth.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">Go</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">React</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">AWS</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">OpenAI</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">PostgreSQL</span>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Achievements</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Architected microservices handling 10M+ daily requests
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Led team of 5+ engineers on critical platform features
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Integrated AI capabilities for enhanced user experience
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-l-4 border-l-green-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">Ebrolis - Ebook Recommendation Platform</h2>
                  <p className="text-gray-600">Co-Founder & Lead Developer • Ebrolis LLC • 2014 - 2021</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Code className="h-7 w-7 text-white" />
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Created and developed an ebook recommendation platform targeting the Spanish-speaking market. Managed full product development lifecycle from conception to successful exit.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">Meteor.js</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">MongoDB</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">Product Development</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">Marketing Tools</span>
                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-100">Infrastructure</span>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Achievements</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Built complete ebook recommendation platform from scratch
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Managed product development, marketing, and infrastructure
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Successfully sold to Buchdeals GmbH (Germany) in 2021
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-l-4 border-l-purple-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">3D Visualization Platform</h2>
                  <p className="text-gray-600">Senior Software Engineer • Ready IO • 2020 - 2021</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Zap className="h-7 w-7 text-white" />
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Developed cutting-edge 3D visualization and AR/VR applications for enterprise clients. Built real-time collaboration features and optimized rendering performance.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">WebGL</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">Three.js</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">React</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">Node.js</span>
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">AR/VR</span>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Achievements</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Built real-time 3D collaboration platform
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Optimized rendering performance by 60%
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    Implemented AR features for mobile devices
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-l-4 border-l-slate-500 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">DreamSys Consultancy</h2>
                  <p className="text-gray-600">CTO & Co-founder • 2014 - 2020</p>
                </div>
                <div className="w-14 h-14 bg-gradient-to-br from-slate-500 to-slate-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Cloud className="h-7 w-7 text-white" />
                </div>
              </div>
              <p className="text-gray-600 mb-6">
                Co-founded and scaled a software consultancy from 2 to 15+ engineers. Led technical delivery for 20+ client projects across various industries.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium border border-slate-100">Full-Stack</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium border border-slate-100">Cloud Architecture</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium border border-slate-100">Team Leadership</span>
                <span className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium border border-slate-100">Business Development</span>
              </div>
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Key Achievements</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Grew team from 2 to 15+ engineers
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Delivered 20+ successful projects
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 mr-2">•</span>
                    Established partnerships with enterprise clients
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}