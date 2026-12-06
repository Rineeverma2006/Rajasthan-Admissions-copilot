import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Compass,
  Menu,
  X,
  User,
  GitCompare,
  Bookmark,
  Sparkles,
  Search,
  MessageSquare,
  Home,
  Moon,
  Sun,
} from 'lucide-react'
import { useSaved, useCompare } from '../lib/store'

interface NavbarProps { theme: 'light' | 'dark'; onToggleTheme: () => void }

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { saved } = useSaved()
  const { compared } = useCompare()
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/explore', label: 'Explore Colleges', icon: Search },
    { to: '/predictor', label: 'Predictor', icon: Sparkles },
    { to: '/compare', label: 'Compare', icon: GitCompare, badge: compared.length > 0 ? compared.length : undefined },
    { to: '/assistant', label: 'Chatbot', icon: MessageSquare },
  ]

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className={`site-nav z-40 text-white ${location.pathname === '/' ? 'site-nav--home' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand / Logo */}
        <Link
          to="/"
          onClick={closeMobile}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal rounded-lg"
          aria-label="Rajasthan Admission Copilot Home"
        >
          <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-royal-400 shadow-md transition-transform duration-200 group-hover:scale-105">
            <Compass size={22} className="stroke-[2.2]" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-royal-500 border-2 border-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-bold tracking-tight text-white group-hover:text-blue-200 transition-colors">
                Rajasthan Admission Copilot
              </span>
              <span className="hidden sm:inline-flex rounded-full bg-royal-50 border border-royal-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-royal-800">
                REAP 2026
              </span>
            </div>
            <p className="hidden xs:block text-[11px] font-medium text-blue-100/55">
              Technical Admissions & Counseling Guidance
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Desktop Navigation">
          {navLinks.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-royal-500/20 text-blue-100 font-semibold'
                    : 'text-blue-100/65 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={15} />
              <span>{label}</span>
              {badge !== undefined && (
                <span className="grid h-4 w-4 place-items-center rounded-full bg-royal text-[10px] font-bold text-white">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Icons (Saved & Profile) */}
        <div className="hidden sm:flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <Link
            to="/dashboard"
            className={`relative flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
              location.pathname === '/dashboard'
                ? 'border-royal bg-royal-50 text-royal-700'
                : 'border-white/15 text-blue-100/75 hover:border-blue-200/45 hover:bg-white/10'
            }`}
            title="Saved Colleges & Checklist"
          >
            <Bookmark size={14} className={saved.length > 0 ? 'fill-royal-500 text-royal-500' : ''} />
            <span>Saved</span>
            {saved.length > 0 && (
              <span className="rounded-full bg-royal-100 px-1.5 py-0.2 text-[10px] font-bold text-royal-800">
                {saved.length}
              </span>
            )}
          </Link>

          <Link
            to="/dashboard"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-blue-100/75 hover:border-blue-300/60 hover:bg-royal-500/15 hover:text-white transition-all"
            title="Student Profile / Dashboard"
            aria-label="Student Profile"
          >
            <User size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" onClick={onToggleTheme} className="theme-toggle theme-toggle--icon" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to="/dashboard"
            className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-blue-100/80 hover:bg-white/10"
            aria-label="Saved Colleges"
          >
            <Bookmark size={16} className={saved.length > 0 ? 'fill-royal-500 text-royal-500' : ''} />
            {saved.length > 0 && (
              <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-royal-500 text-[10px] font-bold text-white">
                {saved.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/5 text-blue-100/80 hover:bg-white/10 hover:text-white"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-950 px-4 pt-3 pb-5 md:hidden animate-in slide-in-from-top-2 duration-200 shadow-xl">
          <nav className="flex flex-col gap-1">
            {navLinks.map(({ to, label, icon: Icon, badge }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-royal text-white font-semibold'
                      : 'text-blue-100/75 hover:bg-white/10'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={18} />
                  <span>{label}</span>
                </div>
                {badge !== undefined && (
                  <span className="rounded-full bg-royal-500 px-2 py-0.5 text-xs font-bold text-white">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
              <Link
                to="/dashboard"
                onClick={closeMobile}
                className="flex items-center gap-2 text-sm font-semibold text-blue-100/75 hover:text-white"
              >
                <User size={16} />
                <span>Student Dashboard & Saved</span>
              </Link>
              {saved.length > 0 && (
                <span className="tag">{saved.length} colleges saved</span>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

