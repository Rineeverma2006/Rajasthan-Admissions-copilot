import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronRight,
  FileCheck2,
  GitCompare,
  GraduationCap,
  MessageSquare,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'
import { COLLEGES, College } from '../data/colleges'
import CollegeCard from '../components/CollegeCard'
import CollegeImage from '../components/CollegeImage'
import CollegeModal from '../components/CollegeModal'
import Assistant from './Assistant'
import AssistantOrb from '../components/AssistantOrb'

const storySections = [
  { id: 'intro', label: 'Welcome' },
  { id: 'assistant', label: 'Ask' },
  { id: 'tools', label: 'Discover' },
  { id: 'campuses', label: 'Campuses' },
  { id: 'pathway', label: 'Your path' },
]

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const letterGrid = Array.from({ length: 252 }, (_, index) => {
  const row = Math.floor(index / 21)
  const col = index % 21
  const word = row < 9 && col === 2 ? 'RAJASTHAN'[row] : row === 5 && col >= 10 && col < 14 ? 'REAP'[col - 10] : ''
  const randomLetter = letters[(row * 23 + col * 17 + row * col * 3 + 11) % letters.length]
  return { char: word || randomLetter, highlighted: Boolean(word), row, col }
})

const featureCards = [
  {
    number: '01',
    title: 'Ask in your language',
    desc: 'Get help with REAP eligibility, documents, branches and counselling in English, हिन्दी, Hinglish or Marwari.',
    icon: MessageSquare,
    to: '/assistant',
    label: 'Admission copilot',
    visual: 'chat',
  },
  {
    number: '02',
    title: 'Find your campus',
    desc: 'Browse Rajasthan institutions, search by branch or city, and save campuses for a closer look.',
    icon: Search,
    to: '/explore',
    label: 'College explorer',
    visual: 'campus',
  },
  {
    number: '03',
    title: 'Make rank-aware plans',
    desc: 'Check available historical REAP records and build a more informed shortlist around your rank.',
    icon: Sparkles,
    to: '/predictor',
    label: 'College predictor',
    visual: 'rank',
  },
  {
    number: '04',
    title: 'Compare what matters',
    desc: 'View college details side-by-side, keep your shortlist organized and compare up to four campuses.',
    icon: GitCompare,
    to: '/compare',
    label: 'Side-by-side compare',
    visual: 'compare',
  },
]

const steps = [
  {
    number: '01',
    title: 'Start with your questions',
    desc: 'Ask about eligibility, documents, branches or the counselling process in the language that feels natural.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Explore your options',
    desc: 'Look through Rajasthan college profiles, compare details and use available historical records carefully.',
    icon: Building2,
  },
  {
    number: '03',
    title: 'Prepare your next steps',
    desc: 'Save colleges, track your checklist and verify important dates and admission details with official REAP sources.',
    icon: FileCheck2,
  },
]

const featuredColleges = COLLEGES.slice(0, 4)

