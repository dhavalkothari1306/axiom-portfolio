import type { Project, SkillWave, TechItem } from '@/types'

export const OWNER = {
  name: 'Dhaval Kothari',
  initials: 'DK',
  email: 'dhavalkot2006@gmail.com',
  phone: '+91 9316400411',
  github: 'dhavalkothari1306',
  linkedin: 'dhaval-kothari-099b24349',
  site: 'https://dhavalkothari1306.vercel.app',
}

export const PROJECTS: Project[] = [
  {
    slug: 'customeriq',
    title: 'CustomerIQ',
    subtitle: 'Churn Prediction & AI Retention Strategy Engine',
    description:
      'End-to-end churn system: feature engineering + model selection + stakeholder-ready dashboard. Combines churn risk tiers, segment-level drivers, and an LLM layer that turns model outputs into structured retention briefs.',
    year: '2026',
    tags: ['AI/ML', 'Full Stack', 'GenAI'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'XGBoost', 'PyTorch', 'LangChain', 'OpenAI API', 'Streamlit', 'Docker'],
    liveUrl: 'https://github.com/dhavalkothari1306/CustomerIQ',
    githubUrl: 'https://github.com/dhavalkothari1306/CustomerIQ',
    impact:
      'Delivered risk tiers + interpretable feature drivers in a single dashboard so non-technical stakeholders can plan retention actions without DS support.',
    challenge:
      'Balancing model quality on imbalanced classes with explainability, then mapping model scores into reliable, structured LLM outputs that remain faithful to the data.',
    color: '#080A18',
    accentColor: '#8B7FFF',
    coverImage: '/projects/customeriq-cover.svg',
    images: ['/projects/customeriq-1.svg'],
  },
  {
    slug: 'ai-saas-dashboard',
    title: 'AI SaaS Dashboard',
    subtitle: 'Subscription Analytics + AI Insights Platform',
    description:
      'A full-stack SaaS-style analytics dashboard with JWT auth, role-based access, mock subscription management, and AI-generated insight briefs per metric. Built to mirror a real product architecture end-to-end.',
    year: '2026',
    tags: ['Full Stack', 'SaaS', 'GenAI'],
    tech: ['Next.js', 'Node.js', 'MongoDB Atlas', 'JWT', 'Tailwind CSS', 'OpenAI API', 'Vercel'],
    liveUrl: 'https://github.com/dhavalkothari1306',
    githubUrl: 'https://github.com/dhavalkothari1306',
    impact:
      'Connected cohort/retention analytics to structured AI insight briefs so a dashboard metric becomes an actionable decision surface.',
    challenge:
      'The hard part was keeping auth, role gates, and aggregation queries coherent while producing stable structured prompts and rendering their output safely in the UI.',
    color: '#101407',
    accentColor: '#F5C842',
    coverImage: '/projects/saas-cover.svg',
    images: ['/projects/saas-1.svg'],
  },
  {
    slug: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    subtitle: 'Resume Scoring & Structured Feedback',
    description:
      'Users upload a resume (PDF parsing on Node.js) and receive structured AI feedback: role match score, skill gap analysis, and section-wise rewrite suggestions. Stores analysis history for iteration.',
    year: '2026',
    tags: ['Full Stack', 'GenAI', 'Docker'],
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'OpenAI API', 'Docker', 'Render'],
    liveUrl: 'https://github.com/dhavalkothari1306',
    githubUrl: 'https://github.com/dhavalkothari1306',
    impact:
      'Turned unstructured resume text into consistent, JSON-shaped feedback that can be searched, compared, and displayed cleanly in UI.',
    challenge:
      'The key challenge was building a reliable multi-step chain (extract → score → recommend) with structured outputs that don’t break the UI or store invalid data.',
    color: '#180A0A',
    accentColor: '#FF4D1F',
    coverImage: '/projects/resume-cover.svg',
    images: ['/projects/resume-1.svg'],
  },
  {
    slug: 'task-manager',
    title: 'Full-Stack Task Manager',
    subtitle: 'Real-Time Kanban Dashboard',
    description:
      'Kanban task manager with drag-and-drop UX, JWT-protected routes, role-based access, and real-time WebSocket updates. Includes normalized PostgreSQL schema and full CRUD REST API.',
    year: '2026',
    tags: ['Full Stack', 'Realtime', 'Auth'],
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'WebSockets', 'Docker'],
    liveUrl: 'https://github.com/dhavalkothari1306',
    githubUrl: 'https://github.com/dhavalkothari1306',
    impact:
      'Built a responsive, real-time workflow app with clean API boundaries and production-style auth patterns.',
    challenge:
      'Realtime correctness (multi-user updates) plus role-based access required careful event design and consistent server-side authorization checks.',
    color: '#071510',
    accentColor: '#00E5A0',
    coverImage: '/projects/kanban-cover.svg',
    images: ['/projects/kanban-1.svg'],
  },
  {
    slug: 'operation-override',
    title: 'Operation Override',
    subtitle: 'Interactive strategy interface',
    description:
      'A polished browser-based interactive experience with a custom interface, leaderboard surface, and responsive presentation layer.',
    year: '2026',
    tags: ['Game UI', 'Frontend', 'Interaction'],
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://github.com/dhavalkothari1306/OperationOverride',
    githubUrl: 'https://github.com/dhavalkothari1306/OperationOverride',
    impact:
      'Built a dense single-page interface with game-like feedback loops, scoring presentation, and deployable static assets.',
    challenge:
      'The main constraint was keeping interaction feedback immediate while maintaining a readable tactical layout across screen sizes.',
    color: '#180A0A',
    accentColor: '#FF4D1F',
    coverImage: '/projects/override-cover.svg',
    images: ['/projects/override-1.svg'],
  },
  {
    slug: 'devlaunch',
    title: 'DevLaunch',
    subtitle: 'Multi-tenant SaaS starter kit with billing, teams, and auth',
    description:
      'A production-ready SaaS boilerplate that orchestrates workspace-scoped tenant isolation, Stripe subscription billing, role-based membership, transactional email, and Prisma-backed workspace models.',
    year: '2026',
    tags: ['SaaS', 'Billing', 'Multi-tenant'],
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'NextAuth', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'Resend'],
    liveUrl: 'https://github.com/dhavalkothari1306/DevLaunch',
    githubUrl: 'https://github.com/dhavalkothari1306/DevLaunch',
    impact:
      'Delivered a launch-ready SaaS foundation with secure tenant boundaries, per-seat billing, workspace invitations, and audit logging for enterprise-ready workflows.',
    challenge:
      'Aligning tenant-scoped data, role-based access, and Stripe checkout flows so each workspace behaves like an isolated product instance without code duplication.',
    color: '#101407',
    accentColor: '#F5C842',
    coverImage: '/projects/devlaunch-cover.svg',
    images: ['/projects/devlaunch-1.svg'],
  },
  {
    slug: 'collabcode',
    title: 'CollabCode',
    subtitle: 'VS Code-inspired collaborative editor with live CRDT sync',
    description:
      'A real-time multi-user code editor built on Monaco, Y.js, WebSockets, and Redis. It supports live cursors, room persistence, and instant conflict-free edits across connected teammates.',
    year: '2026',
    tags: ['Collaboration', 'Realtime', 'CRDT'],
    tech: ['React', 'Vite', 'Monaco Editor', 'Y.js', 'WebSockets', 'Redis', 'Docker', 'Tailwind CSS'],
    liveUrl: 'https://github.com/dhavalkothari1306/collabcode',
    githubUrl: 'https://github.com/dhavalkothari1306/collabcode',
    impact:
      'Created a shared editing platform that keeps users in sync with sub-50ms local updates and persistent document snapshots for seamless reconnects.',
    challenge:
      'Bridging Monaco editor state with Y.js CRDT awareness and binary WebSocket transport while preserving responsiveness during network jitter.',
    color: '#080A18',
    accentColor: '#00E5A0',
    coverImage: '/projects/collabcode-cover.svg',
    images: ['/projects/collabcode-1.svg'],
  },
  {
    slug: 'insight-spark',
    title: 'Insight Spark',
    subtitle: 'AI-powered subscription analytics dashboard',
    description:
      'A SaaS analytics platform that unifies Stripe subscription data, user auth, real-time metrics, and OpenAI insight generation into a single dashboard experience.',
    year: '2026',
    tags: ['SaaS', 'Analytics', 'GenAI'],
    tech: ['TypeScript', 'Vite', 'Tailwind CSS', 'Stripe', 'OpenAI', 'JWT', 'MongoDB', 'Vitest'],
    liveUrl: 'https://github.com/dhavalkothari1306/insight-spark-7462',
    githubUrl: 'https://github.com/dhavalkothari1306/insight-spark-7462',
    impact:
      'Turned subscription and usage metrics into decision-ready AI insight briefs while integrating billing portal actions and auth-backed analytics flows.',
    challenge:
      'Keeping analytics, billing, and AI outputs consistent across auth sessions and fallback mock behavior required careful API layering and state management.',
    color: '#101407',
    accentColor: '#8B7FFF',
    coverImage: '/projects/insight-spark-cover.svg',
    images: ['/projects/insight-spark-1.svg'],
  },
  {
    slug: 'sih',
    title: 'AyurTrace',
    subtitle: 'Blockchain herb traceability interface',
    description:
      'A traceability dashboard for AyurTrace that visualizes herb provenance, supply-chain stages, and blockchain authenticity checkpoints inside a polished farm-to-market UX.',
    year: '2025',
    tags: ['Traceability', 'Blockchain', 'AgriTech'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Blockchain'],
    liveUrl: 'https://github.com/dhavalkothari1306/SIH',
    githubUrl: 'https://github.com/dhavalkothari1306/SIH',
    impact:
      'Made herb provenance transparent with a readable interface that presents shipment stages, authenticity badges, and traceable supply chain handoffs.',
    challenge:
      'Balancing rich blockchain provenance details with a clean, approachable UI required careful visual design and narrative structure.',
    color: '#180A0A',
    accentColor: '#FF4D1F',
    coverImage: '/projects/sih-cover.svg',
    images: ['/projects/sih-1.svg'],
  },
  {
    slug: 'skill-lab',
    title: 'Skill Lab',
    subtitle: 'Flask energy prediction lab with ML-driven forecasting',
    description:
      'A Flask-powered energy prediction lab that accepts tariff, weather, and equipment-use inputs, applies a trained regression model, and returns forecasted consumption for smarter scheduling decisions.',
    year: '2025',
    tags: ['ML', 'Flask', 'Energy'],
    tech: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'HTML', 'JavaScript', 'jQuery'],
    liveUrl: 'https://github.com/dhavalkothari1306/Skill-Lab',
    githubUrl: 'https://github.com/dhavalkothari1306/Skill-Lab',
    impact:
      'Turned tabular energy inputs into actionable predicted consumption, making ML-driven scheduling accessible through a lightweight web UI.',
    challenge:
      'Packaging scaler preprocessing and trained model inference in a responsive Flask workflow while keeping the form UX fast and intuitive.',
    color: '#071510',
    accentColor: '#00E5A0',
    coverImage: '/projects/skill-lab-cover.svg',
    images: ['/projects/skill-lab-1.svg'],
  },
  {
    slug: 'finguard',
    title: 'FinGuard',
    subtitle: 'Real-time transaction monitoring platform',
    description:
      'FastAPI + PostgreSQL platform for real-time transaction monitoring with JWT auth, anomaly flags, and compliance-style review workflows.',
    year: '2025',
    tags: ['AI/ML', 'Fintech', 'Realtime'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS EC2', 'JWT', 'Isolation Forest', 'Autoencoders'],
    liveUrl: 'https://github.com/dhavalkothari1306/FinGuard',
    githubUrl: 'https://github.com/dhavalkothari1306/FinGuard',
    impact:
      'Improved anomaly precision by evaluating multiple approaches and selecting a deployment-ready strategy for operational triage.',
    challenge:
      'Getting anomaly detection to be actionable required tight coupling between model outputs, API contracts, and UI review flows—without sacrificing latency or auditability.',
    color: '#071510',
    accentColor: '#00E5A0',
    coverImage: '/projects/finguard-cover.svg',
    images: ['/projects/finguard-1.svg'],
  },
  {
    slug: 'ai-study-assistant',
    title: 'AI Study Assistant',
    subtitle: 'Flashcards, Quizzes, Summaries via Gemini',
    description:
      'Users paste study material and receive AI-generated flashcards, quizzes, and concept summaries. Sessions and learning history are stored for repeatable learning loops.',
    year: '2025',
    tags: ['Full Stack', 'GenAI', 'Education'],
    tech: ['Next.js', 'Tailwind CSS', 'MongoDB Atlas', 'Gemini API', 'Vercel'],
    liveUrl: 'https://github.com/dhavalkothari1306',
    githubUrl: 'https://github.com/dhavalkothari1306',
    impact:
      'Created a structured learning workflow where outputs are consistent, reusable, and tied to user sessions rather than one-off responses.',
    challenge:
      'Prompting needed to be deterministic enough for UI rendering (flashcards/quizzes) while still producing useful variety and coverage.',
    color: '#080A18',
    accentColor: '#8B7FFF',
    coverImage: '/projects/study-cover.svg',
    images: ['/projects/study-1.svg'],
  },
  {
    slug: 'agrisage',
    title: 'AgriSage',
    subtitle: 'Smart fertilizer recommendation system',
    description:
      'A responsive web application that combines soil pH, NPK values, crop nutrient profiles, and weather conditions to produce fertilizer guidance and application schedules.',
    year: '2025',
    tags: ['Sustainability', 'Advisory', 'Responsive UI'],
    tech: ['HTML', 'CSS', 'JavaScript', 'OpenWeatherMap API'],
    liveUrl: 'https://github.com/dhavalkothari1306/AgriSage',
    githubUrl: 'https://github.com/dhavalkothari1306/AgriSage',
    impact:
      'Turned raw soil inputs into practical dosage, timing, cost, and weather-aware recommendations for farmer-facing workflows.',
    challenge:
      'The recommendation logic needed to be explainable: each output ties back to crop requirements, measured soil nutrients, and weather warnings instead of behaving like a black box.',
    color: '#101407',
    accentColor: '#F5C842',
    coverImage: '/projects/agrisage-cover.svg',
    images: ['/projects/agrisage-1.svg'],
  },
  {
    slug: 'energy-optimization',
    title: 'Energy Optimization',
    subtitle: 'AI-powered energy usage prediction and scheduling',
    description:
      'A full-stack system that predicts energy consumption with a Random Forest model, surfaces optimization recommendations, and visualizes scheduling windows.',
    year: '2025',
    tags: ['Machine Learning', 'Analytics', 'Scheduling'],
    tech: ['Flask', 'Scikit-learn', 'React', 'Tailwind CSS', 'Axios', 'Recharts'],
    liveUrl: 'https://github.com/dhavalkothari1306/Energy-Optimiztion-Project',
    githubUrl: 'https://github.com/dhavalkothari1306/Energy-Optimiztion-Project',
    impact:
      'Connected prediction output to a visual decision surface so users can compare consumption, pricing, and scheduling choices in one flow.',
    challenge:
      'The system had to make model output useful inside the interface, so the frontend focuses on readable trends, clear recommendations, and low-friction scheduling actions.',
    color: '#080A18',
    accentColor: '#8B7FFF',
    coverImage: '/projects/energy-cover.svg',
    images: ['/projects/energy-1.svg'],
  },
  {
    slug: 'sih',
    title: 'AyurTrace',
    subtitle: 'Blockchain herb traceability interface',
    description:
      'A polished traceability front end for AyurTrace that visualizes herb supply chain status, trace records, and blockchain-backed provenance data.',
    year: '2025',
    tags: ['Blockchain', 'Traceability', 'Frontend'],
    tech: ['HTML', 'CSS', 'JavaScript', 'Blockchain'],
    liveUrl: 'https://github.com/dhavalkothari1306/SIH',
    githubUrl: 'https://github.com/dhavalkothari1306/SIH',
    impact:
      'Made herb provenance transparent with an intuitive UI that highlights traceability checkpoints, authenticity status, and supply chain handoffs.',
    challenge:
      'The UI needed to make blockchain provenance easy to understand, so the interface balances technical trace details with simple, trust-building visuals.',
    color: '#180A0A',
    accentColor: '#FF4D1F',
    coverImage: '/projects/sih-cover.svg',
    images: ['/projects/sih-1.svg'],
  },
  {
    slug: 'skill-lab',
    title: 'Skill Lab',
    subtitle: 'Energy usage prediction lab with Flask and ML',
    description:
      'A Flask-based energy prediction lab that uses a trained regression model and web form inputs to forecast hourly energy consumption for optimized scheduling.',
    year: '2025',
    tags: ['Machine Learning', 'Flask', 'Predictive Analytics'],
    tech: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'HTML', 'JavaScript'],
    liveUrl: 'https://github.com/dhavalkothari1306/Skill-Lab',
    githubUrl: 'https://github.com/dhavalkothari1306/Skill-Lab',
    impact:
      'Turned a trained energy model into an interactive prediction tool that helps users compare tariff, temperature, and equipment load effects on consumption.',
    challenge:
      'The main challenge was packaging ML preprocessing, scaling, and scoring behind a responsive Flask UI that feels seamless and immediate.',
    color: '#071510',
    accentColor: '#00E5A0',
    coverImage: '/projects/skill-lab-cover.svg',
    images: ['/projects/skill-lab-1.svg'],
  },
]

