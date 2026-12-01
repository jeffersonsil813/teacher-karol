import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { contact, content, projectName } from './content'
import './styles.css'

function App() {
  const [language, setLanguage] = useState<keyof typeof content>('pt')
  const page = useRef<HTMLDivElement>(null)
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
      <header className="site-header">
        <div className="shell flex flex-wrap items-center justify-between gap-x-5 gap-y-4 py-5 sm:flex-nowrap">
          <button className="brand" type="button" onClick={() => navigateTo()}>Teacher<span> Karol</span></button>
          <nav className="order-last flex w-full flex-wrap gap-x-5 gap-y-2 text-sm sm:order-none sm:w-auto" aria-label={copy.navigation}>
            <button type="button" onClick={() => navigateTo('aulas')}>{copy.lessons}</button>
            <button type="button" onClick={() => navigateTo('metodo')}>{copy.method}</button>
            <button type="button" onClick={() => navigateTo('valores')}>{copy.pricing}</button>
            <button type="button" onClick={() => navigateTo('contato')}>{copy.contact}</button>
          </nav>
          <button className="language" type="button" aria-label={copy.language} onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}>
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="shell hero grid items-center gap-10 md:grid-cols-[1.2fr_1fr]" aria-labelledby="hero-title" data-reveal>
          <div className="hero-copy">
            <h1 id="hero-title" className="reveal">{copy.intro}<br /><em>{projectName}.</em></h1>
            <p className="reveal mt-6 text-lg" data-step="2">{copy.description}</p>
            <button className="action reveal mt-8" data-step="3" type="button" onClick={() => navigateTo('aulas')}>{copy.cta}<span aria-hidden="true">↘</span></button>
          </div>
          <div className="portrait reveal" data-step="4">
            <div className="portrait-placeholder"><span>{copy.photo}</span></div>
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
              <a className="action reveal mt-6" data-step="2" href={whatsapp}>WhatsApp<span aria-hidden="true">↗</span></a>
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
