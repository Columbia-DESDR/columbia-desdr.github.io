import React from 'react'
import { useNavigate } from 'react-router-dom'
import { contact, toolkit } from '../constants'
import { sections, useScrollTo } from './NavBar'

const Footer = () => {
  const scrollTo = useScrollTo()
  const navigate = useNavigate()

  return (
    <footer className='footer'>
      <div className='container footer__grid'>
        <div className='footer__about'>
          <p className='footer__brand'>DESDR</p>
          <p className='footer__tag'>Decision Engine for Socioeconomic Disaster Risk: open-source tools that put community knowledge into disaster risk decisions.</p>
        </div>
        <div>
          <p className='footer__heading'>Project</p>
          <ul className='footer__list'>
            {sections.map((s) => <li key={s.id}><button onClick={() => scrollTo(s.id)}>{s.label}</button></li>)}
          </ul>
        </div>
        <div>
          <p className='footer__heading'>Tools</p>
          <ul className='footer__list'>
            {toolkit.map((t) => <li key={t.slug}><button onClick={() => { navigate(`/showcase/${t.slug}`); window.scrollTo(0, 0) }}>{t.name}</button></li>)}
            <li><a href='https://columbia-desdr.github.io/desdr-documentation/' target='_blank' rel='noreferrer'>Developer guide ↗</a></li>
          </ul>
        </div>
        <div>
          <p className='footer__heading'>Contact</p>
          <ul className='footer__list'>
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href='https://github.com/Columbia-DESDR' target='_blank' rel='noreferrer'>GitHub ↗</a></li>
          </ul>
        </div>
      </div>
      <div className='container footer__bottom'>
        <span>© {new Date().getFullYear()} DESDR · Columbia University</span>
        <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Back to top ↑</button>
      </div>
    </footer>
  )
}

export default Footer
