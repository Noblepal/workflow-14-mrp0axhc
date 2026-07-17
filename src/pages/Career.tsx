import { motion } from 'framer-motion'
import { Briefcase, Building2, ChevronRight, MapPin, Star } from 'lucide-react'

interface Role {
  id: string
  company: string
  role: string
  period: string
  location: string
  type: 'full-time' | 'contract' | 'consulting' | 'founder'
  achievements: string[]
  techStack: string[]
  highlight?: boolean
}

const roles: Role[] = [
  {
    id: 'r1', company: 'Independent Consulting', role: 'Principal Software Consultant', period: '2021 – Present',
    location: 'Remote / Global', type: 'consulting', highlight: true,
    achievements: [
      'Advise Series A–C startups on architecture, scaling, and engineering culture',
      'Built an LLM-powered code review platform adopted by 10K+ developers',
      'Designed a multi-cloud service mesh for a Fortune 500 serving 200+ microservices',
      'Architected an internal developer platform reducing onboarding from 2 weeks to 2 hours',
      'Conduct technical due diligence for VC firms on potential investments',
    ],
    techStack: ['React', 'Python', 'Go', 'Kubernetes', 'AWS', 'LLM/GenAI', 'Terraform'],
  },
  {
    id: 'r2', company: 'ScaleAI (Series D)', role: 'Staff Software Engineer / Tech Lead', period: '2019 – 2021',
    location: 'San Francisco, CA', type: 'full-time',
    achievements: [
      'Led the ML Infrastructure team (15 engineers) building the training data platform',
      'Reduced model training pipeline latency by 60% through distributed job scheduling',
      'Designed real-time quality assurance system processing 500K annotations/day',
      'Mentored 8 junior engineers through promo; 3 reached Senior within 18 months',
    ],
    techStack: ['Python', 'PyTorch', 'Kubernetes', 'gRPC', 'PostgreSQL', 'GCP', 'TensorFlow'],
  },
  {
    id: 'r3', company: 'Stripe', role: 'Senior Software Engineer', period: '2017 – 2019',
    location: 'San Francisco, CA', type: 'full-time',
    achievements: [
      'Core member of the Payments Infrastructure team serving millions of businesses',
      'Redesigned the idempotency key system to handle 10x traffic growth',
      'Built internal observability tools adopted by 80% of engineering org',
      'Led migration of critical payment processing pipeline from monolith to microservices',
    ],
    techStack: ['Ruby', 'Java', 'Scala', 'AWS', 'Kafka', 'Docker', 'Terraform'],
  },
  {
    id: 'r4', company: 'Google', role: 'Software Engineer III', period: '2014 – 2017',
    location: 'Mountain View, CA', type: 'full-time',
    achievements: [
      'Worked on Google Cloud Platform — specifically Cloud Storage durability guarantees',
      'Designed and implemented erasure coding pipeline improving storage efficiency by 35%',
      'Contributed to internal build system (Blaze/Bazel) reducing build times by 40%',
      'Received 3 peer bonuses for cross-team collaboration and technical excellence',
    ],
    techStack: ['C++', 'Java', 'Go', 'Bigtable', 'Spanner', 'Borg', 'Blaze'],
  },
  {
    id: 'r5', company: 'FitTech (Startup, Acquired)', role: 'Lead Mobile Engineer / Co-founder', period: '2012 – 2014',
    location: 'Austin, TX', type: 'founder', highlight: true,
    achievements: [
      'Co-founded a fitness tech startup building a mobile-first workout tracking platform',
      'Led iOS and Android development; grew to 500K users before acquisition',
      'Built real-time workout sync engine handling 10K concurrent sessions',
      'Company acquired by a major health-tech platform in 2014',
    ],
    techStack: ['iOS (Obj-C)', 'Android (Java)', 'Node.js', 'MongoDB', 'Redis', 'AWS'],
  },
  {
    id: 'r6', company: 'Microsoft', role: 'Software Development Engineer II', period: '2010 – 2012',
    location: 'Redmond, WA', type: 'full-time',
    achievements: [
      'Worked on the Windows Phone developer platform and tooling',
      'Built the push notification infrastructure serving 50M+ devices',
      'Contributed to Visual Studio mobile development tools',
      'Filed 4 patents related to mobile notification delivery optimization',
    ],
    techStack: ['C#', '.NET', 'C++', 'Azure', 'SQL Server', 'WCF'],
  },
  {
    id: 'r7', company: 'WebAgency (now Publicis Sapient)', role: 'Senior Web Developer', period: '2007 – 2010',
    location: 'New York, NY', type: 'full-time',
    achievements: [
      'Built high-traffic websites for Fortune 500 clients including banking and retail',
      'Introduced agile practices increasing team velocity by 40%',
      'Led migration from monolithic PHP apps to service-oriented architecture',
      'Built the agency\'s first mobile web framework used across 20+ client projects',
    ],
    techStack: ['PHP', 'JavaScript', 'MySQL', 'Linux', 'Apache', 'jQuery', 'CSS'],
  },
  {
    id: 'r8', company: 'Embedded Systems Inc.', role: 'Junior / Mid-level C/C++ Developer', period: '2004 – 2007',
    location: 'Boston, MA', type: 'full-time',
    achievements: [
      'Developed firmware for industrial automation controllers in C and assembly',
      'Built real-time data acquisition systems processing sensor data at 10K samples/sec',
      'Wrote device drivers for custom PCI data acquisition cards',
      'Earned promotion from Junior to Mid-level within 18 months',
    ],
    techStack: ['C', 'C++', 'Assembly', 'VxWorks', 'Linux', 'PCI drivers'],
  },
]

const typeColors: Record<string, string> = {
  'full-time': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'contract': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'consulting': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'founder': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
}

export default function Career() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
        <h1 className="section-heading mb-4">Career <span className="gradient-text">Timeline</span></h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Two decades, eight roles, countless lessons. From embedded C to cloud-native AI — here's the path.
        </p>
      </motion.div>

      <div className="relative">
        {/* Center line */}
        <div className="absolute left-[19px] md:left-1/2 md:-translate-x-px top-4 bottom-4 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500" />

        <div className="space-y-8">
          {roles.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative pl-12 md:pl-0 ${i % 2 === 0 ? 'md:pr-[calc(50%+2rem)]' : 'md:pl-[calc(50%+2rem)]'}`}
            >
              {/* Dot */}
              <div className={`absolute left-[11px] md:left-1/2 md:-translate-x-[9px] top-6 w-[18px] h-[18px] rounded-full border-4 shadow-md z-10 ${role.highlight ? 'bg-accent-500 border-accent-500/30' : 'bg-primary-500 border-primary-500/30'}`} />

              <div className={`glass-card relative ${role.highlight ? 'ring-1 ring-accent-500/30' : ''}`}>
                {role.highlight && (
                  <div className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-accent-500/20 text-accent-400 text-xs font-bold flex items-center gap-1 border border-accent-500/30">
                    <Star size={10} /> Highlight
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="flex items-center gap-1.5 text-sm text-primary-400 font-medium">
                    <Building2 size={16} />
                    {role.company}
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${typeColors[role.type]}`}>
                    {role.type.replace('-', ' ')}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{role.role}</h3>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Briefcase size={14} />{role.period}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} />{role.location}</span>
                </div>

                <ul className="space-y-2 mb-4">
                  {role.achievements.map((ach, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <ChevronRight size={14} className="text-primary-400 flex-shrink-0 mt-0.5" />
                      {ach}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {role.techStack.map(t => (
                    <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-primary-500/10 text-primary-400">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
