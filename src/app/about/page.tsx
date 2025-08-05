export default function About() {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Two decades of building scalable software solutions and leading engineering teams
          </p>
        </div>

        <div className="space-y-8">
          <p className="text-lg text-gray-600 leading-relaxed">
            Senior software engineer with 20+ years building scalable systems. From startup co-founder to leading engineering teams at innovative companies.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">What I Do</h2>
              <p className="text-gray-600">
                Full-stack development, cloud architecture, AI integration, and team leadership. 
                Recently architecting systems handling 10M+ daily requests.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-4">Tech Stack</h2>
              <p className="text-gray-600">
                Go, React, Node.js, AWS, OpenAI. Focus on cloud-native architectures 
                and modern development practices.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Available For</h2>
            <p className="text-gray-600">
              Fractional CTO roles, senior engineering positions, and consulting projects. 
              Helping companies scale technology and build exceptional teams.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}