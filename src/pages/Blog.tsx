import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Calendar, Clock, ArrowRight, Tag, X, BookOpen } from 'lucide-react'

interface Article {
  id: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  tags: string[]
}

const categories = ['All', 'Architecture', 'AI & ML', 'DevOps', 'Career', 'Web', 'Systems', 'Leadership']

const articles: Article[] = [
  {
    id: 'a1', title: 'What 20 Years of Debugging Taught Me About Software Design',
    excerpt: 'After two decades of chasing bugs through every layer of the stack, patterns emerge. Here are the architectural principles I wish every engineer internalized — and how they prevent entire categories of bugs before you write a single line.',
    category: 'Architecture', date: 'Dec 15, 2024', readTime: '12 min', tags: ['Architecture', 'Debugging', 'Lessons'],
  },
  {
    id: 'a2', title: 'The Full-Stack Delusion: Why "Full Stack" Doesn\'t Mean What You Think',
    excerpt: 'The industry has cheapened "full stack" to mean React + Node.js. Real full-stack engineering spans silicon to UI. Here\'s what that actually looks like in practice — and why it matters more than ever in the age of AI.',
    category: 'Career', date: 'Nov 28, 2024', readTime: '8 min', tags: ['Full Stack', 'Career', 'Opinion'],
  },
  {
    id: 'a3', title: 'Building LLM-Powered Applications: A Pragmatic Guide',
    excerpt: 'LLMs are powerful but unpredictable. Drawing from building production LLM systems, I share practical patterns for prompt engineering, RAG pipelines, evaluation, and the critical safety guardrails that most tutorials skip.',
    category: 'AI & ML', date: 'Nov 10, 2024', readTime: '15 min', tags: ['LLM', 'AI', 'Production', 'Guide'],
  },
  {
    id: 'a4', title: 'From Monolith to Microservices — And Back Again',
    excerpt: 'The pendulum swings. After migrating monoliths to microservices at multiple companies, I\'ve developed a nuanced view. Sometimes the right answer is neither — it\'s a modular monolith. Here\'s when each pattern makes sense.',
    category: 'Architecture', date: 'Oct 22, 2024', readTime: '10 min', tags: ['Microservices', 'Monolith', 'Architecture'],
  },
  {
    id: 'a5', title: 'Rust for Systems Programming: My First Year in Production',
    excerpt: 'After 15 years of C/C++, I spent a year writing Rust in production. The borrow checker is a harsh teacher, but the lessons it teaches make you a better programmer in every language. Here\'s my honest assessment.',
    category: 'Systems', date: 'Oct 5, 2024', readTime: '14 min', tags: ['Rust', 'Systems', 'C++', 'Review'],
  },
  {
    id: 'a6', title: 'How I Onboard Engineers: A Framework That Actually Works',
    excerpt: 'I\'ve onboarded 100+ engineers across startups and big tech. The standard "here\'s the wiki, good luck" approach is broken. Here\'s the structured 30-60-90 day framework that gets engineers productive in half the time.',
    category: 'Leadership', date: 'Sep 18, 2024', readTime: '9 min', tags: ['Leadership', 'Onboarding', 'Management'],
  },
  {
    id: 'a7', title: 'The Case for Writing Your Own Tools',
    excerpt: 'Modern development is 90% gluing libraries together. But there\'s immense value in occasionally building things from scratch. Here\'s when rolling your own pays off — and the surprising career benefits of deep understanding.',
    category: 'Career', date: 'Aug 30, 2024', readTime: '7 min', tags: ['Tools', 'Career', 'Learning'],
  },
  {
    id: 'a8', title: 'Kubernetes at Scale: Lessons from Managing 500+ Clusters',
    excerpt: 'Running Kubernetes for a handful of services is easy. Running it at enterprise scale across multiple clouds? That\'s a different beast. Hard-won lessons about cluster lifecycle, cost optimization, and avoiding common foot-guns.',
    category: 'DevOps', date: 'Aug 12, 2024', readTime: '11 min', tags: ['Kubernetes', 'DevOps', 'Cloud', 'Scale'],
  },
  {
    id: 'a9', title: 'Why I Still Write C in 2024',
    excerpt: 'In an era of Rust, Go, and memory-safe languages, why would anyone still reach for C? Because sometimes you need to talk directly to the hardware. A love letter to the language that taught me how computers really work.',
    category: 'Systems', date: 'Jul 25, 2024', readTime: '8 min', tags: ['C', 'Systems', 'Embedded'],
  },
  {
    id: 'a10', title: 'The Engineer\'s Guide to Technical Due Diligence',
    excerpt: 'I\'ve conducted technical due diligence for VC firms evaluating 50+ startups. Here\'s my framework for assessing code quality, architecture, team capability, and technical risk — and the red flags that kill deals.',
    category: 'Leadership', date: 'Jul 8, 2024', readTime: '13 min', tags: ['Due Diligence', 'Startups', 'Consulting'],
  },
  {
    id: 'a11', title: 'WebAssembly Beyond the Browser: Real-World Use Cases',
    excerpt: 'WASM isn\'t just for running C++ in the browser anymore. From edge computing to plugin systems to blockchain VMs, here are the most compelling non-browser use cases I\'ve seen in production.',
    category: 'Web', date: 'Jun 20, 2024', readTime: '9 min', tags: ['WebAssembly', 'Edge', 'Web'],
  },
  {
    id: 'a12', title: '20 Years, 20 Lessons: Things I Wish I Knew as a Junior Dev',
    excerpt: 'Two decades of experience distilled into 20 actionable lessons. From "your code will outlive your memory of writing it" to "the best engineers are the best communicators" — the non-obvious truths of a long career.',
    category: 'Career', date: 'Jun 1, 2024', readTime: '16 min', tags: ['Career', 'Lessons', 'Mentorship'],
  },
]

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)

  const filtered = articles.filter(a => {
    const catMatch = activeCategory === 'All' || a.category === activeCategory
    const searchMatch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    return catMatch && searchMatch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
        <h1 className="section-heading mb-4">Blog & <span className="gradient-text">Insights</span></h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Thoughts on software engineering, architecture, AI, and lessons from two decades in the trenches.
        </p>
      </motion.div>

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
            placeholder="Search articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
          />
        </div>
      </div>

      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map(article => (
            <motion.article
              key={article.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="glass-card cursor-pointer group"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
                  {article.category}
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary-400 transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{article.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1"><Calendar size={12} />{article.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} />{article.readTime}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map(t => (
                  <span key={t} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-gray-500 dark:text-gray-400">{t}</span>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200 dark:border-white/5 flex items-center gap-1 text-sm text-primary-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Read Article <ArrowRight size={14} />
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Search size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <p className="text-gray-500 dark:text-gray-400">No articles found matching your criteria.</p>
        </div>
      )}

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedArticle(null)} />
            <motion.div
              className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-gray-200 dark:border-gray-700"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button onClick={() => setSelectedArticle(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors z-10">
                <X size={20} />
              </button>
              <div className="p-8">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30 mb-4 inline-block">
                  {selectedArticle.category}
                </span>
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{selectedArticle.title}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
                  <span className="flex items-center gap-1"><Calendar size={14} />{selectedArticle.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} />{selectedArticle.readTime}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 text-lg">{selectedArticle.excerpt}</p>
                <div className="p-6 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={18} className="text-primary-400" />
                    <span className="text-sm font-medium text-gray-500">Full article available on the blog</span>
                  </div>
                  <p className="text-sm text-gray-400">This is a preview. The complete article with code samples, diagrams, and detailed analysis is available on the full blog.</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  {selectedArticle.tags.map(t => (
                    <span key={t} className="px-3 py-1 text-sm rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20 flex items-center gap-1">
                      <Tag size={12} />{t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
