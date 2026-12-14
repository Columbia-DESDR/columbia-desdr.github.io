import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { geoEqualEarth, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { toolkit, countryIds } from '../constants'

const WIDTH = 960
const HEIGHT = 440

// Country shapes and projection never change, so build them once.
const land = feature(world, world.objects.countries).features.filter((f) => f.id !== '010') // drop Antarctica
const projection = geoEqualEarth().fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], {type: 'FeatureCollection', features: land})
const path = geoPath(projection)
const idToCountry = Object.fromEntries(Object.entries(countryIds).map(([name, id]) => [id, name]))

// { 'Ethiopia': [{tool, items: [{name, link}]}], ... } from the `deployed` lists in constants.js
const groupByCountry = () => {
  const out = {}
  toolkit.forEach((tool) => {
    (tool.deployed || []).forEach((d) => {
      if (!d.country) return
      const rows = out[d.country] || (out[d.country] = [])
      let row = rows.find((r) => r.tool.slug === tool.slug)
      if (!row) rows.push(row = {tool, items: []})
      row.items.push(d)
    })
  })
  return out
}

const DeploymentMap = () => {
  const navigate = useNavigate()
  const byCountry = useMemo(groupByCountry, [])
  const countries = Object.keys(byCountry).sort()
  const [selected, setSelected] = useState(null)
  const [hovered, setHovered] = useState(null)
  const shown = hovered || selected

  const toggle = (name) => setSelected(selected === name ? null : name)
  const onKey = (name) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(name) }
  }
  const openTool = (slug) => { navigate(`/showcase/${slug}`); window.scrollTo(0, 0) }

  // Highlighted countries, plus a dot at each one so small countries (Rwanda) stay easy to spot and click
  const active = land.filter((f) => byCountry[idToCountry[f.id]])

  return (
    <div className='map reveal'>
      <div className='map__figure'>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className='map__svg' role='group' aria-label='World map of DESDR deployments'>
          {land.filter((f) => !byCountry[idToCountry[f.id]]).map((f) => (
            <path key={f.id || f.properties.name} d={path(f)} className='map__country' aria-hidden='true' />
          ))}
          {active.map((f) => {
            const name = idToCountry[f.id]
            const [cx, cy] = path.centroid(f)
            const state = name === selected ? ' is-selected' : name === hovered ? ' is-hovered' : ''
            return (
              <g
                key={f.id}
                className={`map__country map__country--on${state}`}
                tabIndex={0}
                role='button'
                aria-pressed={name === selected}
                aria-label={`${name}: ${byCountry[name].map((r) => r.tool.name).join(', ')}`}
                onClick={() => toggle(name)}
                onKeyDown={onKey(name)}
                onMouseEnter={() => setHovered(name)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(name)}
                onBlur={() => setHovered(null)}
              >
                <path d={path(f)} />
                <circle cx={cx} cy={cy} r={5} className='map__dot' />
              </g>
            )
          })}
        </svg>
      </div>

      <div className='map__panel'>
        {/* Every view is rendered in the same grid cell and only one is visible, so the panel
            always has the height of the tallest view and the page never shifts on selection. */}
        <div className='map__views' aria-live='polite'>
          <div className={`map__view${shown ? '' : ' is-shown'}`} aria-hidden={!!shown}>
            <h3 className='map__title'>{countries.length} countries</h3>
            <p className='map__hint'>Select a highlighted country to see which DESDR tools run there.</p>
          </div>
          {countries.map((c) => (
            <div key={c} className={`map__view${c === shown ? ' is-shown' : ''}`} aria-hidden={c !== shown}>
              <h3 className='map__title'>{c}</h3>
              {byCountry[c].map(({tool, items}) => (
                <div className='map__row' key={tool.slug}>
                  <button className='map__tool' onClick={() => openTool(tool.slug)}>{tool.name} →</button>
                  <ul className='map__items'>
                    {items.map((d) => (
                      <li key={d.name}>
                        {d.link
                          ? <a href={d.link} target='_blank' rel='noreferrer'>{d.name} ↗</a>
                          : <span>{d.name}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <ul className='map__list'>
          {countries.map((c) => (
            <li key={c}>
              <button className={`map__chip${c === selected ? ' is-selected' : ''}`} aria-pressed={c === selected} onClick={() => toggle(c)}>{c}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default DeploymentMap