export const TECH_ITEMS: TechItem[] = [
  {
    id: 'react',
    name: 'React 18',
    icon: 'R18',
    description: 'Component architecture, client state, suspense-ready UI, and ergonomic data flows.',
    demoType: 'counter',
    level: 'core',
  },
  {
    id: 'ts',
    name: 'TypeScript 5',
    icon: 'TS',
    description: 'Strict interfaces, narrowed states, typed forms, and safer cross-component contracts.',
    demoType: 'typewriter',
    level: 'core',
  },
  {
    id: 'nextjs',
    name: 'Next.js 14',
    icon: 'NX',
    description: 'App Router, metadata, static params, API routes, and production-focused builds.',
    demoType: 'static',
    level: 'core',
  },
  {
    id: 'gsap',
    name: 'GSAP',
    icon: 'GP',
    description: 'Timeline choreography, ScrollTrigger integration, and precise DOM motion.',
    demoType: 'canvas',
    level: 'advanced',
  },
  {
    id: 'framer',
    name: 'Framer Motion',
    icon: 'FM',
    description: 'Presence transitions, gesture states, viewport reveals, and spring feedback.',
    demoType: 'presence',
    level: 'advanced',
  },
  {
    id: 'threejs',
    name: 'Three.js + R3F',
    icon: '3D',
    description: 'Canvas scenes, frame loops, shader materials, and lightweight visual systems.',
    demoType: 'shader',
    level: 'advanced',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    icon: 'TW',
    description: 'Design tokens, responsive layout, state variants, and fast interface iteration.',
    demoType: 'static',
    level: 'core',
  },
  {
    id: 'node',
    name: 'Node.js + Express',
    icon: 'NODE',
    description: 'JWT auth, REST API design, real-time event flows, and production-style service boundaries.',
    demoType: 'static',
    level: 'core',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    icon: 'API',
    description: 'Typed Python backends for ML inference, data APIs, and Dockerized deployments.',
    demoType: 'static',
    level: 'advanced',
  },
  {
    id: 'ml',
    name: 'Applied ML',
    icon: 'ML',
    description: 'Feature engineering, model selection, imbalanced evaluation, and deployable inference endpoints.',
    demoType: 'static',
    level: 'advanced',
  },
  {
    id: 'genai',
    name: 'GenAI Tooling',
    icon: 'LLM',
    description: 'Prompt engineering, structured outputs, and LangChain pipelines that stay stable in production UI.',
    demoType: 'static',
    level: 'advanced',
  },
]

export const SKILL_WAVES: SkillWave[] = [
  { id: 'fullstack', label: 'Full-Stack Systems', amplitude: 0.9, frequency: 1.2, phase: 0, color: '#00E5A0', group: 'core' },
  { id: 'react', label: 'React / Next.js', amplitude: 0.92, frequency: 1.45, phase: 0.7, color: '#00E5A0', group: 'core' },
  { id: 'node', label: 'Node.js / APIs', amplitude: 0.82, frequency: 1.1, phase: 1.2, color: '#F5C842', group: 'tooling' },
  { id: 'python', label: 'Python / FastAPI', amplitude: 0.84, frequency: 1.35, phase: 1.8, color: '#F5C842', group: 'tooling' },
  { id: 'ml', label: 'ML / Forecasting', amplitude: 0.72, frequency: 2.1, phase: 2.4, color: '#8B7FFF', group: 'framework' },
  { id: 'genai', label: 'GenAI / LangChain', amplitude: 0.7, frequency: 2.6, phase: 3.2, color: '#FF4D1F', group: 'learning' },
]
