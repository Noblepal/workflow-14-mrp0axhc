import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Code, Clock, Globe, Home, Mail, User, BookOpen } from 'lucide-react'

const pages = [
  { icon: Home, name: 'Home', desc: 'The landing page — a bold introduction with stats, domain overview, and highlights of two decades of experience.', route: '/' },
  { icon: User, name: 'About', desc: 'The full story: a 20-year journey from embedded C to AI, with personal philosophy and fun facts.', route: '/about' },
  { icon: Briefcase, name: 'Portfolio', desc: 'A filterable gallery of 21 featured projects across 8 domains, with full case-study detail modals.', route: '/portfolio' },
  { icon: Code, name: 'Skills & Technologies', desc: 'Categorized proficiency bars, a radar overview of core competencies, and certifications earned.', route: '/skills' },
  { icon: Clock, name: 'Career Timeline', desc: 'A vertical timeline of 8 roles from 2004 to present, showing progression and key achievements.', route: '/career' },
  { icon: BookOpen, name: 'Blog & Insights', desc: '12 articles on architecture, AI, DevOps, career growth, and lessons from the trenches.', route: '/blog' },
  { icon: Mail, name: 'Contact', desc: 'A contact form with validation and social links — the direct way to start a conversation.', route: '/contact' },
]

export default function ModelOverview() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
        <h1 className="section-heading mb-4">Model <span className="gradient-text">Overview</span></h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A professional portfolio website for Alex Chen — a veteran software engineer with 20+ years of experience across the full software spectrum.
        </p>
      </motion.div>

      {/* What the site is */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mb-8"
      >
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Globe size={20} className="text-primary-400" />
          What This Site Is
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          This portfolio website showcases the career and capabilities of a software engineer who has spent two decades working
          across web development, mobile apps, cloud infrastructure, AI and machine learning, embedded systems, DevOps,
          desktop applications, blockchain, and cybersecurity. It's designed for recruiters, potential clients, conference
          organizers, and fellow engineers who want to understand the depth and breadth of expertise Alex brings to any project.
        </p>
      </motion.div>

      {/* Pages */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <h2 className="text-xl font-bold mb-4">Pages & What They Show</h2>
        <div className="space-y-4">
          {pages.map((page, i) => (
            <motion.div
              key={page.route}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                <page.icon size={20} className="text-primary-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{page.name}</h3>
                  <Link to={page.route} className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
                    Visit <ArrowRight size={10} />
                  </Link>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{page.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* How to use */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
      >
        <h2 className="text-xl font-bold mb-4">How to Navigate</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Start on Home</strong> — the landing page gives the high-level overview of who Alex is and what he does.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Read About</strong> — understand the 20-year journey, philosophy, and what makes this engineer different.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Browse Portfolio</strong> — filter by domain, click any project for a full case study with tech stack and highlights.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">4</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Explore Skills & Career</strong> — see the technologies mastered and the roles that built that expertise.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">5</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Read the Blog</strong> — dive into articles on architecture, AI, and lessons from two decades in the industry.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">6</span>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong className="text-gray-900 dark:text-white">Contact</strong> — use the form to reach out about projects, consulting, or collaboration.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
