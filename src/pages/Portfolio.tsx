import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Search, X, Tag } from 'lucide-react'

interface Project {
  id: string
  title: string
  domain: string
  shortDesc: string
  fullDesc: string
  tech: string[]
  highlights: string[]
  link?: string
  github?: string
  year: string
}

const categories = ['All', 'Web', 'Mobile', 'Cloud', 'AI & ML', 'Embedded', 'DevOps', 'Desktop', 'Blockchain']

const projects: Project[] = [
  // Web
  { id: '1', title: 'Global E-Commerce Platform', domain: 'Web', shortDesc: 'Scalable marketplace handling 2M+ daily transactions across 15 countries.', fullDesc: 'Architected and led development of a multi-tenant e-commerce platform serving 2M+ daily users. The platform handles complex inventory management, real-time pricing, payment processing across 15 countries, and a recommendation engine driving 30% of revenue.', tech: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Kubernetes', 'GraphQL'], highlights: ['2M+ daily active users', '99.99% uptime SLA', '30% revenue from recommendations', '15 country localizations'], year: '2022' },
  { id: '2', title: 'Real-Time Collaboration Suite', domain: 'Web', shortDesc: 'Google Docs-style collaborative editor with CRDT-based conflict resolution.', fullDesc: 'Built a real-time collaborative editing platform using CRDT (Conflict-free Replicated Data Types) for seamless multi-user editing. Supports rich text, spreadsheets, and whiteboard with sub-100ms sync across continents.', tech: ['TypeScript', 'WebSocket', 'CRDT', 'React', 'Rust', 'WebAssembly'], highlights: ['Sub-100ms sync latency', 'Offline-first architecture', 'Used by 50K+ teams'], year: '2021' },
  { id: '3', title: 'FinTech Dashboard', domain: 'Web', shortDesc: 'Real-time financial analytics dashboard processing 500K events/second.', fullDesc: 'Designed a high-frequency trading analytics dashboard with real-time streaming, complex event processing, and interactive charting. Handles 500K+ financial events per second with sub-second query response.', tech: ['Angular', 'Elixir', 'Kafka', 'TimescaleDB', 'D3.js', 'WebSocket'], highlights: ['500K events/sec processed', 'Sub-second queries', 'SOC 2 compliant'], year: '2020' },
  { id: '4', title: 'Healthcare Patient Portal', domain: 'Web', shortDesc: 'HIPAA-compliant patient management system for a network of 200+ clinics.', fullDesc: 'Led the full-stack development of a HIPAA-compliant patient portal integrating with 200+ clinics. Features include appointment scheduling, telemedicine, secure messaging, and EHR integration.', tech: ['Vue.js', 'Python/Django', 'PostgreSQL', 'HL7 FHIR', 'Docker'], highlights: ['200+ clinic network', 'HIPAA compliant', '1M+ patient records'], year: '2019' },

  // Mobile
  { id: '5', title: 'Fitness Coaching App', domain: 'Mobile', shortDesc: 'AI-powered fitness app with 5M+ downloads and 4.8★ rating.', fullDesc: 'Co-founded and built a fitness coaching app that uses computer vision for form correction and ML for personalized workout plans. Grew to 5M+ downloads with a 4.8-star average rating.', tech: ['React Native', 'TensorFlow Lite', 'Firebase', 'Node.js', 'CoreML'], highlights: ['5M+ downloads', '4.8★ App Store rating', 'Featured by Apple', '30% MoM growth'], link: 'https://example.com', year: '2023' },
  { id: '6', title: 'AR Navigation SDK', domain: 'Mobile', shortDesc: 'Augmented reality navigation SDK for indoor spaces like malls and airports.', fullDesc: 'Led the mobile team building an AR navigation SDK using ARKit/ARCore for precise indoor positioning. Deployed in 50+ shopping malls and 10 airports worldwide.', tech: ['Swift', 'Kotlin', 'ARKit', 'ARCore', 'C++', 'Unity'], highlights: ['50+ mall deployments', 'Sub-meter accuracy', '10 airport installations'], github: 'https://github.com', year: '2021' },
  { id: '7', title: 'Social Video Platform', domain: 'Mobile', shortDesc: 'Short-form video app with real-time filters and effects engine.', fullDesc: 'Built the video processing pipeline and effects engine for a short-form video app. Custom OpenGL shaders, real-time face tracking, and audio processing — all running at 60fps on mid-range devices.', tech: ['Swift', 'Kotlin', 'OpenGL ES', 'FFmpeg', 'MediaCodec', 'Python'], highlights: ['60fps on mid-range', '100+ real-time filters', '20M+ videos created'], year: '2020' },

  // Cloud
  { id: '8', title: 'Multi-Cloud Service Mesh', domain: 'Cloud', shortDesc: 'Unified service mesh spanning AWS, GCP, and Azure for a Fortune 500.', fullDesc: 'Architected and implemented a multi-cloud service mesh using Istio and Envoy, connecting services across AWS, GCP, and Azure. Centralized observability, zero-trust security, and automated canary deployments.', tech: ['Istio', 'Envoy', 'Kubernetes', 'Terraform', 'Go', 'Prometheus'], highlights: ['3 cloud providers', 'Zero-trust security', '99.995% uptime', '200+ microservices'], year: '2022' },
  { id: '9', title: 'Serverless Data Lake', domain: 'Cloud', shortDesc: 'Petabyte-scale data lake processing pipeline on AWS.', fullDesc: 'Designed a serverless data lake architecture handling petabyte-scale data ingestion with real-time and batch processing. Reduced data processing costs by 60% compared to the previous Hadoop-based solution.', tech: ['AWS Lambda', 'S3', 'Glue', 'Athena', 'Kinesis', 'Python'], highlights: ['Petabyte scale', '60% cost reduction', 'Real-time + batch', 'GDPR compliant'], year: '2021' },
  { id: '10', title: 'Global CDN Optimization', domain: 'Cloud', shortDesc: 'Custom CDN routing engine reducing latency by 40% across APAC.', fullDesc: 'Built a custom DNS-based traffic routing engine for a global CDN, using real-time health checks and ML-predicted latency to route users to optimal edge nodes. Reduced APAC latency by 40%.', tech: ['Go', 'BGP', 'Anycast', 'Prometheus', 'Grafana', 'ML'], highlights: ['40% latency reduction', '150+ edge locations', 'ML-powered routing'], year: '2020' },

  // AI & ML
  { id: '11', title: 'LLM-Powered Code Review', domain: 'AI & ML', shortDesc: 'AI code review assistant catching bugs before they reach production.', fullDesc: 'Built an LLM-based code review system that integrates with GitHub/GitLab to automatically review pull requests. Detects bugs, security issues, and style violations with 92% precision. Used by 10K+ developers.', tech: ['Python', 'PyTorch', 'LLaMA', 'FastAPI', 'Redis', 'Docker'], highlights: ['92% precision rate', '10K+ developers', '30% fewer production bugs'], github: 'https://github.com', year: '2024' },
  { id: '12', title: 'Computer Vision QC System', domain: 'AI & ML', shortDesc: 'Real-time visual quality inspection system for manufacturing lines.', fullDesc: 'Developed a real-time computer vision system for automated quality control on high-speed manufacturing lines. Processes 120 items/second with 99.7% accuracy, replacing 15 manual inspectors per shift.', tech: ['PyTorch', 'OpenCV', 'NVIDIA CUDA', 'C++', 'TensorRT', 'Kafka'], highlights: ['120 items/sec', '99.7% accuracy', '15 inspectors replaced', 'ROI in 6 months'], year: '2023' },
  { id: '13', title: 'NLP Customer Insights Engine', domain: 'AI & ML', shortDesc: 'NLP pipeline extracting actionable insights from 10M+ customer reviews.', fullDesc: 'Built an NLP pipeline processing 10M+ customer reviews, extracting sentiment, intent, and product feedback. Fine-tuned BERT models for domain-specific language, powering product decisions across the organization.', tech: ['Python', 'BERT', 'spaCy', 'HuggingFace', 'Airflow', 'Snowflake'], highlights: ['10M+ reviews processed', 'Custom BERT fine-tuning', '92% sentiment accuracy'], year: '2022' },

  // Embedded
  { id: '14', title: 'IoT Fleet Management', domain: 'Embedded', shortDesc: 'Firmware and cloud platform for managing 100K+ connected devices.', fullDesc: 'Led the full-stack development of an IoT fleet management system — from bare-metal firmware on ARM Cortex-M to the cloud dashboard. Handles OTA updates, telemetry, and edge processing.', tech: ['C', 'FreeRTOS', 'ARM Cortex-M', 'MQTT', 'Go', 'AWS IoT'], highlights: ['100K+ devices', 'OTA update reliability 99.9%', '5-year battery life'], year: '2021' },
  { id: '15', title: 'Automotive ECU Software', domain: 'Embedded', shortDesc: 'Safety-critical ECU software for an autonomous driving subsystem (ISO 26262).', fullDesc: 'Developed ISO 26262 ASIL-D compliant software for an automotive ECU handling sensor fusion. MISRA C, formal verification, and real-time constraints — this is software where bugs cost lives.', tech: ['C', 'MISRA C', 'AUTOSAR', 'QNX', 'CAN bus', 'MATLAB'], highlights: ['ISO 26262 ASIL-D', 'Formal verification', 'MISRA C compliant'], year: '2019' },

  // DevOps
  { id: '16', title: 'Internal Developer Platform', domain: 'DevOps', shortDesc: 'Self-service platform serving 300+ engineers with golden paths.', fullDesc: 'Designed and built an internal developer platform (IDP) providing self-service infrastructure, CI/CD pipelines, and observability for 300+ engineers. Reduced time-to-first-commit from 2 weeks to 2 hours.', tech: ['Kubernetes', 'Terraform', 'Backstage', 'ArgoCD', 'Go', 'TypeScript'], highlights: ['300+ engineers served', '2 weeks → 2 hours onboarding', '90% self-service adoption'], year: '2023' },
  { id: '17', title: 'Chaos Engineering Framework', domain: 'DevOps', shortDesc: 'Resilience testing platform running 1000+ chaos experiments daily.', fullDesc: 'Built a chaos engineering platform that automatically designs and runs resilience experiments across microservices. Integrates with incident management and automatically generates runbooks from experiment results.', tech: ['Go', 'Kubernetes', 'LitmusChaos', 'Prometheus', 'Grafana', 'Python'], highlights: ['1000+ daily experiments', 'Zero production incidents from experiments', 'Auto-generated runbooks'], github: 'https://github.com', year: '2022' },

  // Desktop
  { id: '18', title: 'Cross-Platform IDE Plugin', domain: 'Desktop', shortDesc: 'Productivity plugin for VS Code and JetBrains with 500K+ installs.', fullDesc: 'Created a developer productivity plugin supporting VS Code and all JetBrains IDEs. Features include intelligent code generation, refactoring tools, and real-time collaboration. 500K+ installs and 4.7★ rating.', tech: ['TypeScript', 'Kotlin', 'Language Server Protocol', 'Rust', 'WASM'], highlights: ['500K+ installs', '4.7★ rating', 'VS Code + JetBrains'], year: '2023' },
  { id: '19', title: 'CAD Visualization Tool', domain: 'Desktop', shortDesc: 'High-performance 3D CAD viewer handling billion-polygon models.', fullDesc: 'Developed a GPU-accelerated CAD visualization tool capable of rendering billion-polygon models at interactive framerates. Used in architecture and engineering firms for real-time design review.', tech: ['C++', 'Vulkan', 'OpenGL', 'CUDA', 'Qt', 'Python'], highlights: ['Billion-polygon models', 'Interactive framerates', 'VR support'], year: '2020' },

  // Blockchain
  { id: '20', title: 'DeFi Yield Aggregator', domain: 'Blockchain', shortDesc: 'Smart contract platform optimizing DeFi yields across 10+ protocols.', fullDesc: 'Architected and audited smart contracts for a DeFi yield aggregator that automatically moves user funds across protocols for optimal returns. $50M TVL within 3 months of launch.', tech: ['Solidity', 'Hardhat', 'Ethers.js', 'React', 'The Graph', 'TypeScript'], highlights: ['$50M TVL in 3 months', 'Audited by Trail of Bits', '10+ protocol integrations'], year: '2022' },
  { id: '21', title: 'NFT Marketplace', domain: 'Blockchain', shortDesc: 'Gas-optimized NFT marketplace with lazy minting on L2.', fullDesc: 'Built a gas-optimized NFT marketplace on an Ethereum L2 with lazy minting, batch auctions, and royalty enforcement. Processed 200K+ NFT trades in the first year.', tech: ['Solidity', 'React', 'IPFS', 'StarkNet', 'Node.js', 'The Graph'], highlights: ['200K+ trades', '95% gas reduction', 'L2 native'], year: '2023' },
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [search, setSearch] = useState('')

  const filtered = projects.filter(p => {
    const catMatch = activeCategory === 'All' || p.domain === activeCategory
    const searchMatch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.shortDesc.toLowerCase().includes(search.toLowerCase()) || p.tech.some(t => t.toLowerCase().includes(search.toLowerCase()))
    return catMatch && searchMatch
  })

  const domainColors: Record<string, string> = {
    Web: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Mobile: 'bg-green-500/20 text-green-400 border-green-500/30',
    Cloud: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
    'AI & ML': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Embedded: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    DevOps: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    Desktop: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Blockchain: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
        <h1 className="section-heading mb-4">My <span className="gradient-text">Portfolio</span></h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          150+ projects across twelve industries. Here are some highlights that represent the breadth and depth of my work.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-10">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                activeCategory === cat
                  ? 'bg-primary-500/20 text-primary-400 border-primary-500/30'
                  : 'border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
          />
        </div>
      </div>

      {/* Project Grid */}
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="glass-card cursor-pointer group"
              onClick={() => setSelectedProject(project)}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${domainColors[project.domain] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                  {project.domain}
                </span>
                <span className="text-xs text-gray-400">{project.year}</span>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary-400 transition-colors">{project.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{project.shortDesc}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map(t => (
                  <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-gray-500 dark:text-gray-400">{t}</span>
                ))}
                {project.tech.length > 4 && <span className="px-2 py-0.5 text-xs text-gray-400">+{project.tech.length - 4}</span>}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Search size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No projects found matching your criteria.</p>
        </div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedProject(null)} />
            <motion.div
              className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-gray-200 dark:border-gray-700"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10"
              >
                <X size={20} />
              </button>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${domainColors[selectedProject.domain] || ''}`}>
                    {selectedProject.domain}
                  </span>
                  <span className="text-sm text-gray-400">{selectedProject.year}</span>
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{selectedProject.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{selectedProject.fullDesc}</p>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Key Highlights</h3>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-3">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="px-3 py-1 text-sm rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {selectedProject.link && (
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                      <ExternalLink size={16} /> Visit Project
                    </a>
                  )}
                  {selectedProject.github && (
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2">
                      <Github size={16} /> View Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
