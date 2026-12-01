import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import mainImg from '../images/main.png'
import { useReveal } from '../components'
import { useScrollTo } from '../components/NavBar'
import {
  sponsors, partners, impact, contact, toolkit, useCases,
  principalInvestigators, members, publications,
} from '../constants'

const SectionHead = ({eyebrow, title, lede, light}) => (
  <div className={`section-head reveal ${light ? 'section-head--light' : ''}`}>
    <p className='eyebrow'>{eyebrow}</p>
    <h2 className='section-title'>{title}</h2>
    {lede && <p className='section-lede'>{lede}</p>}
  </div>
)

const PUB_PREVIEW = 6

function Home() {
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  const [showAllPubs, setShowAllPubs] = useState(false)
  useReveal([showAllPubs])

  // Most recent first (constants list is chronological).
  const pubs = [...publications].reverse()
  const visiblePubs = showAllPubs ? pubs : pubs.slice(0, PUB_PREVIEW)

  const openTool = (slug) => { navigate(`/showcase/${slug}`); window.scrollTo(0, 0) }

  // DESDR deployment countries, derived from the deployment data in constants.js
  const countries = [...new Set(toolkit.flatMap((t) => t.deployed).map((d) => d.country).filter(Boolean))].sort()
  const mainTools = toolkit.filter((t) => !t.supporting)
  const stats = [
    ...impact,
    {value: countries.length, label: 'Countries with DESDR deployments', note: countries.join(', ')},
  ]

  return (
    <main id='main' tabIndex={-1}>

      {/* Hero */}
      <section className='hero' id='about'>
        <div className='container hero__grid'>
          <div className='hero__copy'>
            <p className='eyebrow'>Columbia University · Open-source toolkit</p>
            <h1 className='hero__title'>Community knowledge for better disaster risk decisions.</h1>
            <p className='hero__desc'>
              Satellite data alone can miss what vulnerable communities actually experience.
              DESDR (the Decision Engine for Socioeconomic Disaster Risk) is an open-source toolkit
              for two-way communication with communities. It collects first-hand reports from farmers and residents,
              checks them, and puts them beside satellite data, so that insurance, anticipatory action and disaster
              response reflect reality on the ground.
            </p>
            <div className='hero__actions'>
              <button className='btn btn--solid' onClick={() => scrollTo('impact')}>See our impact</button>
              <a className='btn btn--ghost' href='https://github.com/Columbia-DESDR' target='_blank' rel='noreferrer'>GitHub ↗</a>
            </div>
          </div>
          <figure className='hero__media'>
            <img src={mainImg} alt='A facilitator leads a participatory climate-risk session with farmers in Ethiopia' />
          </figure>
        </div>
      </section>

      {/* Impact */}
      <section className='band band--dark' id='impact'>
        <div className='container'>
          <SectionHead
            light
            eyebrow="What we've done"
            title='Impact in the field, right now'
            lede='The insurance and anticipatory-action programs DESDR helps design and run reach millions of people across dozens of countries.'
          />
          <ul className='stats'>
            {stats.map((s, k) => (
              <li className='stat reveal' key={k} style={{transitionDelay: `${k * 60}ms`}}>
                <span className='stat__value'>{s.value}</span>
                <span className='stat__label'>{s.label}</span>
                <span className='stat__note'>{s.note}</span>
              </li>
            ))}
          </ul>
          <p className='source-note reveal'>Sources: IRI / Columbia Climate School, Financial Instrument Direct Impacts, 2025–2026. DESDR deployment count from live DESDR deployments.</p>

        </div>
      </section>

      {/* Workflow */}
      <section className='band' id='workflow'>
        <div className='container'>
          <SectionHead
            eyebrow='How it works'
            title='From community knowledge to action'
            lede='Open-source tools that take community data from collection to a decision, backed by satellite data.'
          />
          <ol className='flow'>
            {mainTools.map((t, k) => (
              <li className='flow__step reveal' key={t.slug} style={{transitionDelay: `${k * 80}ms`}}>
                <button className='flow__card' onClick={() => openTool(t.slug)}>
                  <div className='flow__img'><img src={t.img} alt={t.alt} loading='lazy' /></div>
                  <div className='flow__body'>
                    <span className='flow__num'>{t.step} · {t.verb}</span>
                    <h3 className='flow__title'>{t.name}</h3>
                    <p className='flow__desc'>{t.desc}</p>
                    <span className='link-arrow'>Explore {t.name} →</span>
                  </div>
                </button>
              </li>
            ))}
            <li className='flow__step flow__step--outcome reveal'>
              <div className='flow__outcome'>
                <span className='flow__num'>Used for</span>
                <ul className='uses'>
                  {useCases.map((u) => (
                    <li key={u.name}>
                      <h3 className='uses__name'>{u.name}</h3>
                      <p className='uses__desc'>{u.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ol>

          {toolkit.filter((t) => t.supporting).map((t) => (
            <button className='support reveal' key={t.slug} onClick={() => openTool(t.slug)}>
              <span className='flow__num'>Underneath it all</span>
              <span className='support__body'>
                <strong>{t.name}</strong>: {t.desc}
              </span>
              <span className='link-arrow'>Explore →</span>
            </button>
          ))}

          <div className='center reveal'>
            <button className='btn btn--ghost' onClick={() => { navigate('/showcase'); window.scrollTo(0, 0) }}>View all deployments in the Showcase →</button>
          </div>
        </div>
      </section>

      {/* Open source */}
      <section className='band band--dark band--tight'>
        <div className='container callout reveal'>
          <div>
            <p className='eyebrow'>Open source</p>
            <p className='callout__text'>DESDR is released as free, open-source software. Organizations can adopt it, and the communities most affected get a real role in shaping the solution.</p>
          </div>
          <a className='btn btn--light' href='https://columbia-desdr.github.io/desdr-documentation/' target='_blank' rel='noreferrer'>Read the developer guide ↗</a>
        </div>
      </section>

      {/* Team */}
      <section className='band' id='team'>
        <div className='container'>
          <SectionHead eyebrow='People' title='Our team' lede='An interdisciplinary team from climate science, economics and computer science.' />
          <h3 className='subhead reveal'>Principal investigators</h3>
          <ul className='pis'>
            {principalInvestigators.map((p, k) => (
              <li key={k} className='reveal'>
                <a className='pi' href={p.link} target='_blank' rel='noreferrer'>
                  <img className='pi__img' src={p.img} alt='' />
                  <span className='pi__text'>
                    <span className='pi__name'>{p.name}</span>
                    <span className='pi__aff'>{p.college}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className='subhead reveal'>Members &amp; contributors</h3>
          <ul className='members reveal'>
            {members.map((m, k) => <li key={k}>{m}</li>)}
          </ul>
        </div>
      </section>

      {/* Publications */}
      <section className='band band--tint' id='publications'>
        <div className='container'>
          <SectionHead eyebrow='Research & media' title='Publications' />
          <ul className='pubs'>
            {visiblePubs.map((p) => (
              <li className='pub reveal' key={p.name}>
                {p.link
                  ? <a className='pub__title' href={p.link} target='_blank' rel='noreferrer'>{p.name}</a>
                  : <span className='pub__title'>{p.name}</span>}
                <span className='pub__meta'>{p.authors}</span>
              </li>
            ))}
          </ul>
          {pubs.length > PUB_PREVIEW && (
            <div className='center'>
              <button className='btn btn--ghost' onClick={() => setShowAllPubs(!showAllPubs)} aria-expanded={showAllPubs}>
                {showAllPubs ? 'Show fewer' : `View all ${pubs.length} publications`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Partners */}
      <section className='band' id='partners'>
        <div className='container'>
          <SectionHead eyebrow='Partners & supporters' title='Who makes DESDR possible' />
          <div className='partners'>
            <div className='reveal'>
              <h3 className='subhead'>Who’s working on it</h3>
              <ul className='orgs'>
                {partners.map((o) => (
                  <li key={o.name}>
                    <a href={o.link} target='_blank' rel='noreferrer'>
                      <span className='orgs__name'>{o.name} ↗</span>
                      {o.desc && <span className='orgs__desc'>{o.desc}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className='reveal'>
              <h3 className='subhead'>Supported by</h3>
              <ul className='logos'>
                {sponsors.map((s) => (
                  <li key={s.name} className={s.featured ? 'logos__featured' : ''}>
                    {s.link
                      ? <a href={s.link} target='_blank' rel='noreferrer'><img src={s.img} alt={s.name} title={s.name} /></a>
                      : <img src={s.img} alt={s.name} title={s.name} />}
                    {s.featured && <span className='logos__caption'>Lead sponsor · {s.name}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className='band band--dark' id='contact'>
        <div className='container contact reveal'>
          <p className='eyebrow'>Contact</p>
          <h2 className='section-title'>Work with us</h2>
          <p className='section-lede'>Interested in deploying DESDR in your country, partnering on research, or contributing code? We’d love to hear from you.</p>
          <div className='hero__actions center'>
            <a className='btn btn--light' href={`mailto:${contact.email}`}>Email {contact.email}</a>
            <a className='btn btn--ghost-light' href='https://github.com/Columbia-DESDR' target='_blank' rel='noreferrer'>GitHub ↗</a>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Home
