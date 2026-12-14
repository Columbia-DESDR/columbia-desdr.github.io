import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { contact, toolkit } from '../constants'

export const sections = [
  {id: 'impact', label: 'Impact'},
  {id: 'workflow', label: 'How it works'},
  {id: 'team', label: 'Team'},
  {id: 'publications', label: 'Publications'},
  {id: 'partners', label: 'Partners'},
]

// HashRouter owns the URL hash, so section links scroll programmatically.
export const useScrollTo = () => {
  const navigate = useNavigate()
  const location = useLocation()
  return (id) => {
    const go = () => {
      const el = id ? document.getElementById(id) : null
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'})
      else window.scrollTo({top: 0, behavior: 'smooth'})
    }
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(go, 60)
    } else {
      go()
    }
  }
}

const NavBar = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const scrollTo = useScrollTo()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setDropOpen(false) }, [location.pathname])

  const go = (id) => { setOpen(false); scrollTo(id) }
  const goPage = (path) => {
    setOpen(false)
    setDropOpen(false)
    // blur so the :focus-within dropdown closes after a click
    if (document.activeElement) document.activeElement.blur()
    navigate(path)
    window.scrollTo(0, 0)
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <a className='skip-link' href='#main' onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <div className='nav__inner'>
        <button className='nav__brand' onClick={() => go(null)} aria-label='DESDR home'>
          DESDR
          <span className='nav__brand-sub'>Columbia University</span>
        </button>

        <button
          className='nav__toggle'
          aria-expanded={open}
          aria-controls='nav-menu'
          onClick={() => setOpen(!open)}
        >
          <span className='nav__toggle-label'>{open ? 'Close' : 'Menu'}</span>
          <span className='nav__toggle-icon' aria-hidden='true'><span /><span /></span>
        </button>

        <nav id='nav-menu' className='nav__menu' aria-label='Main'>
          {sections.map((s) => (
            <button key={s.id} className='nav__link' onClick={() => go(s.id)}>{s.label}</button>
          ))}
          <div className={`nav__drop ${dropOpen ? 'is-open' : ''}`} onMouseLeave={() => setDropOpen(false)}>
            <button
              className={`nav__link nav__drop-trigger ${location.pathname.startsWith('/showcase') ? 'is-active' : ''}`}
              aria-haspopup='true'
              aria-expanded={dropOpen}
              onClick={() => goPage('/showcase')}
              onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setDropOpen(true) } if (e.key === 'Escape') setDropOpen(false) }}
            >
              Showcase <span className='nav__caret' aria-hidden='true' />
            </button>
            <div className='nav__panel' onKeyDown={(e) => { if (e.key === 'Escape') setDropOpen(false) }}>
              <button className={`nav__sub nav__sub--all ${location.pathname === '/showcase' ? 'is-current' : ''}`} onClick={() => goPage('/showcase')}>
                <span className='nav__sub-name'>All deployments</span>
              </button>
              {toolkit.map((t) => (
                <button
                  key={t.slug}
                  className={`nav__sub ${location.pathname === `/showcase/${t.slug}` ? 'is-current' : ''}`}
                  onClick={() => goPage(`/showcase/${t.slug}`)}
                >
                  <span className='nav__sub-name'>{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <a className='nav__link' href='https://github.com/Columbia-DESDR' target='_blank' rel='noreferrer'>GitHub ↗</a>
          <button className='btn btn--solid nav__cta' onClick={() => go('contact')}>Contact</button>
          <a className='nav__mail' href={`mailto:${contact.email}`}>{contact.email}</a>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
