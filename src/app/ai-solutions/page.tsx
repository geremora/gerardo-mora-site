import { Brain, Sparkles, Workflow, Bot, BarChart } from 'lucide-react';

export default function AISolutions() {
  return (
    <div className="min-h-screen py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            AI Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your business with practical AI implementations that deliver real value
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 rounded-2xl p-12 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Harness the Power of AI
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              From intelligent automation to advanced analytics, I help businesses leverage AI to solve complex problems, 
              improve efficiency, and create new opportunities for growth.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">2+</div>
                <p className="text-gray-600">Years AI Experience</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-600 mb-2">10+</div>
                <p className="text-gray-600">AI Projects Delivered</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">80%</div>
                <p className="text-gray-600">Average Efficiency Gain</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
              <Workflow className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Intelligent Automation</h3>
            <p className="text-gray-600 mb-6">
              Automate complex business processes with AI-powered workflows that adapt and improve over time.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Document processing and extraction
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Intelligent routing and decision-making
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Process optimization and monitoring
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                Integration with existing systems
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
              <BarChart className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">AI-Powered Analytics</h3>
            <p className="text-gray-600 mb-6">
              Transform raw data into actionable insights with advanced AI analytics and predictive modeling.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Predictive analytics and forecasting
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Anomaly detection and alerting
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Natural language insights
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                Real-time data processing
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
              <Bot className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Conversational AI</h3>
            <p className="text-gray-600 mb-6">
              Build intelligent chatbots and virtual assistants that understand context and provide human-like interactions.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Customer support automation
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Internal knowledge assistants
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Multi-language support
              </li>
              <li className="flex items-start">
                <span className="text-purple-600 mr-2">•</span>
                Seamless human handoff
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
              <Brain className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Custom AI Solutions</h3>
            <p className="text-gray-600 mb-6">
              Tailored AI implementations designed specifically for your unique business challenges and opportunities.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                Domain-specific model training
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                RAG systems for knowledge management
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                Computer vision applications
              </li>
              <li className="flex items-start">
                <span className="text-orange-600 mr-2">•</span>
                AI-powered optimization
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-8 mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">AI Technology Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">OpenAI</div>
              <p className="text-sm text-gray-600">GPT-4, Embeddings, DALL-E</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">LangChain</div>
              <p className="text-sm text-gray-600">AI Application Framework</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">Vector DBs</div>
              <p className="text-sm text-gray-600">Pinecone, Weaviate, Qdrant</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-900 mb-2">Cloud AI</div>
              <p className="text-sm text-gray-600">AWS Bedrock, Google Vertex</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">AI Implementation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Discovery</h3>
              <p className="text-sm text-gray-600">Understand your challenges and identify AI opportunities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Design</h3>
              <p className="text-sm text-gray-600">Create a tailored AI solution architecture</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Implement</h3>
              <p className="text-sm text-gray-600">Build and integrate the AI solution</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Optimize</h3>
              <p className="text-sm text-gray-600">Monitor, improve, and scale the solution</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 text-center text-white">
          <Sparkles className="h-12 w-12 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business with AI?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-200">
            Let&apos;s discuss how AI can solve your specific challenges and unlock new opportunities for growth.
          </p>
          <a 
            href="/contact" 
            className="inline-flex items-center px-8 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Start Your AI Journey
          </a>
        </div>
      </div>
    </div>
  );
}