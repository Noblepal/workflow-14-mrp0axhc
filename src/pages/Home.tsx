import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, Code2, Cloud, Cpu, Globe, LineChart, Shield, Smartphone, Zap } from 'lucide-react'

const stats = [
  { label: 'Years of Experience', value: '20+' },
  { label: 'Projects Delivered', value: '150+' },
  { label: 'Industries Served', value: '12+' },
  { label: 'Technologies Mastered', value: '40+' },
]

const domains = [
  { icon: Globe, label: 'Web Development', color: 'text-blue-400' },
  { icon: Smartphone, label: 'Mobile Apps', color: 'text-green-400' },
  { icon: Cloud, label: 'Cloud & DevOps', color: 'text-sky-400' },
  { icon: Cpu, label: 'AI & Machine Learning', color: 'text-purple-400' },
  { icon: Code2, label: 'Embedded Systems', color: 'text-orange-400' },
  { icon: Shield, label: 'Cybersecurity', color: 'text-red-400' },
  { icon: Zap, label: 'Desktop Apps', color: 'text-yellow-400' },
  { icon: LineChart, label: 'Blockchain', color: 'text-emerald-400' },
]

const highlights = [
  { title: 'Full-Stack Web', desc: 'React, Angular, Vue, Node.js, Python, Go, Rust — from frontend to database, I design and build complete web platforms.' },
  { title: 'Mobile Excellence', desc: 'Native iOS/Android, React Native, Flutter — shipped apps with millions of downloads on both stores.' },
  { title: 'Cloud Architecture', desc: 'AWS, GCP, Azure — certified architect with deep experience in serverless, Kubernetes, and multi-cloud strategies.' },
  { title: 'AI & Data', desc: 'ML pipelines, LLM integration, computer vision, NLP — building intelligent systems that deliver real business value.' },
]

function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン{}[]()<>/\\|&*@#$%^'
    const fontSize = 14
    let columns = 0
    const drops: number[] = []

    function resize() {
      if (!canvas) return
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      columns = Math.floor(canvas.width / fontSize)
      drops.length = 0
      for (let i = 0; i < columns; i++) drops.push(Math.random() * -100)
    }

    resize()
    window.addEventListener('resize', resize)

    function draw() {
      if (!ctx || !canvas) return
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#06b6d4'
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`
      ctx.globalAlpha = 0.15

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize
        ctx.fillText(text, x, y)
        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      }
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" />
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95])

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <motion.section style={{ opacity: heroOpacity, scale: heroScale }} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid dark:opacity-100 opacity-30" />
        <CodeRain />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-gray-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-400 text-sm font-medium mb-6">
              Available for select projects &amp; consulting
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Two Decades.<br />
            <span className="gradient-text">Every Stack.</span><br />
            One Engineer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From bare-metal C to cloud-native architectures, from mobile apps to AI pipelines — 
            I've spent two decades mastering the full spectrum of software engineering. 
            I don't just write code; I build systems that last.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/portfolio" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
              View My Work <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn-outline inline-flex items-center gap-2 text-lg px-8 py-4">
              Get In Touch
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="glass-card !p-4 text-center"
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={24} className="text-primary-400" />
        </motion.div>
      </motion.section>

      {/* Domain Cards */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading mb-4">Across the <span className="gradient-text">Full Spectrum</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Two decades of hands-on engineering across every major software domain. Not dabbling — deep expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card !p-4 text-center group cursor-default"
            >
              <domain.icon size={32} className={`mx-auto mb-3 ${domain.color}`} />
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{domain.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-200 dark:border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading mb-4">What I <span className="gradient-text">Bring</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
            Not just coding — architecture, leadership, and the wisdom that only comes from two decades of shipping.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card"
            >
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{h.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center glass-card !p-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Build Something <span className="gradient-text">Great</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Whether you need a technical consultant, a full-stack architect, or someone to lead your next big project — I'm ready.
          </p>
          <Link to="/contact" className="btn-accent inline-flex items-center gap-2 text-lg px-8 py-4">
            Start a Conversation <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
