'use client';

import { useState } from 'react';
import { ArrowRight, Code, Cloud, Cpu, Zap, ChevronDown, ChevronUp, Users, ExternalLink, Mail, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setExpandedService(expandedService === service ? null : service);
  };

  const toggleExperience = (experience: string) => {
    setExpandedExperience(expandedExperience === experience ? null : experience);
  };

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50/30 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-blue-500 rotate-45"></div>
          <div className="absolute top-32 right-20 w-16 h-16 border-2 border-purple-500 rotate-12"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-slate-500 rotate-45"></div>
          <div className="absolute bottom-32 right-1/3 w-14 h-14 border-2 border-blue-500 -rotate-12"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
              <div className="inline-flex items-center px-5 py-2 bg-blue-100/80 text-blue-800 rounded-full text-sm font-medium border border-blue-200/50 backdrop-blur-sm">
                ✨ Available for new projects
              </div>
              <div className="inline-flex items-center px-5 py-2 bg-purple-100/80 text-purple-800 rounded-full text-sm font-medium border border-purple-200/50 backdrop-blur-sm">
                🇺🇸 US Citizen
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4 leading-tight tracking-tight">
              Gerardo Mora
            </h1>
            
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg md:text-xl font-medium rounded-full mb-6">
              Senior Software Engineer & Fractional CTO
            </div>
            
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Building scalable solutions and transforming technology stacks for growing companies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get In Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                href="/ai-solutions" 
                className="inline-flex items-center px-8 py-4 border-2 border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 hover:scale-105"
              >
                AI Solutions
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions for modern businesses
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-blue-600" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService('cto')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedService === 'cto' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Fractional CTO
                </h3>
                <p className="text-gray-600 mb-4">
                  Strategic technology leadership for growing companies
                </p>
                {expandedService === 'cto' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-gray-600 text-sm mb-4">
                      Technology strategy, team leadership, architecture decisions, and technical roadmap planning
                    </p>
                    <Link 
                      href="/services" 
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Cloud className="h-6 w-6 text-green-600" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService('architecture')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedService === 'architecture' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Software Architecture
                </h3>
                <p className="text-gray-600 mb-4">
                  Scalable cloud-native architectures and system design
                </p>
                {expandedService === 'architecture' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-gray-600 text-sm mb-4">
                      Microservices, cloud migration, performance optimization, and technical debt reduction
                    </p>
                    <Link 
                      href="/services" 
                      className="inline-flex items-center text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Code className="h-6 w-6 text-purple-600" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService('development')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedService === 'development' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Senior Development
                </h3>
                <p className="text-gray-600 mb-4">
                  Full-stack development with modern technologies
                </p>
                {expandedService === 'development' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-gray-600 text-sm mb-4">
                      Go, React, Node.js, TypeScript, cloud platforms, and DevOps practices
                    </p>
                    <Link 
                      href="/services" 
                      className="inline-flex items-center text-purple-600 hover:text-purple-700 text-sm font-medium"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Zap className="h-6 w-6 text-orange-600" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleService('ai')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedService === 'ai' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  AI Transformation
                </h3>
                <p className="text-gray-600 mb-4">
                  AI integration and intelligent automation solutions
                </p>
                {expandedService === 'ai' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <p className="text-gray-600 text-sm mb-4">
                      OpenAI integration, LLM applications, AI-powered workflows, and intelligent automation
                    </p>
                    <Link 
                      href="/ai-solutions" 
                      className="inline-flex items-center text-orange-600 hover:text-orange-700 text-sm font-medium"
                    >
                      Learn More
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Experience
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Recent highlights from my professional journey
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Senior Software Engineer</h3>
                      <p className="text-gray-600 text-sm">Material Bank • 2021 - 2024</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleExperience('material_bank')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedExperience === 'material_bank' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <p className="text-gray-600 mt-4">Led development of high-performance systems serving millions of users daily</p>
                {expandedExperience === 'material_bank' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">10M+</div>
                        <div className="text-sm text-gray-600">Daily Requests</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">5+</div>
                        <div className="text-sm text-gray-600">Engineers Led</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">AI</div>
                        <div className="text-sm text-gray-600">Integration</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Cpu className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Senior Software Engineer</h3>
                      <p className="text-gray-600 text-sm">Ready IO • 2020 - 2021</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleExperience('ready_io')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedExperience === 'ready_io' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <p className="text-gray-600 mt-4">Developed cutting-edge 3D visualization and AR/VR applications</p>
                {expandedExperience === 'ready_io' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex flex-wrap gap-2">
                      {['WebGL', '3D Visualization', 'AR/VR', 'Mobile Development'].map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">CTO & Co-founder</h3>
                      <p className="text-gray-600 text-sm">DreamSys • 2014 - 2020</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleExperience('dreamsys')}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedExperience === 'dreamsys' ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                <p className="text-gray-600 mt-4">Built and scaled a software consultancy from 2 to 15+ engineers</p>
                {expandedExperience === 'dreamsys' && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-purple-600">2→15+</div>
                        <div className="text-sm text-gray-600">Team Growth</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-600">20+</div>
                        <div className="text-sm text-gray-600">Projects</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-600">6</div>
                        <div className="text-sm text-gray-600">Years</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              href="/projects" 
              className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technology Stack
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Modern tools and frameworks I work with
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">Go</h4>
              <p className="text-xs text-gray-600">Backend</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">⚛️</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">React</h4>
              <p className="text-xs text-gray-600">Frontend</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🟨</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">Node.js</h4>
              <p className="text-xs text-gray-600">Runtime</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">☁️</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">AWS</h4>
              <p className="text-xs text-gray-600">Cloud</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🤖</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">OpenAI</h4>
              <p className="text-xs text-gray-600">AI/ML</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🐘</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">PostgreSQL</h4>
              <p className="text-xs text-gray-600">Database</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link 
              href="/technologies" 
              className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium"
            >
              View Complete Tech Stack
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">20+</div>
              <div className="text-gray-200">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">50+</div>
              <div className="text-gray-200">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">3</div>
              <div className="text-gray-200">Regions Served</div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Work Together?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Let&apos;s discuss how I can help scale your technology and business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="inline-flex items-center px-8 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Link>
              <Link 
                href="/about" 
                className="inline-flex items-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-200"
              >
                About Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}