export interface Project {
  id: string;
  number: string;
  title: string;
  kicker: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'AI / ML' | 'Mobile' | 'Web & Fullstack' | 'Automation';
  role: string;
  year: string;
  status: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  pinImage: string;
  gradient: {
    from: string;
    to: string;
    accent: string;
  };
  metrics: { label: string; value: string }[];
  problem: string;
  approach: string[];
  keyFeatures: string[];
  techDeepDive: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'nutrilens',
    number: '01',
    title: 'NutriLens',
    kicker: 'Android · Multimodal AI',
    tagline: 'Barcode and label intelligence for more informed food choices.',
    description: 'Real-time OCR and visual comprehension model converting complex grocery ingredient lists into actionable dietary ratings.',
    longDescription: 'NutriLens bridges consumer health awareness with multimodal computer vision. By pointing a smartphone camera at packaging or scanning barcodes, NutriLens instantly parses nutritional facts, identifies allergens, detects ultra-processed additives, and scores products on custom health profiles.',
    category: 'Mobile',
    role: 'Lead Architect & Mobile Developer',
    year: '2025',
    status: 'Active · Production',
    stack: ['Kotlin', 'Android Jetpack', 'Gemini Vision API', 'ML Kit OCR', 'Material You'],
    githubUrl: 'https://github.com/shashanthnetha/NutriLens',
    pinImage: '/art/pin-1.png',
    gradient: {
      from: '#1e3c2f',
      to: '#0f241a',
      accent: '#48c78e'
    },
    metrics: [
      { label: 'Latency', value: '<450ms' },
      { label: 'Ingredient Accuracy', value: '98.4%' },
      { label: 'Allergens Tracked', value: '30+' }
    ],
    problem: 'Nutritional food labels are intentionally dense and cryptic, making it difficult for individuals with allergies or dietary goals to make safe food choices in under 5 seconds in grocery aisles.',
    approach: [
      'Engineered a dual-pipeline scanning engine: fast local barcode lookup with an on-device fallback to high-precision OCR.',
      'Constructed a Gemini multimodal prompt pipeline with structured JSON schema outputs to classify food additives into safe, caution, or avoid.',
      'Designed an intuitive visual HUD on Android using Jetpack Compose with instant color-coded feedback rings.'
    ],
    keyFeatures: [
      'Instant barcode recognition with 2M+ product database integration',
      'Multimodal OCR for handwritten or unstructured ingredient labels',
      'Personalized dietary profiles (Diabetic, Keto, Gluten-Free, Vegan)',
      'Additive danger score powered by WHO nutritional frameworks'
    ],
    techDeepDive: 'Utilizes Android CameraX coupled with Google ML Kit for on-device edge detection, passing compressed ROI frames to Gemini 2.0 Flash for instant semantic classification.'
  },
  {
    id: 'food-scanner-ai',
    number: '02',
    title: 'Food Scanner AI',
    kicker: 'Open Source · Computer Vision',
    tagline: 'Nutrition facts, allergens, and ingredients made easy to scan.',
    description: 'Lightweight web and API toolkit for instant nutritional extraction, synthetic meal estimation, and health analysis.',
    longDescription: 'Food Scanner AI is an open-source multimodal platform designed to democratize automated nutritional analysis. It allows users and developers to upload meal photos or packaged products to get immediate macronutrient breakdown and ingredient transparency.',
    category: 'AI / ML',
    role: 'Creator & Maintainer',
    year: '2025',
    status: 'Open Source',
    stack: ['Python', 'FastAPI', 'Gemini 2.0 Flash', 'OpenCV', 'TypeScript', 'Tailwind'],
    githubUrl: 'https://github.com/shashanthnetha/foodscannerai',
    pinImage: '/art/pin-2.png',
    gradient: {
      from: '#3c2415',
      to: '#20130a',
      accent: '#e9a05a'
    },
    metrics: [
      { label: 'API Speed', value: '320ms' },
      { label: 'Community Forks', value: '45+' },
      { label: 'Supported Foods', value: '5000+' }
    ],
    problem: 'Standard calorie tracker apps require tedious manual logging, leading to high user drop-off. Most visual food recognition tools lack precise portion estimation and ingredient breakdowns.',
    approach: [
      'Trained heuristic segmentation filters in OpenCV to isolate food items on plates.',
      'Leveraged Gemini Flash structured schema generation to output caloric, macro, and micro nutrient distributions.',
      'Created a zero-friction developer REST API with async endpoints for seamless third-party mobile integration.'
    ],
    keyFeatures: [
      'Plate visual analysis with multi-item dish separation',
      'Macro nutrient breakdown (Carbs, Protein, Fat, Fiber)',
      'Hidden sugar & sodium detection flags',
      'Exportable JSON logs for health trackers'
    ],
    techDeepDive: 'Built on FastAPI with async workers, leveraging Pydantic v2 for strict type safety and streaming token responses to frontend client hooks.'
  },
  {
    id: 'agrisense-ai',
    number: '03',
    title: 'AgriSense AI',
    kicker: 'IIT Hyderabad Winner · Multi-Agent AI',
    tagline: 'Autonomous crop disease diagnosis with multi-agent RAG & vernacular voice.',
    description: 'Award-winning AI system diagnosing 50+ crop diseases in real-time with localized vernacular speech guidance for farmers.',
    longDescription: 'AgriSense AI won 1st Prize at the prestigious IIT Hyderabad Hackathon. Built to empower rural farmers, it combines computer vision disease identification, a LangChain + ChromaDB vector knowledge base of agronomy research, and gTTS multilingual audio responses in regional languages.',
    category: 'AI / ML',
    role: 'System Architect & ML Engineer',
    year: '2025',
    status: 'Award Winner · 1st Prize @ IITH',
    stack: ['Python', 'LangChain', 'ChromaDB', 'Gemini 2.0 Vision', 'gTTS', 'FastAPI', 'Next.js'],
    githubUrl: 'https://github.com/shashanthnetha',
    pinImage: '/art/pin-3.png',
    gradient: {
      from: '#1a3328',
      to: '#0d1c15',
      accent: '#52d98c'
    },
    metrics: [
      { label: 'Hackathon Award', value: '1st Prize' },
      { label: 'Diseases Diagnosed', value: '50+' },
      { label: 'Voice Languages', value: 'Regional' }
    ],
    problem: 'Crop diseases cause up to 40% of agricultural yield loss globally. Smallholder farmers lack immediate access to plant pathologists and cannot read complex scientific treatment guidelines.',
    approach: [
      'Architected a 4-agent orchestration pipeline: Vision Agent, Agronomy RAG Agent, Treatment Synthesizer, and Voice Localization Agent.',
      'Seeded ChromaDB with verified agricultural research papers and fertilizer dosage datasets.',
      'Engineered low-bandwidth audio synthesis using gTTS so farmers can listen to step-by-step remedies in their native tongue.'
    ],
    keyFeatures: [
      'High-confidence leaf lesion detection via multimodal vision',
      'Vector RAG knowledge retrieval for organic and chemical remedies',
      'Soil & weather condition correlation for localized risk forecast',
      'Voice-guided audio advice accessible on budget Android smartphones'
    ],
    techDeepDive: 'Combines LangChain RAG with cosine similarity search across 50+ indexed disease corpuses, feeding context to Gemini for rapid, hallucination-free agronomic advice.'
  },
  {
    id: 'networth',
    number: '04',
    title: 'NetWorth App',
    kicker: 'Web · Financial Simulator',
    tagline: 'A rich financial-life simulator and investment strategy playground.',
    description: 'Interactive wealth-trajectory modeling tool helping users simulate compound interest, real-estate leverage, and career growth paths.',
    longDescription: 'NetWorth is a modern financial visualization tool built with Next.js and TypeScript. It lets users run monte carlo life simulations, visualize debt payoff curves, and stress-test investment portfolios under inflationary economic regimes.',
    category: 'Web & Fullstack',
    role: 'Full Stack Engineer & UI Designer',
    year: '2024',
    status: 'Live Web App',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Chart.js', 'PostgreSQL'],
    githubUrl: 'https://github.com/shashanthnetha/NetWorth_app',
    pinImage: '/art/pin-1.png',
    gradient: {
      from: '#2a1e3b',
      to: '#160f21',
      accent: '#b280f5'
    },
    metrics: [
      { label: 'Simulation Engine', value: '60 FPS' },
      { label: 'Parameters', value: '25+ Scenarios' },
      { label: 'Type Safety', value: '100% TS' }
    ],
    problem: 'Standard financial calculators are rigid spreadsheets that fail to communicate the long-term compound effect of lifestyle choices, debt servicing, and equity diversification.',
    approach: [
      'Engineered an event-driven cashflow simulation engine in TypeScript executing 40-year projections in <10ms.',
      'Designed a dark editorial dashboard with dynamic interactive scrubbers and animated chart transitions.',
      'Implemented local-first persistence with optional cloud sync.'
    ],
    keyFeatures: [
      'Interactive life milestones (home purchase, startup equity, sabbatical)',
      'Inflation-adjusted purchasing power curves',
      'Tax-advantaged account optimization algorithms',
      'Smooth interactive SVG graphs with tooltip inspection'
    ],
    techDeepDive: 'Custom numerical solver optimized with web workers for lag-free scrubber manipulation, rendering 480 continuous monthly intervals via Canvas and SVG.'
  },
  {
    id: 'market-intelligence',
    number: '05',
    title: 'AI Market Intelligence',
    kicker: 'Automation · LLM Agent',
    tagline: 'Portfolio monitoring, automated financial research, and autonomous briefings.',
    description: 'Autonomous financial intelligence pipeline scraping earnings transcripts, calculating sentiment shifts, and compiling executive briefings.',
    longDescription: 'An end-to-end agentic workflow that monitors public equities, analyzes 10-K/10-Q SEC filings, filters market noise, and compiles daily executive intelligence dossiers with key catalysts and risk factors.',
    category: 'Automation',
    role: 'AI & Automation Architect',
    year: '2024',
    status: 'Internal Tool',
    stack: ['Python', 'LangChain', 'Playwright', 'FastAPI', 'Gemini API', 'Docker'],
    githubUrl: 'https://github.com/shashanthnetha/AI-Market-Intelligence-Agent',
    pinImage: '/art/pin-2.png',
    gradient: {
      from: '#1e2d3b',
      to: '#0d151c',
      accent: '#64b5f6'
    },
    metrics: [
      { label: 'Daily Sources', value: '100+ Feeds' },
      { label: 'Synthesis Time', value: '90s' },
      { label: 'Summarization', value: '10x Faster' }
    ],
    problem: 'Financial analysts spend hours reading earnings transcripts, SEC filings, and news alerts to identify subtle sentiment shifts and strategic pivots.',
    approach: [
      'Deployed Playwright scrapers to ingest real-time market releases and financial tables.',
      'Built a map-reduce summarization pipeline using Gemini Flash to extract quantitative KPIs and management tone.',
      'Automated daily markdown briefings delivered straight to Telegram / Email.'
    ],
    keyFeatures: [
      'Autonomous filing extraction and table parsing',
      'Sentiment drift tracking across consecutive quarters',
      'Executive catalyst and risk factor extraction matrix',
      'Automated morning briefing synthesis'
    ],
    techDeepDive: 'Dockerized microservice utilizing LangChain chunking strategies and Gemini structured extraction for hallucination-resistant financial summarization.'
  },
  {
    id: 'more-experiments',
    number: '06',
    title: 'More Labs & Prototypes',
    kicker: '29+ Repositories · Research',
    tagline: 'Explore 29+ open source experiments, machine learning prototypes, and tools.',
    description: 'A growing repository of deep learning experiments, UI playgrounds, vibe-coding tools, and systems prototypes.',
    longDescription: 'A showcase of open research across credit risk appraisal (IntelliCredit), website cloning automation with Playwright MCP, computer vision pipelines, and mobile utilities built with craft and curiosity.',
    category: 'AI / ML',
    role: 'Developer & Researcher',
    year: '2023 - 2026',
    status: 'Continuously Evolving',
    stack: ['Python', 'PyTorch', 'Next.js', 'React', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/shashanthnetha',
    pinImage: '/art/pin-3.png',
    gradient: {
      from: '#332029',
      to: '#1c1016',
      accent: '#f06292'
    },
    metrics: [
      { label: 'Repositories', value: '29+' },
      { label: 'Hackathons', value: 'Winner' },
      { label: 'Stack Depth', value: 'Full-Stack' }
    ],
    problem: 'Technology moves at breakneck speeds. Building isolated prototypes is the fastest way to master emerging paradigms like multi-agent systems and vision foundation models.',
    approach: [
      'Rapid prototype development cycles emphasizing functional MVPs within 24-48 hours.',
      'Deep exploration of agentic coding, MCP protocols, and multimodal integration.',
      'Publishing open-source codebases for the developer community.'
    ],
    keyFeatures: [
      'IntelliCredit: Machine learning credit risk appraisal with SHAP explainability',
      'Antigravity MCP Automation: Playwright website cloning tools',
      'Full-stack Next.js and FastAPI starter architectures',
      'Computer vision and OCR exploration repos'
    ],
    techDeepDive: 'Explores cutting-edge libraries across PyTorch, LangChain, Three.js, and modern web standards.'
  }
];
