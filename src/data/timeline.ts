export interface TimelineEvent {
  year: string;
  title: string;
  kicker: string;
  organization: string;
  location: string;
  description: string;
  badge?: string;
  link?: string;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2025 - Present',
    title: '1st Prize Winner @ IIT Hyderabad Hackathon',
    kicker: 'Major Achievement',
    organization: 'Indian Institute of Technology (IIT) Hyderabad',
    location: 'Hyderabad, India',
    description: 'Developed AgriSense AI — a multi-agent autonomous crop disease diagnostic pipeline with multimodal vision, LangChain vector retrieval, and localized multilingual voice synthesis.',
    badge: '🏆 1st Prize Winner'
  },
  {
    year: '2024 - 2026',
    title: 'B.Tech in Artificial Intelligence & Machine Learning',
    kicker: 'Academic Foundation',
    organization: 'CMR College of Engineering & Technology (CMRCET)',
    location: 'Hyderabad, India',
    description: 'Specializing in Deep Learning architectures, Computer Vision, Foundation Models, and High-Performance Software Engineering.',
    badge: 'B.Tech AI & ML'
  },
  {
    year: '2024 - Present',
    title: 'NxtWave CCBP 4.0 Fellow',
    kicker: 'Fellowship & Intensive Training',
    organization: 'NxtWave Technologies',
    location: 'Hyderabad, India',
    description: 'Rigorous engineering program mastering modern full-stack architectures (React, Next.js, Node, Python, SQL) and industry-grade software design principles.',
    badge: 'Fellow'
  },
  {
    year: '2024 - 2025',
    title: 'Product Creator & Open Source Contributor',
    kicker: '29+ Public Repositories',
    organization: 'GitHub & Developer Community',
    location: 'Global',
    description: 'Architected and launched NutriLens (multimodal food health app), Food Scanner AI, NetWorth simulation platform, and AI Market Intelligence agents.',
    badge: '29+ Repositories',
    link: 'https://github.com/shashanthnetha'
  }
];
