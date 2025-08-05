export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  metrics?: {
    label: string;
    value: string;
    color: string;
  }[];
  technologies?: string[];
}

export const experiences: Experience[] = [
  {
    id: 'material_bank',
    title: 'Senior Software Engineer',
    company: 'Material Bank',
    period: '2021 - 2024',
    description: 'Led development of high-performance systems serving millions of users daily',
    metrics: [
      { label: 'Daily Requests', value: '10M+', color: 'text-blue-600' },
      { label: 'Engineers Led', value: '5+', color: 'text-green-600' },
      { label: 'Integration', value: 'AI', color: 'text-purple-600' },
    ],
  },
  {
    id: 'ebrolis',
    title: 'Co-Founder & Lead Developer',
    company: 'Ebrolis LLC',
    period: '2014 - 2021',
    description: 'Created an ebook recommendation platform for the Spanish-speaking market',
    metrics: [
      { label: 'Market', value: 'Spain', color: 'text-blue-600' },
      { label: 'Exit', value: 'Sold', color: 'text-green-600' },
      { label: 'Duration', value: '7 Years', color: 'text-purple-600' },
    ],
    technologies: ['Meteor.js', 'MongoDB', 'Marketing Tools', 'Infrastructure'],
  },
  {
    id: 'ready_io',
    title: 'Senior Software Engineer',
    company: 'Ready IO',
    period: '2020 - 2021',
    description: 'Developed cutting-edge 3D visualization and AR/VR applications',
    technologies: ['WebGL', '3D Visualization', 'AR/VR', 'Mobile Development'],
  },
  {
    id: 'dreamsys',
    title: 'CTO & Co-founder',
    company: 'DreamSys',
    period: '2014 - 2020',
    description: 'Built and scaled a software consultancy from 2 to 15+ engineers',
    metrics: [
      { label: 'Team Growth', value: '2→15+', color: 'text-purple-600' },
      { label: 'Projects', value: '20+', color: 'text-blue-600' },
      { label: 'Years', value: '6', color: 'text-green-600' },
    ],
  },
  {
    id: 'whitebox',
    title: 'Java/GWT Developer',
    company: 'The White Box S.R.L.',
    period: '2011 - 2012',
    description: 'Developed business applications using Java EE and Google Web Toolkit (GWT)',
    technologies: ['Java EE', 'Google Web Toolkit (GWT)', 'Business Applications'],
  },
];