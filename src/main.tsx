import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { contact, content, plannerUrl, projectName } from './content'
import karolPortrait from './karol-portrait.webp'
import './styles.css'

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 className="section-title reveal" id={id}>
      <span className="title-rays" aria-hidden="true"><i /><i /><i /></span>
      <span>{children}</span>
      <span className="title-rays" aria-hidden="true"><i /><i /><i /></span>
    </h2>
  )
}

function SectionIcon({ icon }: { icon: string }) {
  return <span className={`section-icon section-icon-${icon}`} aria-hidden="true"><i /></span>
}

function HighlightCards({ items, firstStep = 2 }: {
  items: Record<string, { title: string; description: string }>
  firstStep?: number
}) {
  return (
    <ul role="list" className="highlight-cards mt-9">
      {Object.entries(items).map(([icon, highlight], index) => (
        <li className="reveal" data-step={index + firstStep} key={icon}>
          <SectionIcon icon={icon} />
          <h3>{highlight.title}</h3>
          <p>{highlight.description}</p>
        </li>
      ))}
    </ul>
  )
}

function App() {
  const [language, setLanguage] = useState<keyof typeof content>('pt')
  const [menuOpen, setMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const page = useRef<HTMLDivElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const copy = content[language]
  const message = contact.messages[language]
  const whatsapp = `https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`

  useEffect(() => {
    document.documentElement.lang = copy.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
  }, [copy])

  useEffect(() => {
    function updateHeader() {
      setHasScrolled(window.scrollY > 0)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    const container = page.current
    if (!container || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const viewportBottom = entry.rootBounds?.bottom ?? window.innerHeight
        const hasReachedViewport = entry.isIntersecting || entry.boundingClientRect.top < viewportBottom
        entry.target.toggleAttribute('data-visible', hasReachedViewport)
      }
    }, { rootMargin: '0px 0px -24px 0px' })

    container.setAttribute('data-motion-ready', '')
    container.querySelectorAll('[data-reveal] .reveal').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      container.removeAttribute('data-motion-ready')
    }
  }, [])

  function navigateTo(sectionId?: string) {
    setMenuOpen(false)
    if (window.location.hash) {
      const { pathname, search } = window.location
      window.history.replaceState(window.history.state, '', pathname + search)
    }
    if (!sectionId) {
      window.scrollTo({ top: 0 })
      return
    }

    const section = document.getElementById(sectionId)
    section?.focus({ preventScroll: true })
    section?.scrollIntoView({ block: 'start' })
  }

  return (
    <div ref={page} id="top">
      <button className="skip-link" type="button" onClick={() => navigateTo('main')}>{copy.skip}</button>
      <header className="site-header" data-scrolled={hasScrolled} onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen && menuToggle.current?.getClientRects().length) {
          setMenuOpen(false)
          menuToggle.current.focus()
        }
      }}>
        <div className="shell flex flex-wrap items-center gap-x-2 py-5 lg:justify-between lg:gap-x-5">
          <button className="brand mr-auto lg:mr-0" type="button" onClick={() => navigateTo()}>
            <span className="brand-book" aria-hidden="true" />
            <span>Teacher <b>Karol</b></span>
          </button>
          <button className="language lg:order-last" type="button" aria-label={copy.language} onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}>
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
          <button
            ref={menuToggle}
            className="menu-toggle language"
            type="button"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="menu-icon" aria-hidden="true"><span /></span>
          </button>
          <nav
            id="main-navigation"
            className="site-navigation"
            data-open={menuOpen}
            aria-label={copy.navigation}
          >
            <div className="navigation-panel">
              <div className="navigation-links">
                <button type="button" onClick={() => navigateTo('aulas')}>{copy.lessons}</button>
                <button type="button" onClick={() => navigateTo('metodo')}>{copy.method}</button>
                <button type="button" onClick={() => navigateTo('valores')}>{copy.pricing}</button>
                <button type="button" onClick={() => navigateTo('plano-de-estudos')}>{copy.studyPlan}</button>
                <button type="button" onClick={() => navigateTo('contato')}>{copy.contact}</button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="shell hero grid items-center gap-10 md:grid-cols-[1.2fr_1fr]" aria-labelledby="hero-title" data-reveal>
          <div className="hero-copy">
            <h1 id="hero-title" className="reveal">{copy.intro}<br /><em className="hero-name">{projectName}.</em></h1>
            <p className="reveal mt-6 text-lg" data-step="2">{copy.heroDescription}</p>
            <button className="action reveal mt-8" data-step="3" type="button" onClick={() => navigateTo('aulas')}>{copy.cta}<span className="button-icon" aria-hidden="true">↘</span></button>
          </div>
          <div className="portrait reveal" data-step="4">
            <img className="portrait-image" src={karolPortrait} alt={copy.photo} width={960} height={1280} fetchPriority="high" />
          </div>
        </section>

        <section className="lesson-section" id="aulas" tabIndex={-1} aria-labelledby="lessons-title">
          <div className="shell py-14 text-center sm:py-20" data-reveal>
            <SectionTitle id="lessons-title">{copy.lessons}</SectionTitle>
            <HighlightCards items={copy.lessonHighlights} />
          </div>
        </section>
        <section className="method-section" id="metodo" tabIndex={-1} aria-labelledby="method-title">
          <div className="shell py-14 text-center sm:py-20" data-reveal>
            <SectionTitle id="method-title">{copy.method}</SectionTitle>
            <p className="reveal mx-auto mt-5 max-w-[52ch] leading-relaxed" data-step="2">{copy.methodNote}</p>
            <HighlightCards items={copy.methodHighlights} firstStep={3} />
          </div>
        </section>
        <section className="shell section-row" id="valores" tabIndex={-1} aria-labelledby="pricing-title" data-reveal>
          <SectionTitle id="pricing-title">{copy.pricing}</SectionTitle>
          <div className="section-detail reveal" data-step="2">
            <SectionIcon icon="tag" />
            <p className="font-semibold">{copy.pricingLead}</p>
            <p>{copy.pricingNote}</p>
          </div>
        </section>
        <section className="study-plan-section" id="plano-de-estudos" tabIndex={-1} aria-labelledby="study-plan-title">
          <div className="shell py-14 text-center sm:py-20" data-reveal>
            <SectionTitle id="study-plan-title">{copy.studyPlan}</SectionTitle>
            <div className="planner-copy reveal mx-auto mt-6" data-step="2">
              <h3>{copy.planner.heading}</h3>
              <p className="font-semibold">{copy.planner.lead}</p>
              <p>{copy.planner.description}</p>
            </div>
            <h3 className="reveal mt-9 text-lg font-semibold" data-step="3">{copy.planner.choicesHeading}</h3>
            <HighlightCards items={copy.planner.choices} firstStep={4} />
            <div className="planner-copy reveal mx-auto mt-10" data-step="6">
              <h3>{copy.planner.instructionsHeading}</h3>
              <p>{copy.planner.instructions}</p>
              {plannerUrl ? (
                <a className="action mx-auto mt-2" href={plannerUrl} target="_blank" rel="noopener noreferrer">
                  {copy.planner.action}<span className="button-icon" aria-hidden="true">↗</span>
                </a>
              ) : (
                <>
                  <button className="action mx-auto mt-2 disabled:cursor-default disabled:opacity-55" type="button" disabled>{copy.planner.action}</button>
                  <p className="text-sm">{copy.planner.unavailable}</p>
                </>
              )}
            </div>
          </div>
        </section>
        <section className="contact-section text-center" id="contato" tabIndex={-1} aria-labelledby="contact-title">
          <div className="shell py-20 sm:py-28" data-reveal>
            <SectionTitle id="contact-title">{copy.contact}</SectionTitle>
            <div className="section-detail reveal mt-5" data-step="2"><SectionIcon icon="chat" /></div>
            <p className="reveal mt-3" data-step="3">{copy.contactNote}</p>
            <a className="action reveal mt-5" data-step="4" href={whatsapp} target="_blank" rel="noopener noreferrer">
              <svg className="button-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                <path d="M21 11.8a9 9 0 0 1-13.4 7.9L3 21l1.3-4.5A9 9 0 1 1 21 11.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M8.5 7.2c.4-.2.8 0 1 .4l1 2c.1.3 0 .6-.2.8l-.7.7c.7 1.4 1.8 2.5 3.2 3.2l.8-.8a.7.7 0 0 1 .8-.1l2 1c.4.2.6.6.4 1-.4 1.2-1.6 1.9-2.9 1.6a9.8 9.8 0 0 1-7-7c-.3-1.2.4-2.4 1.6-2.8Z" fill="currentColor" />
              </svg>
              WhatsApp
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
