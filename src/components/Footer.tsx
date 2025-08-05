'use client';

import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Let's Build Something Great</h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Available for fractional CTO roles and senior engineering projects worldwide.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href="https://www.linkedin.com/in/gerardojuliomora/" 
              className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href="https://github.com/geremora" 
              className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-all duration-300 hover:scale-110"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
            </a>
            <a 
              href="mailto:gerardo.mora@example.com" 
              className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-green-600 transition-all duration-300 hover:scale-110"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
          
          <div className="border-t border-slate-800 pt-8">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Gerardo Mora · Senior Software Engineer & Fractional CTO
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}