import { motion } from 'framer-motion'
import { Award, BarChart3, Code2, Cloud, Cpu, Database, Globe, Layers, Monitor, Server, Shield, Smartphone, Star, Terminal, Wrench } from 'lucide-react'

interface Skill {
  name: string
  level: number
  years: number
}

interface SkillCategory {
  icon: any
  name: string
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    icon: Code2,
    name: 'Languages',
    skills: [
      { name: 'TypeScript / JavaScript', level: 98, years: 12 },
      { name: 'Python', level: 95, years: 10 },
      { name: 'Go', level: 90, years: 7 },
      { name: 'Rust', level: 80, years: 4 },
      { name: 'C / C++', level: 92, years: 20 },
      { name: 'Java', level: 85, years: 10 },
      { name: 'Kotlin', level: 82, years: 6 },
      { name: 'Swift', level: 80, years: 8 },
      { name: 'C# / .NET', level: 78, years: 6 },
      { name: 'SQL', level: 95, years: 18 },
    ],
  },
  {
    icon: Globe,
    name: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 98, years: 8 },
      { name: 'Angular', level: 85, years: 6 },
      { name: 'Vue.js', level: 80, years: 5 },
      { name: 'Tailwind CSS', level: 95, years: 4 },
      { name: 'Three.js / WebGL', level: 75, years: 4 },
      { name: 'WebAssembly', level: 72, years: 3 },
    ],
  },
  {
    icon: Server,
    name: 'Backend',
    skills: [
      { name: 'Node.js / Express', level: 95, years: 10 },
      { name: 'Django / FastAPI', level: 90, years: 8 },
      { name: 'Spring Boot', level: 78, years: 5 },
      { name: 'GraphQL', level: 88, years: 6 },
      { name: 'REST API Design', level: 98, years: 15 },
      { name: 'WebSocket / gRPC', level: 85, years: 7 },
    ],
  },
  {
    icon: Cloud,
    name: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', level: 95, years: 10 },
      { name: 'GCP', level: 82, years: 5 },
      { name: 'Azure', level: 75, years: 4 },
      { name: 'Kubernetes', level: 90, years: 7 },
      { name: 'Docker', level: 95, years: 8 },
      { name: 'Terraform / IaC', level: 88, years: 6 },
      { name: 'CI/CD Pipelines', level: 95, years: 10 },
      { name: 'Observability', level: 90, years: 8 },
    ],
  },
  {
    icon: Cpu,
    name: 'AI & Data',
    skills: [
      { name: 'PyTorch / TensorFlow', level: 85, years: 6 },
      { name: 'LLM / GenAI', level: 88, years: 2 },
      { name: 'Computer Vision', level: 80, years: 5 },
      { name: 'NLP', level: 82, years: 5 },
      { name: 'MLOps', level: 85, years: 4 },
      { name: 'Data Engineering', level: 88, years: 8 },
    ],
  },
  {
    icon: Smartphone,
    name: 'Mobile',
    skills: [
      { name: 'React Native', level: 90, years: 6 },
      { name: 'Flutter', level: 78, years: 3 },
      { name: 'iOS (Swift/ObjC)', level: 85, years: 8 },
      { name: 'Android (Kotlin/Java)', level: 85, years: 10 },
    ],
  },
  {
    icon: Layers,
    name: 'Embedded & Systems',
    skills: [
      { name: 'Embedded C', level: 88, years: 15 },
      { name: 'FreeRTOS', level: 80, years: 8 },
      { name: 'ARM Cortex-M', level: 82, years: 10 },
      { name: 'IoT Protocols', level: 85, years: 7 },
      { name: 'Linux Kernel', level: 75, years: 8 },
    ],
  },
  {
    icon: Wrench,
    name: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 98, years: 18 },
      { name: 'Linux / Unix', level: 95, years: 20 },
      { name: 'NeoVim / VS Code', level: 95, years: 10 },
      { name: 'PostgreSQL', level: 92, years: 15 },
      { name: 'Redis', level: 90, years: 10 },
      { name: 'MongoDB', level: 85, years: 8 },
      { name: 'Kafka / RabbitMQ', level: 88, years: 8 },
    ],
  },
]

const certifications = [
  { name: 'AWS Solutions Architect Professional', issuer: 'Amazon Web Services', year: '2022' },
  { name: 'Google Cloud Professional Architect', issuer: 'Google Cloud', year: '2021' },
  { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', year: '2021' },
  { name: 'TensorFlow Developer Certificate', issuer: 'Google', year: '2020' },
  { name: 'Certified Scrum Master', issuer: 'Scrum Alliance', year: '2018' },
  { name: 'MongoDB Certified Developer', issuer: 'MongoDB', year: '2017' },
  { name: 'Oracle Certified Professional Java', issuer: 'Oracle', year: '2015' },
  { name: 'Red Hat Certified Engineer', issuer: 'Red Hat', year: '2014' },
]

export default function Skills() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
        <h1 className="section-heading mb-4">Skills & <span className="gradient-text">Technologies</span></h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Two decades of continuous learning. Here's the tech landscape I navigate every day.
        </p>
      </motion.div>

      {/* Top Skills Radar-style overview */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mb-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <Star size={24} className="text-accent-400" />
          <h2 className="text-xl font-bold">Core Proficiency Overview</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            { name: 'Full-Stack Web', pct: 98 },
            { name: 'Cloud Architecture', pct: 93 },
            { name: 'AI / ML', pct: 85 },
            { name: 'Mobile Development', pct: 85 },
            { name: 'Embedded Systems', pct: 82 },
            { name: 'DevOps / SRE', pct: 90 },
            { name: 'System Design', pct: 97 },
            { name: 'Security', pct: 80 },
            { name: 'Blockchain', pct: 72 },
            { name: 'Leadership', pct: 90 },
          ].map(item => (
            <div key={item.name} className="text-center p-4 rounded-xl bg-white/5">
              <div className="relative w-20 h-20 mx-auto mb-3">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/10" />
                  <circle
                    cx="40" cy="40" r="34" fill="none"
                    stroke="url(#grad)" strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${item.pct * 2.136} 213.6`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{item.pct}%</span>
              </div>
              <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{item.name}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Detailed Categories */}
      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((cat, catIdx) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.05 }}
            className="glass-card"
          >
            <div className="flex items-center gap-3 mb-5">
              <cat.icon size={22} className="text-primary-400" />
              <h3 className="text-lg font-bold">{cat.name}</h3>
            </div>
            <div className="space-y-4">
              {cat.skills.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                    <span className="text-xs text-gray-400">{skill.years}y</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mt-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <Award size={24} className="text-accent-400" />
          <h2 className="text-xl font-bold">Certifications</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-xl bg-white/5 border border-white/5"
            >
              <Award size={18} className="text-primary-400 mb-2" />
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{cert.name}</h4>
              <p className="text-xs text-gray-400">{cert.issuer} &middot; {cert.year}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
