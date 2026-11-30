import React from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toolkit } from '../constants'
import { Chips } from './Showcase'

const ToolPage = ({slug: fixedSlug}) => {
  const params = useParams()
  const navigate = useNavigate()
  const slug = fixedSlug || params.slug
  const tool = toolkit.find((t) => t.slug === slug)
  if (!tool) return <Navigate to='/showcase' replace />

  const idx = toolkit.indexOf(tool)
  const next = toolkit[(idx + 1) % toolkit.length]
  const go = (path) => { navigate(path); window.scrollTo(0, 0) }

  return (
    <main id='main' tabIndex={-1} className='page'>
      <section className='band page__head'>
        <div className='container'>
          <button className='link-arrow link-arrow--back' onClick={() => go('/showcase')}>← Showcase</button>
          <p className='eyebrow'>{tool.supporting ? 'Supporting' : `${tool.step} · ${tool.verb}`} · {tool.subName}</p>
          <h1 className='page__title'>{tool.name}</h1>
        </div>
      </section>
      <section className='band band--flush'>
        <div className={`container tool ${tool.img ? '' : 'tool--noimg'}`}>
          {tool.img && <div className='tool__img'><img src={tool.img} alt={tool.alt} /></div>}
          <div className='tool__body'>
            <p className='tool__lead'>{tool.desc}</p>
            <p>{tool.long}</p>
            {tool.more && tool.more.map((m) => (
              <div className='tool__more' key={m.title}>
                <h2 className='tool__more-title'>{m.title}</h2>
                <p>{m.text}</p>
              </div>
            ))}
            <p className='showcase__label'>Deployments &amp; links</p>
            <Chips items={tool.deployed} />
            <button className='link-arrow' onClick={() => go(`/showcase/${next.slug}`)}>Next: {next.name} →</button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ToolPage
