import { motion } from 'framer-motion'
import { Calendar, Coffee, Compass, Flag, Heart, MapPin, Music, Star, Trophy, Users } from 'lucide-react'

const milestones = [
  { year: '2004', title: 'Started as Junior C/C++ Developer', desc: 'Cut my teeth on embedded firmware and desktop apps. Pointers, memory management, and loving every crash dump.' },
  { year: '2007', title: 'Discovered the Web', desc: 'PHP, MySQL, jQuery — built my first SaaS product. The web was the wild west and I was hooked.' },
  { year: '2010', title: 'Mobile Revolution', desc: 'iPhone SDK, then Android. Shipped 5 apps in 2 years. Learned that UX is everything.' },
  { year: '2013', title: 'Cloud & Distributed Systems', desc: 'AWS became my playground. Migrated monoliths to microservices. Learned Kubernetes before it was cool.' },
  { year: '2016', title: 'AI & Machine Learning', desc: 'Went back to the math. TensorFlow, PyTorch, NLP pipelines. Bridged the gap between research and production.' },
  { year: '2018', title: 'DevOps & Platform Engineering', desc: 'Built internal platforms serving 200+ engineers. Terraform, CI/CD, observability — the whole nine yards.' },
  { year: '2020', title: 'Full Spectrum Consultant', desc: 'Launched independent consulting. Advising startups and enterprises across architecture, AI, and engineering leadership.' },
  { year: '2024', title: 'Where I Am Now', desc: 'Still coding every day. Exploring LLMs, Rust, edge computing, and whatever comes next. The learning never stops.' },
]

const funFacts = [
  { icon: Coffee, text: 'Consumed roughly 12,000 cups of coffee during late-night coding sessions' },
  { icon: MapPin, text: 'Lived and worked in 4 countries across 3 continents' },
  { icon: Music, text: 'Classically trained pianist — Bach and debuggers have similar logic' },
  { icon: Compass, text: 'Backpacked through 25+ countries; the best debugger is a walk in nature' },
  { icon: Heart, text: 'Mentored 50+ junior developers; paying forward what I learned the hard way' },
  { icon: Star, text: 'Built and sold 2 SaaS products before \"bootstrapping\" was a buzzword' },
]

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="section-heading mb-6">
          About <span className="gradient-text">Me</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          A two-decade journey through nearly every corner of software engineering — from writing firmware in C 
          to deploying AI models at scale. Here's the story.
        </p>
      </motion.div>

      {/* Photo + Intro */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row gap-10 items-center mb-20"
      >
        <div className="w-48 h-48 md:w-56 md:h-56 rounded-3xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <div className="text-6xl font-black gradient-text">AC</div>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Hi, I'm <span className="gradient-text">Alex Chen</span></h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            I started coding at 14 on a hand-me-down 486. By 22, I was debugging kernel drivers. 
            By 30, I was designing distributed systems for millions of users. Now, two decades in, 
            I've touched nearly every layer of the stack — from assembly to React hooks, from 
            bare-metal servers to serverless functions.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            What sets me apart isn't just the breadth — it's the depth. I don't know "a little about 
            everything." I've shipped production systems in C, C++, Java, Python, JavaScript, Go, Rust, 
            Swift, Kotlin, and more. I've led teams, architected platforms, and launched products 
            from zero to millions of users. I bring the kind of judgment you only get from making 
            — and fixing — every mistake in the book.
          </p>
        </div>
      </motion.div>

      {/* Philosophy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card mb-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <Flag size={24} className="text-primary-400" />
          <h2 className="text-2xl font-bold">Software Philosophy</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: 'Simplicity Over Cleverness', desc: 'The best code is the code that doesn\'t need explaining. I optimize for readability and maintainability.' },
            { title: 'Ship Early, Iterate Fast', desc: 'A working v0.1 beats a perfect design document. Ship, measure, learn, improve.' },
            { title: 'The Right Tool for the Job', desc: 'No dogma. No "best" language or framework. Every problem has a context, and context drives technology choice.' },
            { title: 'Systems Thinking', desc: 'Software doesn\'t live in a vacuum. I design for the whole system — people, processes, and technology.' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/5">
              <h3 className="font-semibold mb-1 text-gray-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Timeline of Evolution */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-20"
      >
        <div className="flex items-center gap-3 mb-8">
          <Calendar size={24} className="text-primary-400" />
          <h2 className="text-2xl font-bold">The Journey</h2>
        </div>
        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500" />
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative pl-12"
              >
                <div className="absolute left-[11px] top-2 w-[18px] h-[18px] rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-white dark:border-gray-950 shadow-md" />
                <span className="text-xs font-bold text-primary-400 tracking-widest uppercase">{m.year}</span>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{m.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Fun Facts */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Trophy size={24} className="text-accent-400" />
          <h2 className="text-2xl font-bold">Beyond the Code</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {funFacts.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card flex items-start gap-3"
            >
              <fact.icon size={22} className="text-primary-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-600 dark:text-gray-400">{fact.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
