export interface SkillNode {
  id: string;
  name: string;
  category: 'AI/ML' | 'Mobile' | 'Frontend' | 'Backend & Cloud' | 'Tools & Workflows';
  level: number; // 1 to 5
  description: string;
  x: number; // Percentage 0-100 on constellation map
  y: number; // Percentage 0-100 on constellation map
  connections: string[]; // Connected skill IDs
}

export const SKILLS: SkillNode[] = [
  // AI & ML
  {
    id: 'gemini',
    name: 'Gemini API & Vision',
    category: 'AI/ML',
    level: 5,
    description: 'Multimodal vision, structured JSON output schemas, and multi-agent systems.',
    x: 48,
    y: 28,
    connections: ['langchain', 'chromadb', 'python']
  },
  {
    id: 'langchain',
    name: 'LangChain & RAG',
    category: 'AI/ML',
    level: 5,
    description: 'Retrieval Augmented Generation, vector search, and agentic workflows.',
    x: 60,
    y: 22,
    connections: ['gemini', 'chromadb', 'python']
  },
  {
    id: 'chromadb',
    name: 'ChromaDB / Pinecone',
    category: 'AI/ML',
    level: 4,
    description: 'Vector databases, cosine embeddings, and MMR semantic retrieval.',
    x: 68,
    y: 35,
    connections: ['langchain', 'python']
  },
  {
    id: 'opencv',
    name: 'Computer Vision / OpenCV',
    category: 'AI/ML',
    level: 4,
    description: 'Image preprocessing, segmentation, edge detection, and ML Kit OCR.',
    x: 36,
    y: 22,
    connections: ['gemini', 'python', 'kotlin']
  },
  {
    id: 'pytorch',
    name: 'PyTorch / ML',
    category: 'AI/ML',
    level: 4,
    description: 'Neural networks, classification, random forests, and SHAP explainability.',
    x: 55,
    y: 12,
    connections: ['gemini', 'python']
  },

  // Mobile
  {
    id: 'kotlin',
    name: 'Kotlin & Android',
    category: 'Mobile',
    level: 5,
    description: 'Native Android architecture, Jetpack Compose, CameraX, and Material Design.',
    x: 24,
    y: 38,
    connections: ['opencv', 'fastapi']
  },
  {
    id: 'jetpack',
    name: 'Jetpack Compose',
    category: 'Mobile',
    level: 4,
    description: 'Declarative modern UI on Android, reactive state, and smooth animations.',
    x: 15,
    y: 48,
    connections: ['kotlin']
  },

  // Frontend
  {
    id: 'react',
    name: 'React 18 / Next.js 14',
    category: 'Frontend',
    level: 5,
    description: 'Server components, App Router, performant reactive applications.',
    x: 35,
    y: 65,
    connections: ['typescript', 'motion', 'threejs']
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    level: 5,
    description: 'Strict type safety, generics, schema definitions, and clean architecture.',
    x: 48,
    y: 58,
    connections: ['react', 'motion', 'fastapi']
  },
  {
    id: 'motion',
    name: 'Framer Motion & GSAP',
    category: 'Frontend',
    level: 5,
    description: 'Choreographed scroll rigs, spring physics, shared layout transitions.',
    x: 28,
    y: 78,
    connections: ['react', 'threejs']
  },
  {
    id: 'threejs',
    name: 'Three.js / WebGL',
    category: 'Frontend',
    level: 4,
    description: 'GLSL fragment shaders, orthographic canvas quads, and 3D depth.',
    x: 42,
    y: 82,
    connections: ['react', 'motion']
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS & Tokens',
    category: 'Frontend',
    level: 5,
    description: 'Custom design systems, CSS variables, dark-mode first, fluid layouts.',
    x: 20,
    y: 68,
    connections: ['react', 'motion']
  },

  // Backend & Cloud
  {
    id: 'python',
    name: 'Python / uv',
    category: 'Backend & Cloud',
    level: 5,
    description: 'Fast asynchronous Python, Pydantic v2, data pipelines, and CLI tools.',
    x: 58,
    y: 46,
    connections: ['fastapi', 'gemini', 'pytorch']
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend & Cloud',
    level: 5,
    description: 'High-performance async REST APIs, OpenAPI validation, token streaming.',
    x: 68,
    y: 54,
    connections: ['python', 'postgres', 'docker']
  },
  {
    id: 'postgres',
    name: 'PostgreSQL / SQL',
    category: 'Backend & Cloud',
    level: 4,
    description: 'Relational database schema modeling, indexing, and query optimization.',
    x: 80,
    y: 60,
    connections: ['fastapi', 'docker']
  },
  {
    id: 'docker',
    name: 'Docker & CI/CD',
    category: 'Backend & Cloud',
    level: 4,
    description: 'Containerization, reproducible deployment environments, GitHub Actions.',
    x: 75,
    y: 75,
    connections: ['fastapi', 'postgres']
  },

  // Tools & Workflows
  {
    id: 'git',
    name: 'Git & GitHub Workflows',
    category: 'Tools & Workflows',
    level: 5,
    description: 'Collaborative development, semantic versioning, open-source maintainership.',
    x: 85,
    y: 42,
    connections: ['docker', 'fastapi']
  },
  {
    id: 'playwright',
    name: 'Playwright & MCP',
    category: 'Tools & Workflows',
    level: 4,
    description: 'Browser automation, intelligent web scraping, and Agent MCP tools.',
    x: 78,
    y: 28,
    connections: ['python', 'langchain']
  }
];