export default function Landing() {
  const navigate = useNavigate()
  const [heroSearch, setHeroSearch] = useState('')
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null)
  const [activeTab, setActiveTab] = useState<'All' | 'Government' | 'Deemed/Autonomous' | 'Private'>('All')
  const [activeSection, setActiveSection] = useState('intro')
  const [activeCampusIndex, setActiveCampusIndex] = useState(0)

  useEffect(() => {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          entry.target.classList.remove('is-visible')
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.story-reveal, .story-motion').forEach(element => revealObserver.observe(element))
    const heroTitle = document.querySelector('.story-hero h1')
    if (heroTitle) revealObserver.observe(heroTitle)

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-38% 0px -48% 0px', threshold: 0 })
    storySections.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) sectionObserver.observe(section)
    })

    const campusObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Number((entry.target as HTMLElement).dataset.campusIndex)
          if (Number.isInteger(index)) setActiveCampusIndex(index)
        }
      })
    }, { rootMargin: '-42% 0px -42% 0px', threshold: 0 })
    document.querySelectorAll('.story-campus-scroll-stop').forEach(element => campusObserver.observe(element))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
      campusObserver.disconnect()
    }
  }, [])

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    navigate(heroSearch.trim() ? `/explore?q=${encodeURIComponent(heroSearch.trim())}` : '/explore')
  }

  const filteredColleges = activeTab === 'All'
    ? COLLEGES.slice(0, 3)
    : COLLEGES.filter(college => college.type === activeTab).slice(0, 3)

  return (
    <div className="landing-story">
      <nav className="story-rail" aria-label="Homepage sections">
        {storySections.map(({ id, label }, index) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={`${String(index + 1).padStart(2, '0')} ${label}`}
            aria-current={activeSection === id ? 'location' : undefined}
            className={`story-rail__item ${activeSection === id ? 'is-active' : ''}`}
          >
            <span>{String(index + 1).padStart(2, '0')}</span><i />
          </a>
        ))}
      </nav>

      <section id="intro" className="story-section story-hero">
        <div className="story-hero__topline">
          <span className="story-motion story-motion--from-left">Rajasthan <i /> REAP 2026</span>
          <span className="hidden sm:inline story-motion story-motion--from-right">A considered guide to your next step</span>
        </div>
        <div className="story-hero__content">
          <span className="story-kicker story-motion story-motion--zoom"><Sparkles size={14} /> YOUR RAJASTHAN ADMISSIONS GUIDE</span>
          <h1><span>Rajasthan</span><em>Admissions</em></h1>
          <p className="story-hero__hello story-motion story-motion--from-left">Namaste, future engineer.</p>
          <p className="story-hero__description story-motion story-motion--from-right">
            A clearer way through REAP. Guidance in English, हिन्दी, Hinglish and Marwari.
          </p>
          <div className="story-hero__actions story-motion story-motion--zoom">
            <a href="#assistant" className="story-button story-button--light">Ask the copilot <ArrowDown size={15} /></a>
            <a href="#tools" className="story-button story-button--outline">Explore the guide <ArrowRight size={15} /></a>
          </div>
          <span className="story-hero__scroll story-motion story-motion--from-left"><span /> SCROLL TO EXPLORE</span>
        </div>
        <a href="#chatbox" className="story-hero__orb story-motion story-motion--zoom" aria-label="Open Rinee chat" title="Open Rinee chat">
          <AssistantOrb />
          <span>Ask Rinee</span>
        </a>
        <div className="story-hero__aside" aria-hidden="true"><span>01</span><span>05</span><i /></div>
      </section>

      <section id="assistant" className="story-section story-assistant">
        <div className="story-section__inner story-assistant__layout">
          <div className="story-copy story-reveal">
            <span className="story-kicker story-kicker--light"><span>01 / START WITH A QUESTION</span></span>
            <h2>Admissions can feel like a maze.<br /><em>Let’s make a map.</em></h2>
            <p>
              Ask about REAP, eligibility, documents, branches and counselling. Get clear explanations in the language you use every day.
            </p>
            <div className="story-language-list" aria-label="Supported languages">
              {['English', 'हिन्दी', 'Hinglish', 'मारवाड़ी'].map(language => <span key={language}>{language}</span>)}
            </div>
            <p className="story-small-note"><Check size={15} /> Focused on Rajasthan B.E./B.Tech admissions through REAP.</p>
            <a href="#pathway" className="story-text-link">See how it works <ArrowRight size={15} /></a>
          </div>
          <div id="chatbox" className="story-chat-frame story-reveal story-reveal--delay">
            <div className="story-chat-frame__top"><span><i /> COPILOT ONLINE</span><Link to="/assistant">Open full chat <ArrowUpRight size={14} /></Link></div>
            <Assistant embedded />
          </div>
        </div>
        <div className="story-section__number" aria-hidden="true">01</div>
      </section>

      <section id="tools" className="story-section story-tools">
        <div className="story-section__inner">
          <div className="story-heading story-reveal">
            <span className="story-kicker"><span>02 / THE ADMISSION TOOLKIT</span></span>
            <h2>One step at a time.<br /><em>One clearer choice at a time.</em></h2>
            <p>Four connected tools to help you move from questions to a shortlist you understand.</p>
          </div>
          <div className="story-project-grid">
            {featureCards.map(item => {
              const Icon = item.icon
              return (
                <Link key={item.number} to={item.to} className={`story-project story-project--${item.visual} story-reveal`}>
                  <div className="story-project__visual" aria-hidden="true">
                    {item.visual === 'chat' && <div className="story-project__chat"><span className="story-project__avatar"><Icon size={16} /></span><i /><i /><i /></div>}
                    {item.visual === 'campus' && <div className="story-project__buildings"><i /><i /><i /><i /><span /></div>}
                    {item.visual === 'rank' && <div className="story-project__rank"><small>YOUR MERIT RANK</small><strong>12,480</strong><span><i /> Branch options ready</span></div>}
                    {item.visual === 'compare' && <div className="story-project__compare"><i><b /><b /><b /></i><i><b /><b /><b /></i><span><GitCompare size={16} /></span></div>}
                    <span className="story-project__index">{item.number}</span>
                  </div>
                  <div className="story-project__body">
                    <div className="story-project__meta"><span>{item.label}</span><Icon size={17} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className="story-project__link">Explore tool <ArrowUpRight size={15} /></span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
        <div className="story-section__number" aria-hidden="true">02</div>
      </section>

      <section id="campuses" className="story-section story-campuses">
        <div className="story-section__inner">
          <div className="story-heading story-heading--split story-reveal">
            <div>
              <span className="story-kicker story-kicker--light"><span>03 / FIND YOUR PLACE</span></span>
              <h2>Rajasthan has a campus<br /><em>for every ambition.</em></h2>
              <p>Explore institution profiles, compare pathways and save the colleges you want to revisit.</p>
            </div>
            <Link to="/explore" className="story-button story-button--outline">View all colleges <ArrowRight size={15} /></Link>
          </div>
          <div className="story-campus-experience" role="region" aria-label="Featured Rajasthan campuses">
            <div className="story-campus-stage">
              {featuredColleges.map((college, index) => (
                <article key={college.id} className={`story-campus-slide ${activeCampusIndex === index ? 'is-current' : ''}`} aria-hidden={activeCampusIndex !== index}>
                  <div className="story-campus-slide__photo">
                    <CollegeImage src={college.image} fallbackSrc={college.fallbackImage} alt={`${college.name} campus`} aspectRatio="video" />
                  </div>
                  <div className="story-campus-slide__shade" />
                  <div className="story-campus-slide__content">
                    <span>{String(index + 1).padStart(2, '0')} / {college.type} · {college.city}</span>
                    <h3>{college.name}</h3>
                    <p>{college.tagline}</p>
                    <div className="story-campus-slide__branches">{college.branches.slice(0, 3).map(branch => <i key={branch}>{branch}</i>)}</div>
                    <Link to="/explore" tabIndex={activeCampusIndex === index ? 0 : -1} className="story-campus-slide__link">Explore the campus <ArrowUpRight size={15} /></Link>
                  </div>
                </article>
              ))}
              <nav className="story-campus-index" aria-label="Choose featured campus">
                {featuredColleges.map((college, index) => (
                  <button key={college.id} type="button" aria-pressed={activeCampusIndex === index} onClick={() => document.getElementById(`campus-stop-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
                    {String(index + 1).padStart(2, '0')}<span>{college.city}</span>
                  </button>
                ))}
              </nav>
            </div>
            <div className="story-campus-scroll-track" aria-hidden="true">
              {featuredColleges.map((college, index) => <div key={college.id} id={`campus-stop-${index}`} data-campus-index={index} className="story-campus-scroll-stop" style={{ top: `${index * 25}%`, height: '25%' }} />)}
            </div>
          </div>
          <form onSubmit={handleSearchSubmit} className="story-search story-reveal">
            <Search size={18} aria-hidden="true" />
            <input value={heroSearch} onChange={event => setHeroSearch(event.target.value)} placeholder="Search a college, branch or city..." aria-label="Search a college, branch or city" />
            <button type="submit">Search colleges <ArrowRight size={15} /></button>
          </form>
          <div className="story-filter-row" aria-label="Filter institutions">
            {(['All', 'Government', 'Deemed/Autonomous', 'Private'] as const).map(tab => (
              <button key={tab} type="button" onClick={() => setActiveTab(tab)} aria-pressed={activeTab === tab} className={activeTab === tab ? 'is-selected' : ''}>
                {tab === 'All' ? 'All campuses' : tab}
              </button>
            ))}
          </div>
          <div className="story-college-grid">
            {filteredColleges.map((college, index) => (
              <article key={college.id} className={`story-college story-reveal ${index === 1 ? 'story-reveal--delay' : ''}`}>
                <CollegeCard college={college} onSelectDetails={setSelectedCollege} />
              </article>
            ))}
          </div>
          <p className="story-data-note">College profile details, fees and ranks are illustrative demo data. Verify admission routes and current information with official sources.</p>
        </div>
        <div className="story-section__number" aria-hidden="true">03</div>
      </section>

      <section id="pathway" className="story-section story-pathway">
        <div className="story-section__inner">
          <div className="story-heading story-reveal">
            <span className="story-kicker story-kicker--light"><span>04 / YOUR NEXT STEPS</span></span>
            <h2>From “where do I start?”<br /><em>to “I’ve got a plan.”</em></h2>
            <p>Keep your next move simple. Use the guide, check official updates and take counselling one step at a time.</p>
          </div>
          <div className="story-step-grid">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <article key={step.number} className={`story-step story-reveal ${index === 1 ? 'story-reveal--delay' : ''}`}>
                  <div className="story-step__top"><span>{step.number}</span><Icon size={19} /></div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  {index < steps.length - 1 && <ChevronRight className="story-step__connector" size={19} aria-hidden="true" />}
                </article>
              )
            })}
          </div>

          <div className="story-notice story-reveal">
            <div className="story-notice__icon"><GraduationCap size={20} /></div>
            <div>
              <span>REAP 2026 · OFFICIAL UPDATE</span>
              <h3>Check the official portal before acting on dates.</h3>
              <p>Published registration and counselling dates have passed. Look for a newer notice or next-cycle schedule before making decisions.</p>
            </div>
            <a href="https://reaprajasthan.co.in/" target="_blank" rel="noreferrer">Visit REAP portal <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="story-section__number" aria-hidden="true">04</div>
      </section>

      <section className="story-final">
        <div className="story-letter-grid story-letter-grid--final" aria-hidden="true">
          {letterGrid.slice(0, 126).map(({ char, highlighted, row, col }) => <span key={`final-${row}-${col}`} className={highlighted ? 'story-letter story-letter--lit' : 'story-letter'}>{char}</span>)}
        </div>
        <div className="story-final__content story-reveal">
          <span className="story-kicker story-kicker--light"><span>YOUR JOURNEY, YOUR NEXT STEP</span></span>
          <h2>Start with one<br /><em>good question.</em></h2>
          <p>Get a clearer view of your REAP journey—then explore the options that feel right for you.</p>
          <div className="story-final__actions">
            <Link to="/predictor" className="story-button story-button--light"><SlidersHorizontal size={16} /> Open college predictor</Link>
            <Link to="/dashboard" className="story-button story-button--outline">My admission dashboard <ArrowRight size={15} /></Link>
          </div>
          <span className="story-final__footnote">Independent student guidance · Built for Rajasthan B.E./B.Tech admissions</span>
        </div>
        <a href="#intro" className="story-back-top" aria-label="Back to top"><ArrowDown size={15} /></a>
      </section>

      <CollegeModal college={selectedCollege} onClose={() => setSelectedCollege(null)} />
    </div>
  )
}
