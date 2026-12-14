import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toolkit } from '../constants'
import { useReveal } from '../components'

export const Chips = ({items}) => (
  <ul className='chips'>
    {items.map((d) => (
      <li key={d.name}>
        {d.link
          ? <a className='chip' href={d.link} target='_blank' rel='noreferrer'>{d.name} ↗</a>
          : <span className='chip chip--static'>{d.name}</span>}
      </li>
    ))}
  </ul>
)

// "Deployed in" (where the tool runs, linked or not) and "Links" (admin, docs, code), shown the same way for every tool
export const ToolLinks = ({tool}) => (
  <>
    {tool.deployed?.length > 0 && <>
      <p className='showcase__label'>Deployed in</p>
      <Chips items={tool.deployed} />
    </>}
    {tool.links?.length > 0 && <>
      <p className='showcase__label'>Links</p>
      <Chips items={tool.links} />
    </>}
  </>
)

const Showcase = () => {
  const navigate = useNavigate()
  useReveal()

  return (
    <main id='main' tabIndex={-1} className='page'>
      <section className='band page__head'>
        <div className='container'>
          <p className='eyebrow'>Showcase</p>
          <h1 className='page__title'>DESDR in the field</h1>
          <p className='section-lede section-lede--left'>Every DESDR tool and where it is running, by country and partner.</p>
        </div>
      </section>

      <section className='band band--flush'>
        <div className='container showcase'>
          {toolkit.map((t) => (
            <article className={`showcase__item reveal ${t.img ? '' : 'showcase__item--noimg'}`} key={t.slug} id={t.slug}>
              {t.img && <div className='showcase__img'><img src={t.img} alt={t.alt} loading='lazy' /></div>}
              <div className='showcase__body'>
                <span className='flow__num'>{t.supporting ? 'Supporting' : `${t.step} · ${t.verb}`} · {t.subName}</span>
                <h2 className='showcase__title'>{t.name}</h2>
                <p>{t.desc}</p>
                <ToolLinks tool={t} />
                <button className='link-arrow' onClick={() => { navigate(`/showcase/${t.slug}`); window.scrollTo(0, 0) }}>
                  More about {t.name} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Showcase
