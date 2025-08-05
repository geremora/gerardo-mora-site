export interface Service {
  id: string;
  title: string;
  description: string;
  details: string;
  icon: string;
  color: string;
}

export const services: Service[] = [
  {
    id: 'cto',
    title: 'Fractional CTO',
    description: 'Strategic technology leadership for growing companies',
    details: 'Technology strategy, team leadership, architecture decisions, and technical roadmap planning',
    icon: 'Briefcase',
    color: 'blue',
  },
  {
    id: 'architecture',
    title: 'Software Architecture',
    description: 'Scalable cloud-native architectures and system design',
    details: 'Microservices, cloud migration, performance optimization, and technical debt reduction',
    icon: 'Cloud',
    color: 'green',
  },
  {
    id: 'development',
    title: 'Senior Development',
    description: 'Full-stack development with modern technologies',
    details: 'Go, React, Node.js, TypeScript, cloud platforms, and DevOps practices',
    icon: 'Code',
    color: 'purple',
  },
  {
    id: 'ai',
    title: 'AI Transformation',
    description: 'AI integration and intelligent automation solutions',
    details: 'OpenAI integration, LLM applications, AI-powered workflows, and intelligent automation',
    icon: 'Zap',
    color: 'orange',
  },
];