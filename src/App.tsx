import { Route, Routes, Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import Predictor from './pages/Predictor'
import Assistant from './pages/Assistant'
import Compare from './pages/Compare'

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return window.localStorage.getItem('rac-theme') === 'dark' ? 'dark' : 'light' }
    catch { return 'light' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try { window.localStorage.setItem('rac-theme', theme) } catch { /* Theme still applies for this visit. */ }
  }, [theme])

  useEffect(() => {
    const anchor = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
    if (anchor) anchor.scrollIntoView({ behavior: 'auto' })
    else window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (isHome || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.querySelector<HTMLElement>('[data-motion-root]')
    if (!root) return
    root.classList.add('motion-ready')

    const observed = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.setAttribute('data-motion-visible', String(entry.isIntersecting))
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    const register = () => {
      root.querySelectorAll('[data-motion]').forEach(element => {
        if (observed.has(element)) return
        observed.add(element)
        observer.observe(element)
      })
    }
    register()
    const mutations = new MutationObserver(register)
    mutations.observe(root, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [isHome, location.pathname])

  return (
    <div data-theme={theme} className={`app-shell flex min-h-screen flex-col bg-transparent font-sans text-slate-700 antialiased ${isHome ? 'app-shell--home' : ''}`}>
      {/* Top Premium Navigation Bar */}
      <Navbar theme={theme} onToggleTheme={() => setTheme(value => value === 'dark' ? 'light' : 'dark')} />

      {/* Main Content Area */}
      <main key={location.pathname} data-motion-root className="app-main page-enter mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Routes location={location}>
          <Route path="/" element={<Landing />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/predictor" element={<Predictor />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-md py-16 text-center">
                <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
                  <h2 className="font-heading text-2xl font-bold text-navy-900">
                    404 — Page Not Found
                  </h2>
                  <p className="mt-2 text-xs text-slate-500">
                    The requested page could not be located on Rajasthan Admission Copilot.
                  </p>
                  <Link to="/" className="btn-p mt-5 text-xs py-2 px-4 inline-flex">
                    Return to Homepage
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Modern Detailed Footer */}
      <Footer />
    </div>
  )
}

