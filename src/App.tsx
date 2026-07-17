import { useEffect } from 'react'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Skills from './pages/Skills'
import Career from './pages/Career'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import ModelOverview from './pages/ModelOverview'

declare global {
  interface Window {
    __APP_ROUTES__: string[]
  }
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">Page not found — this route doesn't exist.</p>
      <Link to="/" className="btn-primary inline-flex items-center gap-2">
        Back to Home
      </Link>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    window.__APP_ROUTES__ = [
      '/',
      '/about',
      '/portfolio',
      '/skills',
      '/career',
      '/blog',
      '/contact',
      '/model-overview',
    ]
  }, [])

  return (
    <ThemeProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/career" element={<Career />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/model-overview" element={<ModelOverview />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ThemeProvider>
  )
}
