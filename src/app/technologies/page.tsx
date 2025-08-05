import { technologies, getLevelColor } from '@/data/technologies';

export default function Technologies() {

  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Technology Stack
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of the technologies I work with daily
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Programming Languages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.languages.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Frontend Development</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.frontend.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Backend Development</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.backend.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Cloud & DevOps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.cloud.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Databases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.databases.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">AI & Machine Learning</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {technologies.ai_ml.map((tech) => (
                <div key={tech.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(tech.level)}`}>
                      {tech.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{tech.years} experience</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Always Learning</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Technology evolves rapidly, and I&apos;m committed to staying at the forefront. 
            I continuously explore new tools, frameworks, and methodologies to deliver the best solutions for my clients.
          </p>
        </div>
      </div>
    </div>
  );
}