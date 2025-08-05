export interface Technology {
  name: string;
  level: 'Expert' | 'Advanced' | 'Intermediate';
  years: string;
}

export interface TechnologiesData {
  languages: Technology[];
  frontend: Technology[];
  backend: Technology[];
  cloud: Technology[];
  databases: Technology[];
  ai_ml: Technology[];
}

export const technologies: TechnologiesData = {
  languages: [
    { name: 'Go', level: 'Expert', years: '5+' },
    { name: 'JavaScript/TypeScript', level: 'Expert', years: '15+' },
    { name: 'Python', level: 'Advanced', years: '8+' },
    { name: 'Java', level: 'Advanced', years: '10+' },
    { name: 'SQL', level: 'Expert', years: '15+' },
  ],
  frontend: [
    { name: 'React', level: 'Expert', years: '8+' },
    { name: 'Next.js', level: 'Expert', years: '4+' },
    { name: 'Vue.js', level: 'Advanced', years: '3+' },
    { name: 'Angular', level: 'Advanced', years: '5+' },
    { name: 'Tailwind CSS', level: 'Expert', years: '3+' },
  ],
  backend: [
    { name: 'Node.js', level: 'Expert', years: '10+' },
    { name: 'Express/Fastify', level: 'Expert', years: '8+' },
    { name: 'GraphQL', level: 'Advanced', years: '4+' },
    { name: 'REST APIs', level: 'Expert', years: '15+' },
    { name: 'Microservices', level: 'Expert', years: '6+' },
  ],
  cloud: [
    { name: 'AWS', level: 'Expert', years: '8+' },
    { name: 'Google Cloud', level: 'Advanced', years: '4+' },
    { name: 'Docker', level: 'Expert', years: '7+' },
    { name: 'Kubernetes', level: 'Advanced', years: '4+' },
    { name: 'Terraform', level: 'Advanced', years: '3+' },
  ],
  databases: [
    { name: 'PostgreSQL', level: 'Expert', years: '12+' },
    { name: 'MongoDB', level: 'Advanced', years: '6+' },
    { name: 'Redis', level: 'Expert', years: '8+' },
    { name: 'Elasticsearch', level: 'Advanced', years: '5+' },
    { name: 'DynamoDB', level: 'Advanced', years: '3+' },
  ],
  ai_ml: [
    { name: 'OpenAI/GPT', level: 'Expert', years: '2+' },
    { name: 'LangChain', level: 'Advanced', years: '1+' },
    { name: 'Vector Databases', level: 'Advanced', years: '1+' },
    { name: 'TensorFlow', level: 'Intermediate', years: '2+' },
    { name: 'Machine Learning', level: 'Advanced', years: '4+' },
  ],
};

export const getLevelColor = (level: Technology['level']): string => {
  switch (level) {
    case 'Expert':
      return 'bg-green-100 text-green-800';
    case 'Advanced':
      return 'bg-blue-100 text-blue-800';
    case 'Intermediate':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};