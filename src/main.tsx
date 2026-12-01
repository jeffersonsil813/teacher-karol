import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { contact, content, projectName } from './content'
import karolPortrait from './karol-portrait.jpg'
import './styles.css'

function App() {
  const [language, setLanguage] = useState<keyof typeof content>('pt')
  const [menuOpen, setMenuOpen] = useState(false)
  const page = useRef<HTMLDivElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const copy = content[language]
  const message = contact.messages[language]
  const whatsapp = contact.number && message
    ? `https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`
    : null

  useEffect(() => {
    document.documentElement.lang = copy.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
  }, [copy])

  useEffect(() => {
    const container = page.current
    if (!container || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-visible', '')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })

    container.setAttribute('data-motion-ready', '')
    container.querySelectorAll('[data-reveal]').forEach((group) => observer.observe(group))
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
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen && menuToggle.current?.getClientRects().length) {
          setMenuOpen(false)
          menuToggle.current.focus()
        }
      }}>
        <div className="shell flex flex-wrap items-center gap-x-2 py-5 lg:justify-between lg:gap-x-5">
          <button className="brand mr-auto lg:mr-0" type="button" onClick={() => navigateTo()}>Teacher<span> Karol</span></button>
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
                <button type="button" onClick={() => navigateTo('contato')}>{copy.contact}</button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="shell hero grid items-center gap-10 md:grid-cols-[1.2fr_1fr]" aria-labelledby="hero-title" data-reveal>
          <div className="hero-copy">
            <h1 id="hero-title" className="reveal">{copy.intro}<br /><em>{projectName}.</em></h1>
            <p className="reveal mt-6 text-lg" data-step="2">{copy.description}</p>
            <button className="action reveal mt-8" data-step="3" type="button" onClick={() => navigateTo('aulas')}>{copy.cta}<span className="button-icon" aria-hidden="true">↘</span></button>
          </div>
          <div className="portrait reveal" data-step="4">
            <img className="portrait-image" src={karolPortrait} alt={copy.photo} width={960} height={1280} fetchPriority="high" />
          </div>
        </section>

        <section className="lesson-section" id="aulas" tabIndex={-1} aria-labelledby="lessons-title">
          <div className="shell section-row" data-reveal>
            <h2 className="reveal" id="lessons-title">{copy.lessons}</h2>
            <p className="reveal" data-step="2">{copy.lessonsNote}</p>
          </div>
        </section>
        <section className="method-section" id="metodo" tabIndex={-1} aria-labelledby="method-title">
          <div className="shell section-row" data-reveal>
            <h2 className="reveal" id="method-title">{copy.method}</h2>
            <p className="reveal" data-step="2">{copy.methodNote}</p>
          </div>
        </section>
        <section className="shell section-row" id="valores" tabIndex={-1} aria-labelledby="pricing-title" data-reveal>
          <h2 className="reveal" id="pricing-title">{copy.pricing}</h2>
          <p className="reveal" data-step="2">{copy.pricingNote}</p>
        </section>
        <section className="contact-section text-center" id="contato" tabIndex={-1} aria-labelledby="contact-title">
          <div className="shell py-20 sm:py-28" data-reveal>
            <h2 className="reveal" id="contact-title">{copy.contact}</h2>
            {whatsapp ? (
              <a className="action reveal mt-6" data-step="2" href={whatsapp}>WhatsApp<span className="button-icon" aria-hidden="true">↗</span></a>
            ) : (
              <p className="reveal mt-5" data-step="2">{copy.contactNote}</p>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
